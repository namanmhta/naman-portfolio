"use client";

import { useEffect, useRef } from "react";
import { playInterfaceClick } from "./interface-sound";

export default function InterfaceFeedback() {
  const surface = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tooltip = surface.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    let target: Element | null = null;
    let pointer: PointerEvent | null = null;
    let frame = 0;
    let x = 0, y = 0, nextX = 0, nextY = 0, vx = 0, vy = 0;
    let previous = 0;

    function tick(time: number) {
      frame = 0;
      const dt = Math.min(.032, (time - previous) / 1000);
      previous = time;
      const decay = Math.exp(-37 * dt);
      // Exact critically damped spring, independent of refresh rate.
      const dx = x - nextX, dy = y - nextY;
      const bx = vx + 37 * dx, by = vy + 37 * dy;
      x = nextX + (dx + bx * dt) * decay;
      y = nextY + (dy + by * dt) * decay;
      vx = (vx - 37 * bx * dt) * decay;
      vy = (vy - 37 * by * dt) * decay;
      draw();
      if (Math.hypot(x - nextX, y - nextY, vx / 37, vy / 37) > .15) frame = requestAnimationFrame(tick);
    }

    function draw() {
      tooltip.style.translate = `${x}px ${y}px`;
    }

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      target = null;
      pointer = null;
      tooltip.removeAttribute("data-visible");
      if (tooltip.matches(":popover-open")) tooltip.hidePopover();
    }

    function show(element: Element | null, event: PointerEvent | null) {
      const label = element?.getAttribute("data-tooltip");
      if (!element || !label) { hide(); return; }
      const fresh = target !== element || Boolean(pointer) !== Boolean(event);
      target = element;
      pointer = event;
      if (reduced.matches) event = null;
      if (fresh) tooltip.textContent = label;
      if (typeof tooltip.showPopover === "function" && !tooltip.matches(":popover-open")) tooltip.showPopover();
      const width = tooltip.offsetWidth, height = tooltip.offsetHeight;
      const rect = element.getBoundingClientRect();
      const px = event?.clientX ?? rect.left, py = event?.clientY ?? rect.bottom;
      const right = innerWidth - width - 8, bottom = innerHeight - height - 8;
      nextX = Math.max(8, Math.min(right, event ? (px + 14 <= right ? px + 14 : px - width - 14) : px));
      nextY = py + 14;
      if (nextX < rect.right && nextX + width > rect.left && nextY < rect.bottom && nextY + height > rect.top) nextY = rect.bottom + 8;
      if (nextY > bottom) nextY = Math.min(event ? py - 14 : rect.top - 8, rect.top - 8) - height;
      nextY = Math.max(8, Math.min(bottom, nextY));
      if (fresh || !event || reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        x = nextX;
        y = nextY;
        vx = vy = 0;
        draw();
      } else if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
      tooltip.setAttribute("data-visible", "");
    }

    const anchor = (element: EventTarget | null) => element instanceof Element ? element.closest("[data-tooltip]") : null;
    document.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || !fine.matches) return;
      const element = anchor(event.target);
      if (element || pointer) show(element, event);
    }, options);
    document.addEventListener("pointerout", event => {
      if (pointer && !event.relatedTarget) hide();
    }, options);
    document.addEventListener("pointerdown", hide, options);
    document.addEventListener("focusin", event => {
      const element = anchor(event.target);
      if (element && event.target instanceof Element && event.target.matches(":focus-visible")) show(element, null);
    }, options);
    document.addEventListener("focusout", hide, options);
    document.addEventListener("scroll", hide, { ...options, capture: true });
    window.addEventListener("resize", hide, options);
    window.addEventListener("blur", hide, options);
    document.addEventListener("keydown", event => { if (event.key === "Escape") hide(); }, options);
    function activate(event: MouseEvent) {
      if (!event.isTrusted || (event.type === "auxclick" && event.button !== 1) || !(event.target instanceof Element)) return;
      const control = event.target.closest("a[href], button, summary, input:is([type=checkbox],[type=radio],[type=submit],[type=button]), [data-interface-click]");
      if (!control || control.matches(":disabled, [aria-disabled=true], [data-sound-managed]")) return;
      if (event.type === "auxclick" && !control.matches("a[href]")) return;
      playInterfaceClick(control.matches('[data-interface-click="deep"]'));
    }
    document.addEventListener("cancel", event => {
      if (event.isTrusted && event.target instanceof HTMLDialogElement) playInterfaceClick();
    }, { ...options, capture: true });
    document.addEventListener("click", activate, { ...options, capture: true });
    document.addEventListener("auxclick", activate, { ...options, capture: true });
    return () => { controller.abort(); hide(); };
  }, []);

  return <div ref={surface} popover="manual" className="interface-tooltip" aria-hidden="true" />;
}
