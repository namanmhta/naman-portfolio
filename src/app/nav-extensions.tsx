"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { behance, contactEmail, instagram, linkedIn } from "./contact-details";
import { magneticEvents } from "./magnetic-control";
import styles from "./nav-extensions.module.css";
import shell from "./shell.module.css";

const icons = {
  contact: "M3 3h12v9H9l-3 3v-3H3z M6 6h6m-6 3h4",
  email: "M3 4h12v10H3z M3 5l6 5 6-5",
  linkedin: "M3 3h12v12H3z M6.2 8v4.5m0-6.7v.2M9 12.5V8m0 2c0-2.4 3-2.4 3 0v2.5",
  instagram: "M6 3h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z M11.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M12.5 5.5h.05",
  behance: "M2.5 5h3.4a2 2 0 0 1 0 4H2.5m3.4 0a2.2 2.2 0 0 1 0 4.4H2.5V5M11 6h4m.5 6.1a2.7 2.7 0 1 1 .4-2.1h-5.2",
  arrowUpRight: "M5 13l8-8M6 5h7v7",
  copy: "M6 6h9v9H6z M12 6V3H3v9h3",
  check: "M4 9l3 3 7-7",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" width="14" height="14" fill="none"
      stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

export function NavExtension({ label, shortcut, shortcutsEnabled, open, onHover, onExit, onToggle, onBlur, children }: {
  label: string;
  shortcut: "s" | "m";
  shortcutsEnabled: boolean;
  open: boolean;
  onHover: () => void;
  onExit: () => void;
  onToggle: () => void;
  onBlur: () => void;
  children: ReactNode;
}) {
  const id = `nav-panel-${shortcut}`;
  return (
    <div className={styles.extension} data-nav-extension
      onPointerEnter={event => {
        if (event.pointerType !== "touch" && matchMedia("(any-hover: hover)").matches) onHover();
      }}
      onPointerLeave={event => { if (event.pointerType !== "touch") onExit(); }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) onBlur();
      }}>
      <button type="button" className={shell.navButton} data-shortcut={shortcut}
        aria-expanded={open} aria-controls={id}
        aria-keyshortcuts={shortcutsEnabled ? shortcut.toUpperCase() : undefined}
        {...magneticEvents} onClick={onToggle}>
        <span className={shell.navVisual}>
          {label} <kbd aria-hidden="true" className={shell.keycap}>{shortcut}</kbd>
        </span>
      </button>
      <div id={id} className={styles.panel} data-open={open || undefined} inert={!open}>
        <div className={styles.surface} data-lenis-prevent>{children}</div>
      </div>
    </div>
  );
}

export function SocialLinks({ onContact }: { onContact: () => void }) {
  const [copyStatus, setCopyStatus] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    timer.current = window.setTimeout(() => setCopyStatus(null), 1700);
  }

  const rowVisual = `${shell.navVisual} ${styles.rowVisual}`;

  return (
    <>
      <Link href="/#contact" prefetch={false} className={styles.row} {...magneticEvents}
        onNavigate={event => { event.preventDefault(); onContact(); }}>
        <span className={rowVisual}>
          <Icon name="contact" />Contact
          <span className={styles.trailingIcon}><Icon name="arrowUpRight" /></span>
        </span>
      </Link>
      <button type="button" className={styles.row} {...magneticEvents} onClick={() => void copyEmail()}>
        <span className={rowVisual}>
          <Icon name="email" />Email
          <span className={styles.copyFeedback} aria-hidden="true">
            {copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Copy unavailable" : ""}
            <Icon name={copyStatus === "copied" ? "check" : "copy"} />
          </span>
        </span>
      </button>
      <span className={styles.copyStatus} role="status">
        {copyStatus === "copied" ? "Email copied" : copyStatus === "failed" ? "Copy unavailable" : ""}
      </span>
      <a href={linkedIn} target="_blank" rel="noopener noreferrer" className={styles.row} {...magneticEvents}>
        <span className={rowVisual}>
          <Icon name="linkedin" />LinkedIn
          <span className={styles.trailingIcon}><Icon name="arrowUpRight" /></span>
        </span>
      </a>
      <a href={instagram} target="_blank" rel="noopener noreferrer" className={styles.row} {...magneticEvents}>
        <span className={rowVisual}>
          <Icon name="instagram" />Instagram
          <span className={styles.trailingIcon}><Icon name="arrowUpRight" /></span>
        </span>
      </a>
      <a href={behance} target="_blank" rel="noopener noreferrer" className={styles.row} {...magneticEvents}>
        <span className={rowVisual}>
          <Icon name="behance" />Behance
          <span className={styles.trailingIcon}><Icon name="arrowUpRight" /></span>
        </span>
      </a>
    </>
  );
}

export function SoundSwitch({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={enabled} className={styles.row} data-sound-managed
      {...magneticEvents} onClick={onToggle}>
      <span className={`${shell.navVisual} ${styles.rowVisual}`}>
        Sound effects <span className={styles.switchState} aria-hidden="true">{enabled ? "On" : "Off"}</span>
        <span className={styles.switchTrack} aria-hidden="true" />
      </span>
    </button>
  );
}
