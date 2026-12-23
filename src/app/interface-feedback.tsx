"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { playInterfaceClick } from "./interface-sound";

const pointerOffset = 20;
const aboveGap = 4;
const viewportInset = 8;

export default function InterfaceFeedback() {
  const pathname = usePathname();
  const surface = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const tooltip = surface.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    const proximity = document.querySelector<SVGPathElement>("[data-tooltip-proximity]");
    let lastPointer: PointerEvent | null = null;
    let target: Element | null = null;
    let pointer = false;
    let width = 0;
    let height = 0;
    let press: { x: number; y: number; managed: boolean } | null = null;

    function hide(immediate = false) {
      if (!target) return;
      target = null;
      pointer = false;
      tooltip.toggleAttribute("data-tooltip-suppressed", immediate);
      tooltip.removeAttribute("data-visible");
      if (tooltip.matches(":popover-open")) tooltip.hidePopover();
    }

    function show(element: Element | null, event: PointerEvent | null) {
      const label = element?.getAttribute("data-tooltip");
      if (!element || !label) { hide(); return; }
      if (element !== target || tooltip.textContent !== label) {
        tooltip.textContent = label;
        if (typeof tooltip.showPopover === "function" && !tooltip.matches(":popover-open")) tooltip.showPopover();
        width = tooltip.offsetWidth;
        height = tooltip.offsetHeight;
      }
      tooltip.removeAttribute("data-tooltip-suppressed");
      target = element;
      pointer = event !== null;

      const viewport = document.documentElement;
      const right = viewport.clientWidth - width - viewportInset;
      const bottom = viewport.clientHeight - height - viewportInset;
      let x: number;
      let y: number;
      if (element.hasAttribute("data-ruler-tick")) {
        const rect = element.getBoundingClientRect();
        // Expanded marks reach up to 54px from the mark's 8px inset.
        x = rect.left + 70;
        y = rect.top + (rect.height - height) / 2;
      } else if (event && !reduced.matches) {
        const { clientX, clientY } = event;
        const left = clientX - width - pointerOffset;
        const flipLeft = clientX + pointerOffset > right &&
          (left >= viewportInset || clientX > viewport.clientWidth / 2);
        x = flipLeft ? left : clientX + pointerOffset;
        y = clientY - height - aboveGap;
        if (y < viewportInset) y = clientY + pointerOffset;
      } else {
        const rect = element.getBoundingClientRect();
        x = rect.left;
        y = rect.bottom + 14;
        if (y > bottom) y = rect.top - height - viewportInset;
      }

      x = Math.max(viewportInset, Math.min(x, right));
      y = Math.max(viewportInset, Math.min(y, bottom));
      tooltip.style.translate = `${x}px ${y}px`;
      tooltip.setAttribute("data-visible", "");
    }

    const anchor = (element: EventTarget | null) => element instanceof Element ? element.closest("[data-tooltip]") : null;
    function nearCorner(event: PointerEvent, hit: EventTarget | null = event.target) {
      if (!proximity?.hasAttribute("data-tooltip-ready")) return null;
      // The fixed fold SVG uses viewport coordinates.
      const point = new DOMPoint(event.clientX, event.clientY);
      const onHandle = hit instanceof Element && hit.hasAttribute("data-peel-handle");
      return (onHandle || proximity.isPointInFill(point) || proximity.isPointInStroke(point)) &&
        !document.querySelector(":modal") ? proximity : null;
    }

    document.addEventListener("tooltip-proximity-change", () => {
      if (!proximity?.hasAttribute("data-tooltip-ready")) {
        if (target === proximity) hide(true);
      } else if (lastPointer && fine.matches && nearCorner(lastPointer, document.elementFromPoint(lastPointer.clientX, lastPointer.clientY))) {
        show(proximity, lastPointer);
      }
    }, options);
    document.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || !fine.matches) return;
      lastPointer = event;
      const element = anchor(event.target) ?? nearCorner(event);
      if (element || pointer) show(element, event);
    }, options);
    document.addEventListener("pointerout", event => {
      if (!event.relatedTarget) lastPointer = null;
      if (pointer && (!event.relatedTarget || (target !== proximity && !anchor(event.relatedTarget)))) hide();
    }, options);
    document.addEventListener("pointerdown", event => {
      hide(target !== null && target === proximity);
      press = event.isPrimary && event.button === 0 ? {
        x: event.clientX,
        y: event.clientY,
        managed: event.target instanceof Element && Boolean(event.target.closest("[data-sound-managed]")),
      } : null;
    }, { ...options, capture: true });
    document.addEventListener("beforetoggle", event => {
      if (event.target instanceof HTMLDialogElement && (event as ToggleEvent).newState === "open") hide();
    }, { ...options, capture: true });
    document.addEventListener("focusin", event => {
      const element = anchor(event.target);
      if (element && event.target instanceof Element && event.target.matches(":focus-visible")) show(element, null);
    }, options);
    document.addEventListener("focusout", () => hide(), options);
    document.addEventListener("scroll", () => hide(), { ...options, capture: true });
    window.addEventListener("resize", () => hide(), options);
    window.addEventListener("blur", () => { lastPointer = null; hide(); }, options);
    document.addEventListener("keydown", event => { if (event.key === "Escape") hide(); }, options);
    function activate(event: MouseEvent) {
      if (!event.isTrusted || (event.type === "auxclick" && event.button !== 1) || !(event.target instanceof Element)) return;
      const control = event.target.closest('a[href], button, summary, select, input:is([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"]), label, [data-interface-click]');
      if (control?.matches('a[href], [data-interface-click]')) hide();
      const origin = press;
      press = null;
      if (event.type === "auxclick" && !control?.matches("a[href]")) return;
      if (!control || control.matches(":disabled, [aria-disabled=true], [data-sound-managed]")) return;
      // A label forwards its click to the associated control.
      if (control instanceof HTMLLabelElement && control.control) return;
      if (event.detail && origin &&
          (origin.managed || Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 8)) return;
      playInterfaceClick(control.hasAttribute("data-radio-switch") ? "radio" : "click");
    }
    document.addEventListener("cancel", event => {
      if (event.isTrusted && event.target instanceof HTMLDialogElement) playInterfaceClick();
    }, { ...options, capture: true });
    document.addEventListener("click", activate, { ...options, capture: true });
    document.addEventListener("auxclick", activate, { ...options, capture: true });
    return () => { controller.abort(); hide(); };
  }, [pathname]);

  return <div ref={surface} popover="manual" className="interface-tooltip" aria-hidden="true" />;
}
