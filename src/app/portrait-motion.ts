import { spring } from "./peel-motion";

export const portraitHover = "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

const spacing = 6;
const radius = 54;
const maxShift = 29;

type Particle = {
  x: number;
  y: number;
  size: number;
  phase: number;
  rate: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
};

function sampleParticles(clean: HTMLCanvasElement, width: number, height: number) {
  const context = clean.getContext("2d");
  if (!context) return [];
  const { data } = context.getImageData(0, 0, clean.width, clean.height);
  const particles: Particle[] = [];

  for (let y = 0; y + spacing <= height; y += spacing) {
    for (let x = 0; x + spacing <= width; x += spacing) {
      const seed = ((x * 73856093) ^ (y * 19349663)) >>> 0;
      if (seed % 7 > 3) continue;
      const size = 2 + seed % 4;
      const u = Math.floor((x + size / 2) * clean.width / width);
      const v = Math.floor((y + size / 2) * clean.height / height);
      if (data[(v * clean.width + u) * 4 + 3] < 160) continue;
      particles.push({ x, y, size, phase: seed % 628 / 100, rate: 9 + seed % 6,
        dx: 0, dy: 0, vx: 0, vy: 0 });
    }
  }
  return particles;
}

function moveParticle(particle: Particle, cursor: { x: number; y: number } | undefined, dt: number, seconds: number) {
  let targetX = 0;
  let targetY = 0;
  if (cursor) {
    const x = particle.x + particle.size / 2 - cursor.x;
    const y = particle.y + particle.size / 2 - cursor.y;
    const homeDistance = Math.hypot(x, y);
    const flightX = x + particle.dx;
    const flightY = y + particle.dy;
    const flightDistance = Math.hypot(flightX, flightY);
    const influence = Math.max(0, 1 - homeDistance / radius);
    const nearby = Math.hypot(particle.dx, particle.dy) > 1 ? Math.max(0, 1 - flightDistance / 25) : 0;
    const power = Math.min(maxShift, maxShift * influence ** 1.25 + nearby * 7);
    const angle = Math.atan2(y, x) + Math.sin(particle.phase) * .48;
    const drift = Math.max(influence, nearby * .6) * 5;
    const phase = seconds * (2.6 + (particle.rate - 9) * .47) + particle.phase;
    targetX = Math.cos(angle) * power + drift * Math.sin(phase) + nearby * 4 * flightX / Math.max(1, flightDistance);
    targetY = Math.sin(angle) * power + drift * Math.cos(phase * .73 + particle.phase) + nearby * 4 * flightY / Math.max(1, flightDistance);
  }

  if (!targetX && !targetY && Math.hypot(particle.dx, particle.dy, particle.vx / 12, particle.vy / 12) < .28) {
    particle.dx = particle.dy = particle.vx = particle.vy = 0;
    return false;
  }
  const sx = spring(particle.dx, targetX, particle.vx, dt, particle.rate, .84);
  const sy = spring(particle.dy, targetY, particle.vy, dt, particle.rate, .84);
  particle.dx = sx.position;
  particle.dy = sy.position;
  particle.vx = sx.velocity;
  particle.vy = sy.velocity;
  return true;
}

