const preference = "portfolio-interface-sounds";
const volume = 1;
// Skip only the leading digital silence in the approved WAV.
const clickOffset = 3338 / 48000;

type Sound = "click" | "radio";
const radioSource = "/audio/radio-switch-double-click.wav";

let radioBytes: Promise<ArrayBuffer> | undefined;
let enabled: boolean | undefined;
let preferenceVersion = 0;
let audio: {
  context: AudioContext;
  gain: GainNode;
  buffers: Partial<Record<Sound, Promise<AudioBuffer>>>;
} | undefined;

export function loadInterfaceSound() {
  if (enabled !== undefined) return enabled;
  try { enabled = localStorage.getItem(preference) !== "off"; }
  catch { enabled = true; }
  return enabled;
}

export function setInterfaceSound(value: boolean) {
  enabled = value;
  preferenceVersion++;
  try { localStorage.setItem(preference, value ? "on" : "off"); }
  catch { /* Keep the in-memory preference. */ }
  if (audio) audio.gain.gain.value = value ? volume : 0;
  if (value) playInterfaceClick();
}

async function fetchSound(path: string) {
  const response = await fetch(path);
  if (!response.ok) throw new Error("Interface sound unavailable");
  return response.arrayBuffer();
}

function loadRadioBytes() {
  return radioBytes ??= fetchSound(radioSource).catch(error => {
    radioBytes = undefined;
    throw error;
  });
}

function audioState() {
  if (audio) return audio;
  const context = new AudioContext();
  const gain = context.createGain();
  gain.gain.value = volume;
  gain.connect(context.destination);
  return audio = { context, gain, buffers: {} };
}

export function getInterfaceAudioContext() {
  return audioState().context;
}

function decode(state: ReturnType<typeof audioState>, sound: Sound) {
  return state.buffers[sound] ??= (sound === "radio" ? loadRadioBytes() : fetchSound("/audio/mechanical-click.wav"))
    .then(bytes => state.context.decodeAudioData(sound === "radio" ? bytes.slice(0) : bytes))
    .catch(error => {
      delete state.buffers[sound];
      throw error;
    });
}

export function preloadRadioSwitch() {
  if (!loadInterfaceSound() || !window.AudioContext) return;
  // Fetch first and decode silently. Only an activation requests playback or resumes audio.
  void loadRadioBytes().then(() => {
    if (loadInterfaceSound()) return decode(audioState(), "radio");
  }).catch(() => {});
}

export function playInterfaceClick(kind: Sound = "click") {
  if (!loadInterfaceSound() || !window.AudioContext) return;
  try {
    const state = audioState();
    const { context, gain } = state;
    if (context.state !== "running") void context.resume().catch(() => {});

    const version = preferenceVersion;
    const play = (buffer: AudioBuffer) => {
      if (!enabled || version !== preferenceVersion) return;
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(gain);
      source.onended = () => source.disconnect();
      source.start(0, kind === "radio" ? 0 : clickOffset);
    };

    if (kind === "click") void decode(state, "radio").catch(() => {});
    void decode(state, kind).then(play).catch(() => { /* Audio cannot block activation. */ });
  } catch { /* Audio cannot block activation. */ }
}
