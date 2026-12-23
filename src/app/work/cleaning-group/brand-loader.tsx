"use client";

import { useEffect, useRef, useState } from "react";
import editorial from "../_components/editorial.module.css";
import styles from "./cleaning-group.module.css";

const source = "/media/cleaning-group/loader.webm";
const poster = "/media/cleaning-group/loader-poster.webp";

export default function BrandLoader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const syncPlayback = useRef<() => void>(undefined);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !window.IntersectionObserver || !video.canPlayType('video/webm; codecs="vp9"')) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let failed = false;

    function sync() {
      if (!video) return;
      if (failed || reducedMotion.matches || document.hidden || !visible) {
        video.pause();
        if (reducedMotion.matches && video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
          setAvailable(false);
        }
        return;
      }
      if (!video.hasAttribute("src")) {
        video.src = source;
        setAvailable(true);
      }
      if (userPaused.current) video.pause();
      else void video.play().catch(() => {});
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const onError = () => {
      if (!video.hasAttribute("src")) return;
      failed = true;
      video.removeAttribute("src");
      video.load();
      setAvailable(false);
    };
    const checkTransparency = () => {
      const sample = document.createElement("canvas");
      sample.width = 20;
      sample.height = 14;
      const context = sample.getContext("2d");
      if (!context) return;
      context.drawImage(video, 0, 0, sample.width, sample.height);
      const pixels = context.getImageData(0, 0, sample.width, sample.height).data;
      // Some browsers decode VP9 but discard its alpha channel.
      if (!pixels.some((value, index) => index % 4 === 3 && value < 255)) onError();
    };
    syncPlayback.current = sync;
    observer.observe(video);
    video.addEventListener("error", onError);
    video.addEventListener("loadeddata", checkTransparency);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      video.removeEventListener("error", onError);
      video.removeEventListener("loadeddata", checkTransparency);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      syncPlayback.current = undefined;
      video.pause();
    };
  }, []);

  return (
    <figure className={`${editorial.exhibit} ${styles.loader}`}>
      <div className={`${editorial.mediaSurface} ${styles.loaderMedia}`}>
        <video ref={videoRef} width={800} height={576} preload="none" poster={poster} muted loop playsInline
          aria-hidden="true" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        {available && <button type="button" aria-label={playing ? "Pause brand animation" : "Play brand animation"}
          onClick={() => {
            userPaused.current = !videoRef.current?.paused;
            syncPlayback.current?.();
          }}>
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
        </button>}
      </div>
      <figcaption><strong>Brand loading animation</strong> · Adapted across the website identities</figcaption>
    </figure>
  );
}
