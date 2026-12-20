"use client";

import { playInterfaceClick } from "./interface-sound";

import { useEffect, useRef } from "react";
import { constrainPull, foldGeometry, keyboardPull, restingCorner, spring, type PeelPoint } from "./peel-motion";
import { syncSketch } from "./peel-sketch";
import styles from "./behind-the-design.module.css";

const still = { x: 0, y: 0 };
let homepageMounted = false;

export default function BehindTheDesign() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const component = root.current;
    const layer = component?.querySelector<HTMLDivElement>("[data-sketch]");
    const handle = root.current?.querySelector("button");
    const drawing = root.current?.querySelector<SVGSVGElement>("[data-fold]");
    const proximity = drawing?.querySelector("[data-tooltip-proximity]");
    const cut = drawing?.querySelector("[data-cut]");
    const paper = drawing?.querySelector<SVGPathElement>("[data-paper]");
    const grain = drawing?.querySelector("[data-grain]");
    const crease = drawing?.querySelector("[data-crease]");
    const gradient = drawing?.querySelector("#peel-paper");
    const contactInk = drawing?.querySelector("#peel-contact");
    const contact = drawing?.querySelector("[data-contact]");
    const castInk = drawing?.querySelector("#peel-cast");
    const cast = drawing?.querySelector<SVGPathElement>("[data-cast]");
    const pickup = drawing?.querySelector("circle");
    const hero = document.getElementById("home-hero");
    const portrait = hero?.querySelector("img");
    if (!component || !layer || !handle || !drawing || !proximity || !cut || !paper || !grain || !crease || !gradient || !contactInk || !contact || !castInk || !cast || !pickup || !hero || !portrait) return;

    const sources = [...document.querySelectorAll<HTMLElement>("[data-peel-source]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const inspection = process.env.NODE_ENV === "development" && new URLSearchParams(location.search).has("inspect-sketch");
    let rest = restingCorner(document.documentElement.clientWidth);
    let position = rest;
    let velocity = still;
    let bounds = { x: 40, y: 42 };
    let lastMove = 0;
    let portraitBottom = 0;
    let frame = 0;
    let timer = 0;
    let entering = false;
    let holding = false;
    let recovering = false;
    let drag: { id: number; target: Element; start: PeelPoint; origin: PeelPoint } | undefined;

    const syncProximity = () => {
      const ready = !inspection && !handle.hidden && !entering && !holding && !recovering && !drag && !reduced.matches;
      if (proximity.hasAttribute("data-tooltip-ready") === ready) return;
      proximity.toggleAttribute("data-tooltip-ready", ready);
      proximity.dispatchEvent(new Event("tooltip-proximity-change", { bubbles: true }));
    };

    const aimGradient = (fill: Element, from: PeelPoint, to: PeelPoint) => {
      fill.setAttribute("x1", String(from.x));
      fill.setAttribute("y1", String(from.y));
      fill.setAttribute("x2", String(to.x));
      fill.setAttribute("y2", String(to.y));
    };

    const paint = (point: PeelPoint, speed: PeelPoint = still) => {
      const fold = foldGeometry(point, bounds, speed);
      position = fold.tip;
      velocity = speed;
      const lifted = Math.hypot(position.x - rest.x, position.y - rest.y);
      layer.style.clipPath = `path("${fold.opening}")`;
      cut.setAttribute("d", fold.opening);
      paper.setAttribute("d", fold.sheet);
      if (!entering && !holding && !recovering && !drag) proximity.setAttribute("d", fold.sheet);
      grain.setAttribute("d", fold.sheet);
      crease.setAttribute("d", fold.crease);
      contact.setAttribute("d", fold.opening);
      contact.setAttribute("opacity", String(.52 + fold.lift * .48));
      cast.setAttribute("d", fold.shadow);
      const cornerShade = Math.min(1, fold.lift * 6) * Math.max(0, 1 - fold.lift * 2);
      cast.style.filter = `blur(${2.4 + fold.lift * 10 + cornerShade * 7}px)`;
      cast.style.opacity = String(.36 + fold.lift * .56 + cornerShade * .28);
      const contactWidth = 4 + fold.lift * 19;
      aimGradient(gradient, fold.origin, fold.tip);
      aimGradient(castInk, fold.origin, fold.tip);
      aimGradient(contactInk, {
        x: fold.origin.x - contactWidth * fold.normal.x,
        y: fold.origin.y - contactWidth * fold.normal.y,
      }, fold.origin);
      pickup.setAttribute("cx", String(fold.tip.x));
      pickup.setAttribute("cy", String(fold.tip.y));
      const canRegrab = recovering && lifted > 26 && fine.matches && !reduced.matches;
      pickup.toggleAttribute("data-active", canRegrab);
      paper.toggleAttribute("data-active", canRegrab ||
        (!drag && !holding && !recovering && fine.matches && !reduced.matches));
    };

    const moveTo = (target: PeelPoint, momentum: PeelPoint, rate: number, finish?: () => void) => {
      cancelAnimationFrame(frame);
      if (!rate || reduced.matches) {
        paint(target);
        finish?.();
        return;
      }
      const from = position;
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = Math.max(0, (now - start) / 1000);
        const x = spring(from.x, target.x, momentum.x, elapsed, rate, .88);
        const y = spring(from.y, target.y, momentum.y, elapsed, rate, .88);
        const settling = Math.hypot(x.position - target.x, y.position - target.y) < .55 &&
          Math.hypot(x.velocity, y.velocity) < 12;
        if (!settling && elapsed < 1) {
          paint({ x: x.position, y: y.position }, { x: x.velocity, y: y.velocity });
          frame = requestAnimationFrame(tick);
          return;
        }
        paint(target);
        finish?.();
      };
      frame = requestAnimationFrame(tick);
    };

    const close = (animated: boolean, momentum: PeelPoint = still) => {
      clearTimeout(timer);
      entering = false;
      holding = false;
      recovering = animated && !layer.hidden;
      const canRegrab = recovering && fine.matches && !reduced.matches &&
        Math.hypot(position.x - rest.x, position.y - rest.y) > 26;
      pickup.toggleAttribute("data-active", canRegrab);
      paper.toggleAttribute("data-active", canRegrab);
      handle.setAttribute("aria-pressed", "false");
      const pointer = drag;
      drag = undefined;
      delete handle.dataset.pulling;
      syncProximity();
      if (pointer?.target.hasPointerCapture(pointer.id)) pointer.target.releasePointerCapture(pointer.id);
      moveTo(rest, momentum, animated ? 10.7 : 0, () => {
        recovering = false;
        pickup.removeAttribute("data-active");
        paper.toggleAttribute("data-active", fine.matches && !reduced.matches);
        layer.hidden = true;
        cut.removeAttribute("visibility");
        layer.replaceChildren();
        showRestingSketch();
        proximity.setAttribute("d", paper.getAttribute("d") ?? "");
        syncProximity();
      });
    };

    const reveal = () => {
      if (layer.hidden || inspection) syncSketch(layer, sources, hero);
      cut.setAttribute("visibility", "hidden");
      layer.hidden = false;
    };

    const showRestingSketch = () => {
      if (scrollY === 0 && !handle.hidden && layer.hidden) reveal();
    };

    const showCorner = () => {
      const hidden = inspection || portraitBottom - scrollY < 120;
      handle.hidden = hidden;
      drawing.style.visibility = hidden ? "hidden" : "";
    };

    const measure = () => {
      const image = portrait.getBoundingClientRect();
      portraitBottom = image.bottom + scrollY;
      const width = document.documentElement.clientWidth;
      rest = restingCorner(width);
      const topReach = width * .8;
      const workTop = document.getElementById("work")?.getBoundingClientRect().top ?? innerHeight;
      // Budget for a diagonal across the portrait, while ending before Featured Projects.
      const portraitEdge = image.left + image.width * .9;
      const depthAtPortrait = image.bottom + 20;
      const diagonalDepth = depthAtPortrait / Math.max(.35, 1 - portraitEdge / topReach);
      bounds = {
        x: Math.max(40, topReach),
        y: Math.max(42, Math.min(innerHeight - 8, workTop - 2, diagonalDepth)),
      };
      showCorner();
    };

    const reset = () => {
      measure();
      if (inspection) {
        reveal();
        layer.style.clipPath = "none";
      } else close(false);
    };

    const observer = new ResizeObserver(() => entering ? measure() : reset());
    sources.filter(node => node.dataset.peelSource !== "rail").forEach(node => observer.observe(node));
    observer.observe(hero);
    const listeners = new AbortController();
    const options = { signal: listeners.signal };

    const grab = (event: PointerEvent, target: Element) => {
      if (drag || !fine.matches || reduced.matches || event.pointerType === "touch" || event.button !== 0 || !event.isPrimary) return;
      event.preventDefault();
      playInterfaceClick();
      clearTimeout(timer);
      entering = false;
      holding = false;
      recovering = false;
      handle.setAttribute("aria-pressed", "false");
      cancelAnimationFrame(frame);
      measure();
      reveal();
      drag = {
        id: event.pointerId, target,
        start: { x: event.clientX, y: event.clientY },
        origin: constrainPull(position, bounds, "inverse"),
      };
      lastMove = performance.now();
      handle.dataset.pulling = "";
      syncProximity();
      target.setPointerCapture(event.pointerId);
      pickup.removeAttribute("data-active");
      paper.removeAttribute("data-active");
    };

    const pull = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return;
      const now = performance.now();
      const seconds = Math.max(.008, (now - lastMove) / 1000);
      const point = constrainPull({
        x: drag.origin.x + event.clientX - drag.start.x,
        y: drag.origin.y + event.clientY - drag.start.y,
      }, bounds, "pull");
      const speed = {
        x: Math.max(-1600, Math.min(1600, (point.x - position.x) / seconds)) * .66 + velocity.x * .34,
        y: Math.max(-1600, Math.min(1600, (point.y - position.y) / seconds)) * .66 + velocity.y * .34,
      };
      lastMove = now;
      paint(point, speed);
    };

    const release = (event: PointerEvent) => {
      if (drag?.id === event.pointerId) close(true, event.type === "pointerup" && performance.now() - lastMove < 65 ? velocity : still);
    };

    handle.addEventListener("pointerdown", event => grab(event, handle), options);
    pickup.addEventListener("pointerdown", event => grab(event, pickup), options);
    paper.addEventListener("pointerdown", event => grab(event, paper), options);
    component.addEventListener("pointermove", pull, options);
    component.addEventListener("pointerup", release, options);
    component.addEventListener("pointercancel", release, options);
    component.addEventListener("lostpointercapture", release, options);
    handle.addEventListener("pointerenter", event => {
      if (!entering && !drag && !holding && !recovering && fine.matches && !reduced.matches && event.pointerType !== "touch") {
        moveTo({ x: rest.x + 6, y: rest.y + 7 }, still, 30);
      }
    }, options);
    handle.addEventListener("pointerleave", () => {
      if (!entering && !drag && !holding && !recovering) moveTo(rest, velocity, 28);
    }, options);
    handle.addEventListener("click", event => {
      if (event.detail !== 0 && fine.matches && !reduced.matches && (event as PointerEvent).pointerType !== "touch") return;
      playInterfaceClick();
      if (holding) { close(true); return; }
      clearTimeout(timer);
      entering = false;
      measure();
      reveal();
      holding = true;
      recovering = false;
      syncProximity();
      handle.setAttribute("aria-pressed", "true");
      moveTo(keyboardPull(bounds), still, 23);
      timer = window.setTimeout(() => close(true), 2400);
    }, options);

    window.addEventListener("keydown", event => {
      if (event.key === "Escape" && (entering || drag || holding || recovering) && !inspection) {
        playInterfaceClick();
        close(true);
      }
    }, options);
    window.addEventListener("resize", reset, options);
    window.addEventListener("blur", reset, options);
    window.addEventListener("scroll", () => {
      if (inspection) return;
      if (entering || drag || holding || recovering || (scrollY !== 0 && !layer.hidden)) close(false);
      showCorner();
      showRestingSketch();
      syncProximity();
    }, { ...options, passive: true });
    reduced.addEventListener("change", reset, options);
    reset();
    // Strict Mode discards the first setup synchronously. Only the live setup claims the entrance.
    queueMicrotask(() => {
      if (listeners.signal.aborted || homepageMounted) return;
      homepageMounted = true;
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (!navigation || new URL(navigation.name).pathname !== location.pathname ||
          navigation.type === "back_forward" || inspection || reduced.matches || scrollY !== 0 || handle.hidden) return;

      entering = true;
      syncProximity();
      paint({ x: rest.x / 12, y: rest.y / 12 });
      timer = window.setTimeout(() => {
        reveal();
        moveTo(rest, still, 8.4, () => close(false));
      }, 175);
    });

    return () => {
      listeners.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      if (drag?.target.hasPointerCapture(drag.id)) drag.target.releasePointerCapture(drag.id);
    };
  }, []);

  return (
    <div ref={root}>
      <div className={styles.sketch} data-sketch inert aria-hidden="true" hidden />
      <svg data-fold className={styles.fold} aria-hidden="true">
        <defs>
          <linearGradient id="peel-paper" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d9d9d9" />
            <stop offset=".075" stopColor="#f4f4f4" />
            <stop offset=".29" stopColor="#fdfdfd" />
            <stop offset=".65" stopColor="#f6f6f6" />
            <stop offset="1" stopColor="#e7e7e7" />
          </linearGradient>
          <linearGradient id="peel-contact" gradientUnits="userSpaceOnUse">
            <stop stopColor="#292929" stopOpacity="0" />
            <stop offset=".55" stopColor="#292929" stopOpacity=".08" />
            <stop offset="1" stopColor="#292929" stopOpacity=".46" />
          </linearGradient>
          <linearGradient id="peel-cast" gradientUnits="userSpaceOnUse">
            <stop stopColor="#242424" stopOpacity=".08" />
            <stop offset=".43" stopColor="#242424" stopOpacity=".31" />
            <stop offset="1" stopColor="#242424" stopOpacity=".21" />
          </linearGradient>
          <pattern id="peel-fibre" width="17" height="13" patternUnits="userSpaceOnUse">
            <path d="M1 2l1 .25m8 1l.8 -.2m-5 5l.9 .15m8 1l1 .15m-5 2l.6 -.12" fill="none" stroke="#777" strokeWidth=".35" opacity=".17" />
          </pattern>
        </defs>
        <path data-cut fill="#f5f5f5" />
        <path data-cast fill="url(#peel-cast)" />
        <path data-contact fill="url(#peel-contact)" />
        <path data-paper data-sound-managed fill="url(#peel-paper)" />
        <path data-tooltip-proximity data-tooltip="hold & drag to peel" fill="transparent"
          stroke="transparent" strokeWidth={48} strokeLinejoin="round" pointerEvents="none" />
        <path data-grain fill="url(#peel-fibre)" />
        <path data-crease fill="none" stroke="#757575" strokeWidth=".6" strokeOpacity=".25" />
        <circle data-sound-managed className={styles.pickup} r="26" fill="transparent" />
      </svg>
      <button data-peel-handle className={styles.handle} type="button" data-sound-managed aria-label="Behind the design" aria-pressed="false" hidden />
    </div>
  );
}
