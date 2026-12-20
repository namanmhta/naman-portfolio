import { subscribeRadioSignal } from "./radio-signal";

const radius = 70;
const displacement = 15;
const sensitivity = .65;
const paletteColors = ["--color-text", "--color-secondary", "--color-muted", "--color-heading-secondary", "--color-control-border"];
const ranges = [[30, 240], [240, 2300], [2300, 10000]] as const;

function noise(x: number, y: number) {
  const value = Math.imul(x + 31, 374761393) ^ Math.imul(y + 17, 668265263);
  const mixed = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 4294967296;
}

export type SignalPulse = "click" | "open" | "close" | "sent";
const pulseTypes = {
  click: { lifetime: 720, force: 18 },
  open: { lifetime: 860, force: 26 },
  close: { lifetime: 670, force: 13 },
  sent: { lifetime: 800, force: 22 },
} as const;

export function attachSignalWave(stage: HTMLElement, canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(any-pointer: fine) and (any-hover: hover)");
  const theme = getComputedStyle(stage);
  const palette = paletteColors.map(name => theme.getPropertyValue(name).trim());
  const accent = theme.getPropertyValue("--color-accent").trim();
  const pulses: { x: number; y: number; start: number; lifetime: number; force: number; sent: boolean }[] = [];
  let phase = 0;
  let width = 0;
  let height = 0;
  let pitch = 6;
  let visible = false;
  let needsSize = true;
  let frame = 0;
  let last = 0;
  let pointer: { x: number; y: number } | null = null;
  let cursorX = 0;
  let cursorY = 0;
  let influence = 0;
  let analyser: AnalyserNode | null = null;
  let binHz = 1;
  let bins: Uint8Array<ArrayBuffer> = new Uint8Array(0);
  const bands = new Float32Array(3);
  let dots: { x: number; t: number; offset: number; envelope: number; density: number; random: number; redSeed: number; size: number }[] = [];

  function setup() {
    const { width: w, height: h } = stage.getBoundingClientRect();
    if (!w || !h || (w === width && h === height && dots.length)) return;
    width = w;
    height = h;
    pitch = Math.max(4, Math.ceil(width / 156));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.ceil(width * dpr);
    canvas.height = Math.ceil(height * dpr);
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);

    dots = [];
    const columns = Math.floor(width / pitch);
    const rows = Math.ceil(height * .82 / pitch);
    for (let i = 1; i < columns; i++) {
      const t = i / columns;
      const silhouette = Math.sin(Math.PI * t) ** .58;
      const shoulder = .44 + .56 * Math.sin(Math.PI * t) ** .75;
      const envelope = height * silhouette * shoulder;
      for (let j = 0; j < rows; j++) {
        const offset = (j - rows / 2) * pitch;
        const distance = Math.abs(offset) / Math.max(pitch, envelope * .09);
        if (distance > 1.5) continue;
        const random = noise(i, j);
        const density = Math.min(1, Math.max(0, 1.3 - distance));
        dots.push({ x: i * pitch, t, offset, envelope, density, random, redSeed: noise(i + 109, j + 53),
          size: Math.max(1, Math.round(pitch * (.1 + density * .53 + noise(j, i) * .14))) });
      }
    }
  }

  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (now - last < 32 && last) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const dt = last ? Math.min(80, now - last) : 33;
    last = now;
    if (needsSize) {
      setup();
      needsSize = false;
    }
    const motion = !reduced.matches;
    const audio = motion && analyser;
    if (motion) phase += dt / 1000;
    else pulses.length = 0;
    for (let i = pulses.length - 1; i >= 0; i--) {
      if (now - pulses[i].start >= pulses[i].lifetime) pulses.splice(i, 1);
    }
    const time = motion ? phase : 0;
    if (audio) audio.getByteFrequencyData(bins);

    for (let i = 0; i < bands.length; i++) {
      let level = 0;
      if (audio) {
        const start = Math.max(1, Math.floor(ranges[i][0] / binHz));
        const end = Math.min(bins.length, Math.ceil(ranges[i][1] / binHz));
        for (let j = start; j < end; j++) level += bins[j];
        level = level / Math.max(1, end - start) / 255;
      }
      bands[i] = motion ? bands[i] + (level * sensitivity - bands[i]) * (1 - Math.exp(-dt / 135)) : 0;
      if (!audio && bands[i] < .006) bands[i] = 0;
    }

    if (motion && pointer) {
      const blend = 1 - Math.exp(-dt / 56);
      cursorX += (pointer.x - cursorX) * blend;
      cursorY += (pointer.y - cursorY) * blend;
      if (Math.hypot(pointer.x - cursorX, pointer.y - cursorY) < .28) {
        cursorX = pointer.x;
        cursorY = pointer.y;
      }
    }
    const wanted = motion && pointer ? 1 : 0;
    influence = motion ? influence + (wanted - influence) * (1 - Math.exp(-dt / (wanted ? 56 : 100))) : 0;
    if (Math.abs(wanted - influence) < .012) influence = wanted;

    const bass = bands[0];
    const mid = bands[1];
    const treble = bands[2];
    ctx.clearRect(0, 0, width, height);
    let column = -1;
    let axis = 0;
    let thickness = 1;
    for (const dot of dots) {
      if (dot.random > dot.density * (.86 + mid * .08) + .033 + treble * .09) continue;
      let x = dot.x;
      if (x !== column) {
        column = x;
        const t = dot.t;
        const wave = Math.sin(t * 32 - time * .95 + .8) * .17
          + Math.sin(t * 54 - time * 1.38 - .9) * .078
          + Math.sin(t * 17 - time * .57 + .2) * .055;
        axis = height / 2 + dot.envelope * wave * (1 + bass * .58);
        thickness = .94 + .14 * Math.sin(t * 21 - time * .71) + bass * .38 + mid * .22;
      }
      let y = axis + dot.offset * thickness;
      let push = 0;
      if (influence) {
        const dx = x - cursorX;
        const dy = y - cursorY;
        const distance = Math.hypot(dx, dy);
        const falloff = Math.max(0, 1 - distance / radius);
        push = falloff * falloff * influence;
        const distanceToMove = displacement * push;
        x += dx / Math.max(1, distance) * distanceToMove;
        y += dy / Math.max(1, distance) * distanceToMove;
      }

      let shockX = 0;
      let shockY = 0;
      let heat = 0;
      for (const pulse of pulses) {
        const progress = Math.max(0, (now - pulse.start) / pulse.lifetime);
        const ux = x - pulse.x;
        const uy = y - pulse.y;
        const distance = Math.hypot(ux, uy);
        const front = progress * Math.max(150, width * .57);
        const offset = distance - front;
        const edge = Math.max(0, 1 - Math.abs(offset) / 88);
        const fade = edge * edge * (1 - progress) ** 1.55;
        const movement = pulse.force * fade * Math.cos(offset / 18);
        shockX += ux / Math.max(1, distance) * movement;
        shockY += uy / Math.max(1, distance) * movement;
        heat = Math.max(heat, fade * (pulse.sent ? .85 : .22));
      }
      const shockLength = Math.hypot(shockX, shockY);
      const limit = shockLength > 26 ? 26 / shockLength : 1;
      x += shockX * limit;
      y += shockY * limit;
      const red = dot.redSeed < .024 + treble * .025 + push * .12 + heat;
      const tone = Math.min(4, Math.floor((1 - dot.density) ** 2 * 4));
      ctx.fillStyle = red ? accent : palette[tone];
      ctx.fillRect(Math.round(x), Math.round(y), dot.size, dot.size);
    }

    if (motion) frame = requestAnimationFrame(draw);
    else last = 0;
  }

  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function suspend() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    pointer = null;
    influence = 0;
    bands.fill(0);
    pulses.length = 0;
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "touch" || !fine.matches || reduced.matches) return;
    const box = stage.getBoundingClientRect();
    pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    if (!influence) {
      cursorX = pointer.x;
      cursorY = pointer.y;
    }
    schedule();
  }

  function leave() {
    if (!pointer) return;
    pointer = null;
    schedule();
  }

  function pulse(kind: SignalPulse, event?: MouseEvent) {
    if (reduced.matches || !visible || document.hidden) return;
    const box = stage.getBoundingClientRect();
    if (pulses.length >= 4) pulses.shift();
    pulses.push({
      ...pulseTypes[kind], sent: kind === "sent", start: performance.now(),
      x: event ? event.clientX - box.left : width / 2,
      y: event ? event.clientY - box.top : height / 2,
    });
    schedule();
  }

  function click(event: MouseEvent) {
    if (event.target === stage) pulse("click", event);
  }

  function onVisibility() {
    if (document.hidden) suspend();
    else schedule();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else suspend();
  });
  const resize = new ResizeObserver(() => { needsSize = true; schedule(); });
  const stopAudio = subscribeRadioSignal(signal => {
    analyser = signal;
    if (signal) {
      binHz = signal.context.sampleRate / signal.fftSize;
      if (bins.length !== signal.frequencyBinCount) bins = new Uint8Array(signal.frequencyBinCount);
    }
    schedule();
  });

  observer.observe(stage);
  resize.observe(stage);
  stage.addEventListener("click", click);
  stage.addEventListener("pointermove", move, { passive: true });
  stage.addEventListener("pointerleave", leave);
  stage.addEventListener("pointercancel", leave);
  document.addEventListener("visibilitychange", onVisibility);
  reduced.addEventListener("change", schedule);
  fine.addEventListener("change", leave);

  return { pulse, dispose() {
    suspend();
    stopAudio();
    observer.disconnect();
    resize.disconnect();
    stage.removeEventListener("click", click);
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", leave);
    stage.removeEventListener("pointercancel", leave);
    document.removeEventListener("visibilitychange", onVisibility);
    reduced.removeEventListener("change", schedule);
    fine.removeEventListener("change", leave);
  } };
}
