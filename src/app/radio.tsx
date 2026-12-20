"use client";

import { useEffect, useState } from "react";
import { preloadRadioSwitch } from "./interface-sound";
import { magneticEvents } from "./magnetic-control";
import styles from "./radio.module.css";
import shell from "./shell.module.css";

export default function Radio() {
  const [playing, setPlaying] = useState(false);
  const preview = process.env.NODE_ENV === "development";
  useEffect(preloadRadioSwitch, []);
  const visual = `${shell.navVisual} ${styles.visual}`;

  return (
    <div role="group" aria-label="Radio controls. Music playback is unavailable." data-radio
      data-tooltip={playing ? undefined : "hear me play"} className={styles.radio}>
      <button type="button" aria-label="Previous radio track control" data-interface-click {...magneticEvents}>
        <span className={visual} aria-hidden="true"><span className={`${styles.triangle} ${styles.previous}`} /></span>
      </button>
      <button type="button" data-interface-click data-radio-switch
        aria-label={preview ? "Preview radio play and pause" : "Radio playback unavailable"}
        aria-pressed={preview ? playing : undefined}
        onClick={preview ? () => setPlaying(value => !value) : undefined}
        {...magneticEvents}>
        <span className={visual} aria-hidden="true">
          Radio <span className={playing ? styles.pause : styles.triangle} />
        </span>
        {playing && <span className={styles.indicator} aria-hidden="true" />}
      </button>
      <button type="button" aria-label="Next radio track control" data-interface-click {...magneticEvents}>
        <span className={visual} aria-hidden="true"><span className={styles.triangle} /></span>
      </button>
    </div>
  );
}
