"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);
const motionPreference = "(prefers-reduced-motion: reduce)";

function SyncNativeScroll() {
  const lenis = useLenis();
  const pathname = usePathname();

  // Cancel wheel inertia at route commit without moving the page.
  useLayoutEffect(() => {
    lenis?.reset();
  }, [lenis, pathname]);

  useEffect(() => {
    if (!lenis) return;

    const reset = () => lenis.reset();
    const reducedMotion = window.matchMedia(motionPreference);

    function onLinkClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (link?.origin === window.location.origin && !link.hasAttribute("download") &&
          (!link.target || link.target === "_self")) reset();
    }

    function onScrollKey(event: KeyboardEvent) {
      if (scrollKeys.has(event.key)) reset();
    }

    // Leave fragment focus, keyboard scrolling and scroll restoration to the browser.
    document.addEventListener("click", onLinkClick, true);
    window.addEventListener("keydown", onScrollKey, true);
    window.addEventListener("popstate", reset, true);
    window.addEventListener("hashchange", reset);
    window.addEventListener("pageshow", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      document.removeEventListener("click", onLinkClick, true);
      window.removeEventListener("keydown", onScrollKey, true);
      window.removeEventListener("popstate", reset, true);
      window.removeEventListener("hashchange", reset);
      window.removeEventListener("pageshow", reset);
      reducedMotion.removeEventListener("change", reset);
    };
  }, [lenis]);

  return null;
}

export default function SmoothScroll() {
  const root = useRef<LenisRef>(null);

  return (
    <ReactLenis
      root
      ref={root}
      options={{
        autoRaf: true,
        smoothWheel: true,
        lerp: 0.16,
        syncTouch: false,
        allowNestedScroll: true,
        anchors: false,
        respectReducedMotion: true,
        // Let the browser handle wheel input when reduced motion is active.
        virtualScroll: ({ event }) => event.type !== "wheel" || !root.current?.lenis?.prefersReducedMotion,
      }}
    >
      <SyncNativeScroll />
    </ReactLenis>
  );
}
