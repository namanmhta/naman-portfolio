"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { behance, instagram, linkedIn, resumeHref } from "./contact-details";
import { attachSignalWave, type SignalPulse } from "./signal-wave";
import styles from "./signal-footer.module.css";

const draftKey = "signal-contact-draft";
const rollDuration = 400;
const rollPaths = Array.from({ length: 20 }, () => "");
const columns = 33;
const rows = 10;
for (let y = 0; y < rows; y++) {
  for (let x = 0; x < columns; x++) {
    const jitter = ((x * 23 ^ y * 17 ^ (x + y) * 13) % 17) / 17;
    const phase = x / (columns - 1) * .76 + y / (rows - 1) * .09 + jitter * .15;
    const group = Math.min(rollPaths.length - 1, Math.floor(phase * rollPaths.length));
    rollPaths[group] += `M${x / columns} ${y / rows}H${(x + 1) / columns}V${(y + 1) / rows}H${x / columns}Z`;
  }
}

function HelloRoll() {
  const clipId = useId();
  return (
    <>
      <svg className={styles.rollDefinition} width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {rollPaths.map((path, index) => (
              <path key={index} className={styles.rollTile} d={path}
                style={{ "--pixel-delay": `${index * rollDuration / rollPaths.length}ms` } as CSSProperties} />
            ))}
            <rect className={styles.rollTile} width="1" height="1"
              style={{ "--pixel-delay": `${rollDuration}ms` } as CSSProperties} />
          </clipPath>
        </defs>
      </svg>
      <span className={styles.helloRoll} aria-hidden="true" style={{ clipPath: `url(#${clipId})` }}>
        Say hello <span className={styles.helloArrow}>↗</span>
      </span>
    </>
  );
}

export default function SignalFooter({ className }: { className: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const wave = useRef<ReturnType<typeof attachSignalWave>>(undefined);
  const form = useRef<HTMLFormElement>(null);
  const emailField = useRef<HTMLInputElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    if (stage.current && canvas.current) wave.current = attachSignalWave(stage.current, canvas.current);
    try {
      const draft = JSON.parse(sessionStorage.getItem(draftKey) ?? "{}");
      if (emailField.current && typeof draft.email === "string") emailField.current.value = draft.email;
      if (messageField.current && typeof draft.message === "string") messageField.current.value = draft.message;
    } catch { /* The fields still retain their input while mounted. */ }
    return () => {
      wave.current?.dispose();
      pending.current?.abort();
      pending.current = null;
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const delay = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 270;
    const timer = window.setTimeout(() => emailField.current?.focus({ preventScroll: true }), delay);
    return () => window.clearTimeout(timer);
  }, [expanded]);

  function saveDraft() {
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({
        email: emailField.current?.value, message: messageField.current?.value,
      }));
    } catch { /* Storage may be unavailable. */ }
  }

  function pulse(kind: SignalPulse) {
    wave.current?.pulse(kind);
  }

  function close() {
    setExpanded(false);
    pulse("close");
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    if (message.length < 10) {
      setStatus("Enter a message of at least 10 characters.");
      messageField.current?.focus();
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    setSending(true);
    setStatus("Sending…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message, website: fields.get("website") }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (controller.signal.aborted) return;
      if (response.ok && result.message === "Signal received.") {
        setStatus(result.message);
        form.current?.reset();
        saveDraft();
        pulse("sent");
      } else {
        setStatus(response.ok ? "Your message couldn’t be sent. Please try again." : result.message);
      }
    } catch {
      if (!controller.signal.aborted) setStatus("Your message couldn’t be sent. Please try again.");
    } finally {
      if (!controller.signal.aborted) {
        pending.current = null;
        setSending(false);
      }
    }
  }

  return (
    <footer id="contact" className={`${className} ${styles.footer}`} aria-labelledby="contact-title" tabIndex={-1}>
      <div className={styles.metadata}>
        <h2 id="contact-title">Good things start <span>with a conversation.</span></h2>
        <span className={styles.availability}>OPEN TO OPPORTUNITIES</span>
      </div>
      <div ref={stage} className={styles.stage}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className={styles.enclosure} data-expanded={expanded}>
          <button ref={trigger} type="button" className={styles.hello} aria-controls="signal-contact-form"
            aria-expanded={expanded} inert={expanded}
            onClick={() => { setExpanded(true); pulse("open"); }}>
            Say hello <span className={styles.helloArrow} aria-hidden="true">↗</span>
            <HelloRoll />
          </button>
          <form ref={form} id="signal-contact-form" className={styles.form} aria-label="Contact form"
            inert={!expanded} aria-busy={sending} onSubmit={send} onInput={saveDraft}
            onKeyDown={event => {
              if (event.key === "Escape") {
                event.preventDefault();
                close();
              }
            }}>
            <button type="button" className={styles.close} aria-label="Close contact form" onClick={close}>×</button>
            <input ref={emailField} type="email" name="email" placeholder="Your email" aria-label="Your email"
              autoComplete="email" required maxLength={254} readOnly={sending} />
            <textarea ref={messageField} name="message" placeholder="Your message..." aria-label="Your message"
              required minLength={10} maxLength={3000} readOnly={sending} />
            <div className={styles.honeypot} aria-hidden="true">
              <input name="website" aria-label="Leave empty" autoComplete="off" tabIndex={-1} />
            </div>
            <button type="submit" className={styles.send} aria-disabled={sending}>Send message <span aria-hidden="true">→</span></button>
          </form>
          <p className={styles.feedback} role="status">{status}</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.bottomNavigation}>
          <nav aria-label="Contact links">
            <a href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={behance} target="_blank" rel="noopener noreferrer">Behance <span aria-hidden="true">↗</span></a>
            <a href={resumeHref} target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a>
            <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a>
          </nav>
          <a href="#main-content">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <div className={styles.credits}>
          <small>© 2026 Naman Mehta</small>
          <small>Designed &amp; engineered by me.</small>
        </div>
      </div>
    </footer>
  );
}
