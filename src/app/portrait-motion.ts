import { spring } from "./peel-motion";

export const portraitHover = "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

const cell = 4;
const radius = 34;
const maxShift = 7;

type Area = { x: number; y: number; width: number; height: number };

function drawFragments(context: CanvasRenderingContext2D, image: HTMLImageElement, clean: HTMLCanvasElement,
  width: number, height: number,
  x: number, y: number, strength: number, previous: Area | undefined) {
  const sampleX = image.naturalWidth / width;
  const sampleY = image.naturalHeight / height;
  if (previous) {
    // Restore whole backing pixels so repeated partial redraws cannot leave sampling seams.
    const scaleX = clean.width / width;
    const scaleY = clean.height / height;
    const left = Math.floor(previous.x * scaleX);
    const top = Math.floor(previous.y * scaleY);
    const w = Math.ceil((previous.x + previous.width) * scaleX) - left;
    const h = Math.ceil((previous.y + previous.height) * scaleY) - top;
    context.save();
    context.resetTransform();
    context.clearRect(left, top, w, h);
    context.drawImage(clean, left, top, w, h, left, top, w, h);
    context.restore();
  }

  const startX = Math.max(0, Math.floor((x - radius) / cell) * cell);
  const startY = Math.max(0, Math.floor((y - radius) / cell) * cell);
  const endX = Math.min(width, x + radius);
  const endY = Math.min(height, y + radius);
  const fragments = [];

  for (let row = startY; row < endY; row += cell) {
    for (let column = startX; column < endX; column += cell) {
      const pattern = ((column * 19) ^ (row * 43) ^ ((column + row) * 7)) % 97;
      const distance = Math.hypot(column + cell / 2 - x, row + cell / 2 - y);
      const influence = Math.max(0, 1 - distance / radius);
      const displacement = maxShift * influence * influence * strength;
      if (pattern > 40 || displacement < .55) continue;

      const w = Math.min(cell, width - column);
      const h = Math.min(cell, height - row);
      const angle = pattern * 2.4;
      fragments.push({ column, row, w, h, dx: Math.cos(angle) * displacement, dy: Math.sin(angle) * displacement });
      context.clearRect(column, row, w, h);
    }
  }
  for (const { column, row, w, h, dx, dy } of fragments) {
    context.drawImage(image, column * sampleX, row * sampleY, w * sampleX, h * sampleY, column + dx, row + dy, w, h);
  }

  const margin = maxShift + cell + 1;
  const left = Math.max(0, startX - margin);
  const top = Math.max(0, startY - margin);
  return { x: left, y: top, width: Math.min(width, Math.ceil(endX + margin)) - left,
    height: Math.min(height, Math.ceil(endY + margin)) - top };
}

export function attachPortraitMotion(bounds: HTMLElement, visual: HTMLElement, canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const preference = window.matchMedia(portraitHover);
  const x = { position: 0, velocity: 0 };
  const y = { position: 0, velocity: 0 };
  const lift = { position: 0, velocity: 0 };
  let context: CanvasRenderingContext2D | null | undefined;
  let clean: HTMLCanvasElement | undefined;
  let previous: Area | undefined;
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

    if (!active && !moving) {
      reset();
      return;
    }

    const shiftX = Math.max(-6, Math.min(6, x.position));
    const shiftY = Math.max(-6, Math.min(6, y.position));
    const strength = Math.max(0, Math.min(1, lift.position));
    const scale = 1 + .03 * strength;
    visual.style.transform = `translate(${shiftX}px, ${shiftY}px) scale(${scale})`;

    let following = false;
    if (point && image.complete && image.naturalWidth && width > 0 && height > 0) {
      if (context === undefined) context = canvas.getContext("2d");
      if (context) {
        if (!previous || !clean) {
          const ratio = Math.min(devicePixelRatio, 2);
          const pixelWidth = Math.round(width * ratio);
          const pixelHeight = Math.round(height * ratio);
          if (!clean || clean.width !== pixelWidth || clean.height !== pixelHeight) {
            clean = document.createElement("canvas");
            clean.width = pixelWidth;
            clean.height = pixelHeight;
            clean.getContext("2d")?.drawImage(image, 0, 0, pixelWidth, pixelHeight);
          }
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
          context.drawImage(clean, 0, 0);
          context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
          visual.dataset.distorted = "";
        }
        const target = sample ?? { ...point };
        const blend = 1 - Math.exp(-dt * 58);
        target.x += (point.x - target.x) * blend;
        target.y += (point.y - target.y) * blend;
        following = Math.hypot(point.x - target.x, point.y - target.y) > .1;
        sample = following ? target : { ...point };

        // Undo the visual transform so the disturbance tracks the pointer in image space.
        const localX = (sample.x - width / 2 - shiftX) / scale + width / 2;
        const localY = (sample.y - height / 2 - shiftY) / scale + height / 2;
        previous = drawFragments(context, image, clean, width, height, localX, localY, strength, previous);
      }
    }
    if (moving || following) frame = requestAnimationFrame(render);
  }

  function aim(event: globalThis.PointerEvent) {
    if (event.pointerType !== "mouse" || !preference.matches) return;
    const box = bounds.getBoundingClientRect();
    if (!box.width || !box.height) return;
    if (width !== box.width || height !== box.height) previous = undefined;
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
    previous = undefined;
    for (const state of [x, y, lift]) {
      state.position = state.velocity = 0;
    }
    visual.style.removeProperty("transform");
    delete visual.dataset.portraitHover;
    delete visual.dataset.distorted;
  }

  bounds.addEventListener("pointerenter", aim);
  bounds.addEventListener("pointermove", aim);
  bounds.addEventListener("pointerleave", leave);
  bounds.addEventListener("pointercancel", leave);
  preference.addEventListener("change", reset);
  window.addEventListener("resize", reset);
  return () => {
    bounds.removeEventListener("pointerenter", aim);
    bounds.removeEventListener("pointermove", aim);
    bounds.removeEventListener("pointerleave", leave);
    bounds.removeEventListener("pointercancel", leave);
    preference.removeEventListener("change", reset);
    window.removeEventListener("resize", reset);
    reset();
  };
}
