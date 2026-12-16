"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import styles from "./viewport-edge-blur.module.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export default function ViewportEdgeBlur() {
  const lenis = useLenis();
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const topEdge = top.current;
    const bottomEdge = bottom.current;
    if (!topEdge || !bottomEdge ||
        !CSS.supports("mask-image", "linear-gradient(black, transparent)") ||
        !(CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)"))) return;

    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let limit = 0;
    let fadeDistance = 1;
    let lastTop = "";
    let lastBottom = "";
    const update = () => {
      const scroll = window.scrollY;
      const nextTop = (preference.matches || !limit ? 0 : clamp(scroll / fadeDistance)).toFixed(3);
      const nextBottom = (preference.matches ? 0 : clamp((limit - scroll) / fadeDistance)).toFixed(3);
      if (lastTop !== nextTop) topEdge.style.setProperty("--edge-strength", lastTop = nextTop);
      if (lastBottom !== nextBottom) bottomEdge.style.setProperty("--edge-strength", lastBottom = nextBottom);
    };
    const measure = () => {
      limit = Math.max(0, root.scrollHeight - root.clientHeight);
      fadeDistance = Math.max(1, topEdge.offsetHeight);
      update();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(topEdge);
    const unsubscribe = lenis?.on("scroll", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    preference.addEventListener("change", measure);
    measure();

    return () => {
      observer.disconnect();
      unsubscribe?.();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      preference.removeEventListener("change", measure);
    };
  }, [lenis]);

  return (
    <>
      <div ref={top} className={`${styles.edge} ${styles.top}`} aria-hidden="true">
        <span /><span /><span />
      </div>
      <div ref={bottom} className={`${styles.edge} ${styles.bottom}`} aria-hidden="true">
        <span /><span /><span />
      </div>
    </>
  );
}
