"use client";

import { useEffect, useRef, useState } from "react";
import { preloadRadioSwitch } from "./interface-sound";
import { magneticEvents } from "./magnetic-control";
import { connectRadio } from "./radio-playback";
import styles from "./radio.module.css";
import shell from "./shell.module.css";

export default function Radio() {
  const [state, setState] = useState({ requested: false, audible: false, error: false });
  const media = useRef<HTMLAudioElement>(null);
  const player = useRef<ReturnType<typeof connectRadio> | null>(null);

  useEffect(() => {
    preloadRadioSwitch();
    if (!media.current) return;
    const controller = connectRadio(media.current, setState);
    player.current = controller;
    return () => {
      player.current = null;
      controller.dispose();
    };
  }, []);
  const visual = `${shell.navVisual} ${styles.visual}`;

  return (
    <div role="group" aria-label="Radio controls" data-radio
      data-tooltip={state.requested || state.audible ? undefined : "hear me play"} className={styles.radio}>
      <audio ref={media} preload="none" hidden />
      <span className={styles.status} role="status">{state.error ? "Radio playback failed. Try Play again." : ""}</span>
      <button type="button" aria-label="Previous radio track" data-interface-click onClick={() => player.current?.skip(-1)} {...magneticEvents}>
        <span className={visual} aria-hidden="true"><span className={`${styles.triangle} ${styles.previous}`} /></span>
      </button>
      <button type="button" data-interface-click data-radio-switch
        aria-label={state.requested ? "Pause radio" : "Play radio"}
        onClick={() => player.current?.toggle()}
        {...magneticEvents}>
        <span className={visual} aria-hidden="true">
          Radio <span className={state.requested ? styles.pause : styles.triangle} />
        </span>
        {state.audible && <span className={styles.indicator} aria-hidden="true" />}
      </button>
      <button type="button" aria-label="Next radio track" data-interface-click onClick={() => player.current?.skip(1)} {...magneticEvents}>
        <span className={visual} aria-hidden="true"><span className={styles.triangle} /></span>
      </button>
    </div>
  );
}
