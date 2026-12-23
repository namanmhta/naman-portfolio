"use client";

import { loadInterfaceSound, playInterfaceClick, setInterfaceSound } from "./interface-sound";

import { resumeHref } from "./contact-details";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { magneticEvents } from "./magnetic-control";
import { NavExtension, SocialLinks, SoundSwitch } from "./nav-extensions";
import styles from "./shell.module.css";

const availabilityMessage = "Open to new projects — let's build something together.";
const preferenceKey = "portfolio-single-key-shortcuts";
// Next reuses a fresh prefetch. Check often enough to keep the window after
// its five-minute stale time short without starting a request on every check.
const routePrefetchCheckMs = 5_000;
type Extension = "s" | "m";
const destinations = [
  { key: "h", label: "Home", hash: "", target: "main-content" },
  { key: "w", label: "Work", hash: "#work", target: "work" },
  { key: "c", label: "Contact", hash: "#contact", target: "contact" },
] as const;

export default function SiteNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const nav = useRef<HTMLElement>(null);
  const guide = useRef<HTMLDialogElement>(null);
  const singlesEnabled = useRef(true);
  const banner = useRef<HTMLAnchorElement>(null);
  const [activeHash, setActiveHash] = useState("");
  const [extension, setExtension] = useState<{ key: Extension; pinned: boolean } | null>(null);
  const [shortcutsEnabled, setShortcutsEnabled] = useState(true);
  const isHome = pathname === "/";
  const currentHash = isHome
    ? (activeHash === "#main-content" ? "" : activeHash)
    : pathname.startsWith("/work/") ? "#work" : undefined;

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("#home-hero, [data-nav-scroll-boundary]");
    const bar = nav.current;
    const header = bar?.parentElement;
    if (!hero || !bar || !header) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(update);
    }
    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        bar.style.removeProperty("transform");
        return;
      }

      const scroll = window.scrollY;
      const heroEnd = hero.getBoundingClientRect().bottom + scroll;
      const progress = heroEnd > 0 ? Math.max(0, Math.min(1, scroll / heroEnd)) : 0;
      const headerRect = header.getBoundingClientRect();
      const left = headerRect.left + bar.offsetLeft;
      const centre = (document.documentElement.clientWidth - bar.offsetWidth) / 2;
      const initialTop = (banner.current?.offsetHeight ?? 0) + bar.offsetTop;
      const floatingTop = 10;
      const top = initialTop + (floatingTop - initialTop) * progress;
      const stickyTop = headerRect.top + bar.offsetTop;

      bar.style.transform = `translate3d(${(centre - left) * progress}px, ${top - stickyTop}px, 0)`;
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(hero);
    observer.observe(header);
    observer.observe(bar);
    if (banner.current) observer.observe(banner.current);
    const unsubscribeLenis = lenis?.on("scroll", () => {
      // Lenis emits after applying scroll, so update before this frame paints.
      cancelAnimationFrame(frame);
      update();
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      unsubscribeLenis?.();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      bar.style.removeProperty("transform");
    };
  }, [pathname, lenis]);

  useEffect(() => {
    function syncHash() { setActiveHash(window.location.hash); }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  useEffect(() => {
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const href = isHome ? "/work/homepro" : "/";
    let idle: number | undefined;
    let timer: number | undefined;

    function refreshPrefetch() {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
      if (document.visibilityState !== "visible" ||
          connection?.saveData || /2g/.test(connection?.effectiveType ?? "")) return;

      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => router.prefetch(href));
      } else {
        timer = window.setTimeout(() => router.prefetch(href), 0);
      }
    }

    refreshPrefetch();
    const check = window.setInterval(refreshPrefetch, routePrefetchCheckMs);
    document.addEventListener("visibilitychange", refreshPrefetch);
    return () => {
      window.clearInterval(check);
      document.removeEventListener("visibilitychange", refreshPrefetch);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [isHome, router]);

  const [interfaceSounds, setInterfaceSounds] = useState(true);

  const navigateByShortcut = useEffectEvent((destination: typeof destinations[number]) => navigate(destination));
  const openByShortcut = useEffectEvent((key: Extension) => {
    nav.current?.querySelector<HTMLButtonElement>(`[data-shortcut="${key}"]`)?.focus();
    setExtension(current => key === "m" && current?.key === key ? null : { key, pinned: true });
  });
  const escapeExtension = useEffectEvent(() => {
    if (!extension) return false;
    nav.current?.querySelector<HTMLButtonElement>(`[data-shortcut="${extension.key}"]`)?.focus();
    setExtension(null);
    return true;
  });

  useEffect(() => {
    try { singlesEnabled.current = localStorage.getItem(preferenceKey) !== "off"; }
    catch { /* Storage can be unavailable. */ }
    const savedSound = loadInterfaceSound();
    queueMicrotask(() => setInterfaceSounds(savedSound));
    const savedPreference = singlesEnabled.current;
    queueMicrotask(() => setShortcutsEnabled(savedPreference));

    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.isComposing || event.metaKey || event.ctrlKey) return;
      if (event.target instanceof Element &&
          event.target.closest("form, input, textarea, select, [contenteditable], [role='textbox'], dialog[open]")) return;
      if (guide.current?.open) return;
      if (event.key === "Escape" && escapeExtension()) { event.preventDefault(); return; }
      if (event.key === "?" && !event.altKey) {
        event.preventDefault();
        playInterfaceClick();
        setExtension(null);
        guide.current?.showModal();
        return;
      }
      const legacy = event.altKey && event.shiftKey;
      if (!legacy && (event.altKey || !singlesEnabled.current)) return;
      const key = legacy ? event.code.match(/^Key([HWRCSM])$/)?.[1].toLowerCase() : event.key.toLowerCase();
      if (key === "r") {
        event.preventDefault();
        playInterfaceClick();
        setExtension(null);
        window.open(resumeHref, "_blank", "noopener,noreferrer");
        return;
      }
      if (key === "s" || key === "m") {
        event.preventDefault();
        playInterfaceClick();
        openByShortcut(key);
        return;
      }
      const destination = destinations.find(item => item.key === key);
      if (!destination) return;
      event.preventDefault();
      playInterfaceClick();
      navigateByShortcut(destination);
    }
    function closeOutside(event: PointerEvent) {
      const component = event.target instanceof Element ? event.target.closest("[data-nav-extension]") : null;
      if (!component || !nav.current?.contains(component)) setExtension(null);
    }

    const closeExtension = () => setExtension(null);
    window.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("popstate", closeExtension);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("popstate", closeExtension);
    };
  }, []);

  function navigate(destination: typeof destinations[number]) {
    setExtension(null);
    if (!isHome) {
      lenis?.reset();
      router.push(`/${destination.hash}`);
      return;
    }
    const target = document.getElementById(destination.target);
    if (!target) return;
    lenis?.reset();
    if (window.location.hash !== destination.hash) {
      window.history.pushState(null, "", window.location.pathname + window.location.search + destination.hash);
    }
    setActiveHash(destination.hash);
    target.focus({ preventScroll: true });
    if (lenis) lenis.scrollTo(destination.hash ? target : 0, { lerp: 0.16 });
    else if (destination.hash) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  function toggleShortcuts(enabled: boolean) {
    singlesEnabled.current = enabled;
    setShortcutsEnabled(enabled);
    try { localStorage.setItem(preferenceKey, enabled ? "on" : "off"); }
    catch { /* The preference still applies to the current page. */ }
  }

  return (
    <>
      {isHome && (
        <Link data-peel-source="banner" ref={banner} href="/#contact" className={styles.availability} prefetch={false}
          onNavigate={event => { event.preventDefault(); navigate(destinations[2]); }}>
          {availabilityMessage}
        </Link>
      )}
      <header data-peel-source="nav" className={styles.header}>
        <nav ref={nav} className={styles.nav} aria-label="Primary">
          {destinations.slice(0, 2).map(destination => (
            <Link key={destination.key} href={`/${destination.hash}`} prefetch={false}
              aria-current={currentHash === destination.hash
                ? (destination.hash ? "location" : "page") : undefined}
              aria-keyshortcuts={shortcutsEnabled ? destination.key.toUpperCase() : undefined}
              {...magneticEvents} data-shortcut={destination.key} onNavigate={event => { event.preventDefault(); navigate(destination); }}>
              <span className={styles.navVisual}>
                {destination.label}
                <kbd aria-hidden="true" className={styles.keycap}>{destination.key}</kbd>
              </span>
            </Link>
          ))}
          <a href={resumeHref} target="_blank" rel="noopener noreferrer" data-resume-link {...magneticEvents}
            aria-keyshortcuts={shortcutsEnabled ? "R" : undefined}>
            <span className={styles.navVisual}>Résumé <kbd aria-hidden="true" className={styles.keycap}>r</kbd></span>
          </a>
          <span className={styles.navSeparator} aria-hidden="true" />
          {(["s", "m"] as const).map(key => (
            <NavExtension key={key} label={key === "s" ? "Socials" : "Misc."} shortcut={key}
              shortcutsEnabled={shortcutsEnabled} open={extension?.key === key}
              onHover={() => setExtension(current => current?.key === key ? current : { key, pinned: false })}
              onExit={() => setExtension(current => current?.key === key ? null : current)}
              onBlur={() => setExtension(current => current?.key === key ? null : current)}
              onToggle={() => setExtension(current => current?.key === key && current.pinned ? null : { key, pinned: true })}>
              {key === "s" ? <SocialLinks onContact={() => navigate(destinations[2])} /> :
                <SoundSwitch enabled={interfaceSounds} onToggle={() => {
                  setInterfaceSounds(!interfaceSounds);
                  setInterfaceSound(!interfaceSounds);
                }} />}
            </NavExtension>
          ))}
        </nav>
      </header>
      <div className={styles.resumePreview} aria-hidden="true" />
      <dialog ref={guide} className={styles.guide} aria-labelledby="shortcut-title">
        <h2 id="shortcut-title">Keyboard shortcuts</h2>
        <dl>
          {destinations.map(destination => (
            <div key={destination.key}>
              <dt><kbd className={styles.keycap}>{destination.key}</kbd></dt><dd>{destination.label}</dd>
            </div>
          ))}
          <div><dt><kbd className={styles.keycap}>r</kbd></dt><dd>Open résumé</dd></div>
          <div><dt><kbd className={styles.keycap}>s</kbd></dt><dd>Socials</dd></div>
          <div><dt><kbd className={styles.keycap}>m</kbd></dt><dd>Miscellaneous settings</dd></div>
          <div><dt><kbd className={styles.keycap}>?</kbd></dt><dd>Open this guide</dd></div>
        </dl>
        <label><input type="checkbox" checked={shortcutsEnabled}
          onChange={event => toggleShortcuts(event.target.checked)} /> Enable single-letter shortcuts</label>
        <form method="dialog"><button type="submit">Close</button></form>
      </dialog>
    </>
  );
}