export function attachPortraitMotion(bounds: HTMLElement, visual: HTMLElement, canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const preference = window.matchMedia(portraitHover);
  const x = { position: 0, velocity: 0 };
  const y = { position: 0, velocity: 0 };
  const lift = { position: 0, velocity: 0 };
  let context: CanvasRenderingContext2D | null | undefined;
  let clean: HTMLCanvasElement | undefined;
  let particles: Particle[] = [];
  let bleed = 0;
  let ready = false;
  let frame = 0;
  let time = 0;
  let width = 0;
  let height = 0;
  let point: { x: number; y: number } | undefined;
  let sample: typeof point;
  let active = false;

  function schedule() {
    if (frame) return;
    time = performance.now();
    frame = requestAnimationFrame(render);
  }

  function render(now: number) {
    frame = 0;
    const dt = Math.max(0, Math.min(.05, (now - time) / 1000));
    time = now;
    const targetX = active && point ? 6 * (2 * point.x / width - 1) : 0;
    const targetY = active && point ? 6 * (2 * point.y / height - 1) : 0;
    function step(state: typeof x, goal: number) {
      Object.assign(state, spring(state.position, goal, state.velocity, dt, 24, .9));
      if (Math.abs(state.position - goal) > .002 || Math.abs(state.velocity) > .04) return true;
      state.position = goal;
      state.velocity = 0;
      return false;
    }
    const moving = [step(x, targetX), step(y, targetY), step(lift, active ? 1 : 0)].some(Boolean);

    const shiftX = Math.max(-6, Math.min(6, x.position));
    const shiftY = Math.max(-6, Math.min(6, y.position));
    const strength = Math.max(0, Math.min(1, lift.position));
    const scale = 1 + .03 * strength;
    visual.style.transform = `translate(${shiftX}px, ${shiftY}px) scale(${scale})`;

    let drifting = false;
    if (point && image.complete && image.naturalWidth) {
      if (context === undefined) context = canvas.getContext("2d");
      if (context) {
        if (!ready || !clean) {
          bleed = Number.parseFloat(getComputedStyle(canvas).getPropertyValue("--portrait-bleed"));
          const ratio = Math.min(devicePixelRatio, 2);
          const pixelWidth = Math.round(width * ratio);
          const pixelHeight = Math.round(height * ratio);
          if (!clean || clean.width !== pixelWidth || clean.height !== pixelHeight) {
            clean = document.createElement("canvas");
            clean.width = pixelWidth;
            clean.height = pixelHeight;
            clean.getContext("2d")?.drawImage(image, 0, 0, pixelWidth, pixelHeight);
            particles = sampleParticles(clean, width, height);
          }
          canvas.width = Math.round((width + 2 * bleed) * ratio);
          canvas.height = Math.round((height + 2 * bleed) * ratio);
          const scaleX = canvas.width / (width + 2 * bleed);
          const scaleY = canvas.height / (height + 2 * bleed);
          context.setTransform(scaleX, 0, 0, scaleY, bleed * scaleX, bleed * scaleY);
          visual.dataset.distorted = "";
          ready = true;
        }
        const target = sample ?? { ...point };
        const blend = 1 - Math.exp(-dt * 58);
        target.x += (point.x - target.x) * blend;
        target.y += (point.y - target.y) * blend;
        sample = target;

        // Convert the pointer to the same local coordinates as the magnetic image.
        const cursor = active ? { x: (sample.x - width / 2 - shiftX) / scale + width / 2,
          y: (sample.y - height / 2 - shiftY) / scale + height / 2 } : undefined;
        const flying = particles.filter(particle => moveParticle(particle, cursor, dt, now / 1000));
        drifting = flying.length > 0;

        context.clearRect(-bleed, -bleed, width + 2 * bleed, height + 2 * bleed);
        context.drawImage(clean, 0, 0, width, height);
        // Leave a faint trace as each tile lifts, keeping facial features readable.
        context.globalCompositeOperation = "destination-out";
        for (const { x, y, size, dx, dy } of flying) {
          context.globalAlpha = Math.min(.75, Math.hypot(dx, dy) / 13);
          context.fillRect(x, y, size, size);
        }
        context.globalCompositeOperation = "source-over";
        const sx = clean.width / width;
        const sy = clean.height / height;
        for (const { x, y, size, dx, dy } of flying) {
          context.globalAlpha = Math.min(1, Math.hypot(dx, dy) / 2);
          context.drawImage(clean, x * sx, y * sy, size * sx, size * sy, x + dx, y + dy, size, size);
        }
        context.globalAlpha = 1;
      }
    }
    if (moving || drifting) frame = requestAnimationFrame(render);
    else if (!active) reset();
  }

  function aim(event: globalThis.PointerEvent) {
    if (event.pointerType !== "mouse" || !preference.matches) return;
    const box = bounds.getBoundingClientRect();
    if (!box.width || !box.height) return;
    if (width !== box.width || height !== box.height) {
      ready = false;
      clean = undefined;
    }
    ({ width, height } = box);
    point = {
      x: Math.max(0, Math.min(width, event.clientX - box.left)),
      y: Math.max(0, Math.min(height, event.clientY - box.top)),
    };
    active = true;
    visual.dataset.portraitHover = "";
    schedule();
  }

  function leave() {
    if (!active) return;
    active = false;
    delete visual.dataset.portraitHover;
    schedule();
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    active = false;
    point = sample = undefined;
    ready = false;
    for (const particle of particles) particle.dx = particle.dy = particle.vx = particle.vy = 0;
    for (const state of [x, y, lift]) {
      state.position = state.velocity = 0;
    }
    visual.style.removeProperty("transform");
    delete visual.dataset.portraitHover;
    delete visual.dataset.distorted;
  }

  function onImageLoad() {
    if (active) schedule();
  }

  image.addEventListener("load", onImageLoad);
  window.addEventListener("blur", leave);
  bounds.addEventListener("pointerenter", aim);
  bounds.addEventListener("pointermove", aim);
  bounds.addEventListener("pointerleave", leave);
  bounds.addEventListener("pointercancel", leave);
  preference.addEventListener("change", reset);
  window.addEventListener("resize", reset);
  return () => {
    image.removeEventListener("load", onImageLoad);
    window.removeEventListener("blur", leave);
    bounds.removeEventListener("pointerenter", aim);
    bounds.removeEventListener("pointermove", aim);
    bounds.removeEventListener("pointerleave", leave);
    bounds.removeEventListener("pointercancel", leave);
    preference.removeEventListener("change", reset);
    window.removeEventListener("resize", reset);
    reset();
  };
}
