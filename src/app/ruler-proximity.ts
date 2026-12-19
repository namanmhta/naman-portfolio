import type { PointerEvent } from "react";

const lengths = [54, 42, 31, 23, 0];
const proximityPreference = "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

function resetTicks(ruler: HTMLElement) {
  ruler.querySelectorAll<HTMLElement>("[data-ruler-tick]").forEach(tick => {
    tick.style.removeProperty("--ruler-hover-length");
  });
}

export const rulerProximity = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    const ruler = event.currentTarget;
    if (event.pointerType === "touch" || !matchMedia(proximityPreference).matches) {
      resetTicks(ruler);
      return;
    }

    const ticks = ruler.querySelectorAll<HTMLElement>("[data-ruler-tick]");
    if (!ticks.length) return;
    const bounds = ruler.getBoundingClientRect();
    const step = bounds.height / ticks.length;
    const cursor = (event.clientY - bounds.top) / step - 0.5;

    ticks.forEach((tick, index) => {
      const distance = Math.abs(index - cursor);
      const near = Math.floor(distance);
      if (near >= lengths.length - 1) {
        tick.style.removeProperty("--ruler-hover-length");
        return;
      }

      const fraction = distance - near;
      const weight = fraction * fraction * (3 - 2 * fraction);
      const length = lengths[near] + (lengths[near + 1] - lengths[near]) * weight;
      tick.style.setProperty("--ruler-hover-length", String(length));
    });
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    resetTicks(event.currentTarget);
  },
  onPointerCancel(event: PointerEvent<HTMLElement>) {
    resetTicks(event.currentTarget);
  },
};
