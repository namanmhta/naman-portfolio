const preference = "portfolio-interface-sounds";
let enabled = false;
let audio: { context: AudioContext; gain: GainNode; clicks: AudioBuffer[]; index: number } | undefined;

export function loadInterfaceSound() {
  try { enabled = localStorage.getItem(preference) === "on"; }
  catch { /* Keep the in-memory preference. */ }
  return enabled;
}

export function setInterfaceSound(value: boolean) {
  enabled = value;
  try { localStorage.setItem(preference, value ? "on" : "off"); }
  catch { /* Keep the in-memory preference. */ }
  if (audio) audio.gain.gain.value = value ? 0.18 : 0;
  if (value) playInterfaceClick();
}

function createClick(context: AudioContext, variation: number) {
  const buffer = context.createBuffer(1, Math.round(context.sampleRate * .062), context.sampleRate);
  const samples = buffer.getChannelData(0);
  let low = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / context.sampleRate;
    const noise = Math.random() * 2 - 1;
    low += .22 * (noise - low);
    const strike = Math.exp(-t * 230) * (.42 * noise + .52 * low);
    const body = Math.sin(t * Math.PI * 2 * (225 + variation * 14)) * Math.exp(-t * 135);
    const reboundTime = Math.max(0, t - (.014 + variation * .002));
    const rebound = reboundTime ? low * Math.exp(-reboundTime * 205) : 0;
    samples[i] = (strike + .24 * body + .34 * rebound) * Math.min(1, t * 2200);
  }
  return buffer;
}

export function playInterfaceClick(deep = false) {
  if (!enabled || !window.AudioContext) return;
  try {
    if (!audio) {
      const context = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = .18;
      gain.connect(context.destination);
      audio = { context, gain, clicks: [0, 1, 2].map(index => createClick(context, index)), index: 0 };
    }
    const { context, gain, clicks } = audio;
    if (context.state !== "running") void context.resume().catch(() => {});
    const source = context.createBufferSource();
    source.buffer = clicks[audio.index++ % clicks.length];
    source.playbackRate.value = deep ? .88 : 1;
    source.connect(gain);
    source.onended = () => source.disconnect();
    source.start();
  } catch { /* Audio availability must not affect activation. */ }
}
