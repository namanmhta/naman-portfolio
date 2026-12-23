import { spring } from "./peel-motion";

export const portraitHover = "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

const spacing = 6;
const radius = 54;
const maxShift = 29;
const auraBands = [
  { top: .10, bottom: .37, count: 22 },
  { top: .37, bottom: .64, count: 10 },
  { top: .64, bottom: .91, count: 26 },
];
const auraInterval = 1000 / 60;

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

type AuraPixel = {
  x: number;
  y: number;
  color: string;
  size: number;
  phase: number;
  lifetime: number;
  travel: number;
  curve: number;
  slope: number;
};

function sampleParticles(data: Uint8ClampedArray, clean: HTMLCanvasElement, width: number, height: number) {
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

function sampleAura(data: Uint8ClampedArray, clean: HTMLCanvasElement, width: number, height: number) {
  const pixels: AuraPixel[] = [];
  const ratio = clean.width / width;
  const lowerEdge = clean.width * .52;

  for (const { top, bottom, count } of auraBands) {
    for (let row = 0; row < count; row++) {
      const i = pixels.length;
      const seed = Math.imul(i + 1, 0x9e3779b1) >>> 0;
      const position = (row + .2 + .6 * (seed % 97) / 97) / count;
      const y = Math.floor(clean.height * (top + (bottom - top) * position));
      for (let x = clean.width - 2; x >= lowerEdge; x--) {
        const offset = (y * clean.width + x) * 4;
        if (data[offset + 3] < 210 || data[offset - 1] < 170) continue;
        pixels.push({
          x: x / ratio,
          y: y * height / clean.height,
          color: `rgb(${data[offset]},${data[offset + 1]},${data[offset + 2]})`,
          size: 1 + (seed >>> 8) % 3,
          phase: (i * .61803398875) % 1,
          lifetime: 1.9 + seed % 19 / 10,
          travel: 14 + (seed >>> 16) % 23,
          curve: ((seed >>> 20) % 15 - 7) * .95,
          slope: (seed >>> 25) % 9 - 4,
        });
        break;
      }
    }
  }
  return pixels;
}

function fade(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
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
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const x = { position: 0, velocity: 0 };
  const y = { position: 0, velocity: 0 };
  const lift = { position: 0, velocity: 0 };
  let context: CanvasRenderingContext2D | null | undefined;
  let clean: HTMLCanvasElement | undefined;
  let particles: Particle[] = [];
  let aura: AuraPixel[] = [];
  let onscreen = false;
  let auraTime = 0;
  let nextAuraDraw = 0;
  let gridX = 1;
  let gridY = 1;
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
    if (frame || !onscreen || document.hidden || !image.complete || !image.naturalWidth) return;
    time = performance.now();
    nextAuraDraw = time;
    frame = requestAnimationFrame(render);
  }

  function prepare() {
    if (ready && clean) return true;
    const box = bounds.getBoundingClientRect();
    ({ width, height } = box);
    if (!width || !height) return false;
    context ??= canvas.getContext("2d");
    if (!context) return false;

    bleed = Number.parseFloat(getComputedStyle(canvas).getPropertyValue("--portrait-bleed"));
    const ratio = Math.min(devicePixelRatio, 2);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (!clean || clean.width !== pixelWidth || clean.height !== pixelHeight) {
      clean = document.createElement("canvas");
      clean.width = pixelWidth;
      clean.height = pixelHeight;
      const source = clean.getContext("2d");
      if (!source) return false;
      source.drawImage(image, 0, 0, pixelWidth, pixelHeight);
      const { data } = source.getImageData(0, 0, pixelWidth, pixelHeight);
      particles = sampleParticles(data, clean, width, height);
      aura = sampleAura(data, clean, width, height);
    }
    canvas.width = Math.round((width + 2 * bleed) * ratio);
    canvas.height = Math.round((height + 2 * bleed) * ratio);
    const scaleX = canvas.width / (width + 2 * bleed);
    const scaleY = canvas.height / (height + 2 * bleed);
    gridX = scaleX;
    gridY = scaleY;
    context.setTransform(scaleX, 0, 0, scaleY, Math.round(bleed * scaleX), Math.round(bleed * scaleY));
    ready = true;
    return true;
  }

  function render(now: number) {
    frame = 0;
    if (!onscreen || document.hidden || !prepare() || !context || !clean) return;
    // Cap the resting aura on high-refresh displays without slowing hover.
    if (!point && !reduced.matches && now + 1 < nextAuraDraw) {
      frame = requestAnimationFrame(render);
      return;
    }
    const elapsed = Math.max(0, (now - time) / 1000);
    const dt = Math.min(.05, elapsed);
    time = now;
    nextAuraDraw = Math.max(nextAuraDraw + auraInterval, now + auraInterval - 1);
    const targetX = active && point ? 6 * (2 * point.x / width - 1) : 0;
    const targetY = active && point ? 6 * (2 * point.y / height - 1) : 0;
    function step(state: typeof x, goal: number) {
      Object.assign(state, spring(state.position, goal, state.velocity, dt, 24, .9));
      if (Math.abs(state.position - goal) > .002 || Math.abs(state.velocity) > .04) return true;
      state.position = goal;
      state.velocity = 0;
      return false;
    }
    let moving = false;
    if (point) {
      const moveX = step(x, targetX);
      const moveY = step(y, targetY);
      const liftChanged = step(lift, active ? 1 : 0);
      moving = moveX || moveY || liftChanged;
    }

    const shiftX = Math.max(-6, Math.min(6, x.position));
    const shiftY = Math.max(-6, Math.min(6, y.position));
    const strength = Math.max(0, Math.min(1, lift.position));
    const scale = 1 + .03 * strength;
    if (point) visual.style.transform = `translate(${shiftX}px, ${shiftY}px) scale(${scale})`;

    if (!reduced.matches) auraTime += elapsed * (1 + .3 * strength);
    context.clearRect(-bleed, -bleed, width + 2 * bleed, height + 2 * bleed);
    for (const pixel of aura) {
      const progress = ((reduced.matches ? 0 : auraTime) / pixel.lifetime + pixel.phase) % 1;
      const distance = pixel.travel * progress * (.8 + .2 * progress) * (1 + .13 * strength);
      const drift = pixel.slope * progress + pixel.curve * progress * Math.sin(progress * Math.PI);
      context.globalAlpha = fade(progress / .18) * fade((1 - progress) / .68) * (.47 + .13 * strength);
      context.fillStyle = pixel.color;
      const drawX = Math.round((pixel.x - 1 + distance) * gridX) / gridX;
      const drawY = Math.round((pixel.y + drift) * gridY) / gridY;
      context.fillRect(drawX, drawY, pixel.size, pixel.size);
    }
    context.globalAlpha = 1;

    if (point) {
      const target = sample ?? { ...point };
      const blend = 1 - Math.exp(-dt * 58);
      target.x += (point.x - target.x) * blend;
      target.y += (point.y - target.y) * blend;
      sample = target;

      // Convert the pointer to the same local coordinates as the magnetic image.
      const cursor = active ? { x: (sample.x - width / 2 - shiftX) / scale + width / 2,
        y: (sample.y - height / 2 - shiftY) / scale + height / 2 } : undefined;
      const flying = particles.filter(particle => moveParticle(particle, cursor, dt, now / 1000));

      if (active || moving || flying.length) {
        visual.dataset.distorted = "";
        context.drawImage(clean, 0, 0, width, height);
        // Leave a faint trace as each tile lifts, keeping facial features readable.
        context.globalCompositeOperation = "destination-out";
        context.fillStyle = "#000";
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
      } else {
        resetInteraction();
      }
    }
    if (!reduced.matches) frame = requestAnimationFrame(render);
  }

  function aim(event: globalThis.PointerEvent) {
    if (event.pointerType !== "mouse" || !preference.matches) return;
    const box = bounds.getBoundingClientRect();
    if (!box.width || !box.height) return;
    point = {
      x: Math.max(0, Math.min(box.width, event.clientX - box.left)),
      y: Math.max(0, Math.min(box.height, event.clientY - box.top)),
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

  function resetInteraction() {
    active = false;
    point = sample = undefined;
    for (const particle of particles) particle.dx = particle.dy = particle.vx = particle.vy = 0;
    for (const state of [x, y, lift]) {
      state.position = state.velocity = 0;
    }
    visual.style.removeProperty("transform");
    delete visual.dataset.portraitHover;
    delete visual.dataset.distorted;
  }

  function syncVisibility() {
    if (!onscreen || document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      resetInteraction();
    } else schedule();
  }

  function resize() {
    ready = false;
    resetInteraction();
    schedule();
  }

  function syncPreference() {
    resetInteraction();
    schedule();
  }

  const intersection = new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    syncVisibility();
  });
  const sizeObserver = new ResizeObserver(resize);
  intersection.observe(bounds);
  sizeObserver.observe(bounds);
  image.addEventListener("load", resize);
  document.addEventListener("visibilitychange", syncVisibility);
  window.addEventListener("blur", leave);
  bounds.addEventListener("pointerenter", aim);
  bounds.addEventListener("pointermove", aim);
  bounds.addEventListener("pointerleave", leave);
  bounds.addEventListener("pointercancel", leave);
  preference.addEventListener("change", syncPreference);
  reduced.addEventListener("change", syncPreference);
  return () => {
    intersection.disconnect();
    sizeObserver.disconnect();
    cancelAnimationFrame(frame);
    image.removeEventListener("load", resize);
    document.removeEventListener("visibilitychange", syncVisibility);
    window.removeEventListener("blur", leave);
    bounds.removeEventListener("pointerenter", aim);
    bounds.removeEventListener("pointermove", aim);
    bounds.removeEventListener("pointerleave", leave);
    bounds.removeEventListener("pointercancel", leave);
    preference.removeEventListener("change", syncPreference);
    reduced.removeEventListener("change", syncPreference);
    resetInteraction();
  };
}
