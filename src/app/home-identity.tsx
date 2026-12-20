"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { decimalAge } from "./identity-age";
import { magneticEvents } from "./magnetic-control";
import { attachPortraitMotion, portraitHover } from "./portrait-motion";
import styles from "./home.module.css";

const name = "Naman Mehta";

export function InteractiveName() {
  const [age, setAge] = useState("");
  const [active, setActive] = useState(false);

  function enter(event: PointerEvent<HTMLHeadingElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia(portraitHover).matches) return;
    setAge(decimalAge(Date.now()));
    setActive(true);
    magneticEvents.onPointerEnter(event);
  }

  function leave(event: PointerEvent<HTMLHeadingElement>) {
    setActive(false);
    magneticEvents.onPointerLeave(event);
  }

  return (
    <h1 id="intro-title" className={styles.name} aria-label={name} data-age-active={active || undefined}
      onPointerEnter={enter} onPointerMove={event => {
        if (active) magneticEvents.onPointerMove(event);
      }} onPointerLeave={leave} onPointerCancel={leave}>
      <span className={styles.nameMotion} aria-hidden="true">
        <span className={styles.nameLetters}><Letters text={name} /></span>
        <span className={styles.ageLetters} data-identity-age><Letters text={age.padEnd(11)} /></span>
      </span>
    </h1>
  );
}

function Letters({ text }: { text: string }) {
  return [...text].map((letter, index) => (
    <span key={index} style={{ "--letter-delay": `${index * 8}ms` } as CSSProperties}>{letter}</span>
  ));
}

export function InteractivePortrait({ children }: { children: ReactNode }) {
  const bounds = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = visual.current?.querySelector("img");
    if (!bounds.current || !visual.current || !canvas.current || !image) return;
    return attachPortraitMotion(bounds.current, visual.current, canvas.current, image);
  }, []);

  return (
    <div ref={bounds} className={styles.portrait} data-home-portrait>
      <div ref={visual} className={styles.portraitVisual}>
        {children}
        <canvas ref={canvas} className={styles.portraitCanvas} aria-hidden="true" />
      </div>
    </div>
  );
}
