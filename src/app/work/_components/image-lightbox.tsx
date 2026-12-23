"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { playInterfaceClick } from "../../interface-sound";
import styles from "./image-lightbox.module.css";

type Artwork = {
  title: string;
  preview: string;
  original: string;
  originalWidth: number;
  originalHeight: number;
  width: number;
  height: number;
  alt: string;
};

export default function ImageLightbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const releaseScroll = useRef<((restore: boolean) => void) | null>(null);
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [fullSize, setFullSize] = useState<Artwork | null>(null);
  const [zoomed, setZoomed] = useState<Artwork | null>(null);
  const lenis = useLenis();
  const pathname = usePathname();

  useLayoutEffect(() => {
    // The new case can receive input before its hero transition finishes.
    function open(event: MouseEvent) {
      if (!(event.target instanceof Element) || dialog.current?.open) return;
      const button = event.target.closest<HTMLButtonElement>("button[data-lightbox-src]");
      const image = button?.querySelector("img");
      if (!button || !image || !button.dataset.lightboxSrc || !button.dataset.lightboxTitle) return;
      trigger.current = button;
      setArtwork({
        title: button.dataset.lightboxTitle,
        preview: image.currentSrc || image.src,
        original: button.dataset.lightboxSrc,
        originalWidth: Number(button.dataset.lightboxWidth || image.getAttribute("width")),
        originalHeight: Number(button.dataset.lightboxHeight || image.getAttribute("height")),
        width: Number(image.getAttribute("width")),
        height: Number(image.getAttribute("height")),
        alt: image.alt,
      });
    }

    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  useLayoutEffect(() => {
    const viewer = dialog.current;
    return () => {
      if (viewer?.open) viewer.close();
      releaseScroll.current?.(false);
      releaseScroll.current = null;
      trigger.current = null;
    };
  }, [pathname]);

  useLayoutEffect(() => {
    const viewer = dialog.current;
    if (!artwork || !viewer || viewer.open || !trigger.current) return;
    const position = window.scrollY;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    if (lenis) lenis.stop();
    else root.style.overflow = "hidden";
    releaseScroll.current = restore => {
      if (lenis) lenis.start();
      else root.style.overflow = previousOverflow;
      if (restore) window.scrollTo({ top: position, behavior: "instant" });
    };

    viewer.showModal();
    if (canvas.current) canvas.current.scrollTop = 0;
    closeButton.current?.focus({ preventScroll: true });
  }, [artwork, lenis]);

  useEffect(() => {
    if (!artwork) return;
    const preview = new URL(artwork.preview, location.href);
    const original = new URL(artwork.original, location.href);
    const optimizedSource = preview.searchParams.get("url");
    if (preview.href === original.href || (optimizedSource && new URL(optimizedSource, location.href).href === original.href &&
      Number(preview.searchParams.get("w")) >= artwork.originalWidth)) return;
    const image = new window.Image();
    image.fetchPriority = "low";
    image.src = original.href;
    let active = true;
    void image.decode().then(() => {
      if (active && dialog.current?.open) setFullSize(artwork);
    }, () => { /* Keep the already-visible preview if the original cannot load. */ });
    return () => { active = false; };
  }, [artwork]);

  function onClose() {
    if (dialog.current?.open) return;
    releaseScroll.current?.(true);
    releaseScroll.current = null;
    trigger.current?.focus({ preventScroll: true });
    trigger.current = null;
  }

  const originalReady = !!artwork && fullSize === artwork;
  const canZoom = originalReady && artwork.originalHeight !== artwork.height;

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="case-image-title" onClose={onClose}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const edge = event.shiftKey ? closeButton.current : canvas.current;
        if (event.target !== edge) return;
        event.preventDefault();
        (event.shiftKey ? canvas.current : closeButton.current)?.focus();
      }}>
      <header className={styles.header}>
        <h2 id="case-image-title">{artwork?.title}</h2>
        <div className={styles.controls}>
          <button type="button" ref={closeButton} onClick={() => dialog.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
          {canZoom && (
            <button type="button" aria-pressed={zoomed === artwork} onClick={() => setZoomed(zoomed === artwork ? null : artwork)}>
              Actual size
            </button>
          )}
        </div>
      </header>
      <div ref={canvas} className={styles.canvas} role="region" aria-label="Enlarged image" tabIndex={0} data-lenis-prevent
        onClick={event => {
          if (event.target !== event.currentTarget) return;
          playInterfaceClick();
          dialog.current?.close();
        }}>
        {artwork && (
          <Image className={styles.image} src={originalReady ? artwork.original : artwork.preview}
            alt={artwork.alt} width={originalReady ? artwork.originalWidth : artwork.width}
            height={originalReady ? artwork.originalHeight : artwork.height} unoptimized
            data-actual-size={zoomed === artwork || undefined}
            style={{ "--lightbox-image-width": `${originalReady ? artwork.originalWidth : artwork.width}px` } as CSSProperties} />
        )}
      </div>
    </dialog>
  );
}
