import type { PointerEvent } from "react";

function moveMagneticItem(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
  const item = event.currentTarget;
  const { left, top, width, height } = item.getBoundingClientRect();
  const axis = (position: number, size: number) => Math.max(-1, Math.min(1, position / size * 2 - 1));
  item.dataset.magneticHover = "";
  item.style.setProperty("--magnetic-x", `${4 * axis(event.clientX - left, width)}px`);
  item.style.setProperty("--magnetic-y", `${3 * axis(event.clientY - top, height)}px`);
}

function resetMagneticItem(event: PointerEvent<HTMLElement>) {
  const item = event.currentTarget;
  delete item.dataset.magneticHover;
  item.style.removeProperty("--magnetic-x");
  item.style.removeProperty("--magnetic-y");
}

export const magneticEvents = {
  onPointerEnter: moveMagneticItem,
  onPointerMove: moveMagneticItem,
  onPointerLeave: resetMagneticItem,
  onPointerCancel: resetMagneticItem,
};
