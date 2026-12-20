"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import editorial from "../_components/editorial.module.css";
import styles from "./homepro.module.css";

const videoSource = "/media/homepro/assistant.webm";
const poster = "/media/homepro/assistant-poster.webp";

export default function AssistantExhibit() {
  const surface = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const box = surface.current;
    const element = videoRef.current;
    const button = toggle.current;
    if (!box || !element || !button || !window.IntersectionObserver || !element.canPlayType('video/webm; codecs="vp9"')) return;

    const video = element;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    let visible = false;
    let userPaused = false;
    let failed = false;
    let verifiedAlpha = false;

    function fallback() {
      failed = true;
      video.pause();
      setShowVideo(false);
      setAvailable(false);
    }

    function sync() {
      if (failed || reduced.matches) {
        video.pause();
        return;
      }
      if ((near || visible) && !video.hasAttribute("src")) {
        video.preload = "auto";
        video.src = videoSource;
        setAvailable(true);
      }
      if (visible && !document.hidden && !userPaused && video.paused) {
        // If autoplay is blocked, the control can still initiate playback.
        void video.play().catch(() => {});
      } else if (!visible || document.hidden || userPaused) {
        video.pause();
      }
    }

    function onPlaying() {
      if (!verifiedAlpha) {
        // VP9 decoding alone does not guarantee support for the clip's alpha channel.
        const sample = document.createElement("canvas");
        sample.width = sample.height = 1;
        const context = sample.getContext("2d");
        context?.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1);
        if (context?.getImageData(0, 0, 1, 1).data[3] !== 0) {
          fallback();
          return;
        }
        verifiedAlpha = true;
        setShowVideo(true);
      }
      setPlaying(true);
    }

    const proximity = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      sync();
    }, { rootMargin: "240px 0px" });
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      sync();
    });
    const onToggle = () => {
      userPaused = !video.paused;
      sync();
    };
    const onPause = () => setPlaying(false);

    video.muted = true;
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    video.addEventListener("error", fallback);
    button.addEventListener("click", onToggle);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    proximity.observe(box);
    viewport.observe(box);

    return () => {
      proximity.disconnect();
      viewport.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      button.removeEventListener("click", onToggle);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("error", fallback);
      video.pause();
    };
  }, []);

  return (
    <figure className={`${editorial.exhibit} ${styles.assistantExhibit}`}>
      <div ref={surface} className={`${editorial.mediaSurface} ${styles.assistantSurface}`}>
        <div className={styles.assistantMedia} data-video={showVideo || undefined} aria-hidden="true">
          <Image src={poster} alt="" width={540} height={540} sizes="(max-width: 480px) 90vw, 400px" />
          <video ref={videoRef} width={540} height={540} preload="none" muted loop playsInline />
        </div>
        <button ref={toggle} className={styles.assistantToggle} type="button" hidden={!available}
          aria-label={playing ? "Pause assistant animation" : "Play assistant animation"}>
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
        </button>
      </div>
      <figcaption>HomePro AI assistant · Greeting and loading animation</figcaption>
    </figure>
  );
}
