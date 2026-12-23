"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { playInterfaceClick } from "./interface-sound";
import { rulerProximity } from "./ruler-proximity";
import styles from "./shell.module.css";

const destinations = [
  { id: "home-hero", label: "Introduction" },
  { id: "work", label: "Featured Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function ScrollRuler() {
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const [sections, setSections] = useState<typeof destinations>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const targets = destinations.flatMap(destination => {
      const element = document.getElementById(destination.id);
      return element ? [{ ...destination, element }] : [];
    });
    const initial = requestAnimationFrame(() => setSections(targets));
    const root = document.documentElement;
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const readingLine = Math.max(144, Math.min(200, window.innerHeight * 0.25));
      const index = atEnd ? targets.length - 1 :
        targets.findLastIndex(({ element }) => element.getBoundingClientRect().top <= readingLine);
      setActive(Math.max(0, index));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    observer.observe(root);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(initial);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  function jump(index: number) {
    const { id } = sections[index];
    const section = document.getElementById(id);
    if (!section) return;
    if (lenis) lenis.scrollTo(id === "home-hero" ? 0 : section, { lerp: 0.16 });
    else if (id === "home-hero") window.scrollTo({ top: 0 });
    else section.scrollIntoView();
  }

  if (!sections.length) return null;
  const last = sections.length - 1;
  return (
    <nav data-peel-source="ruler" className={styles.ruler} aria-label="Scroll progress" {...rulerProximity}>
      {sections.map(({ id, label }, index) => (
        <button data-ruler-tick key={id} type="button" ref={element => { buttons.current[index] = element; }}
          data-tooltip={label} aria-label={label}
          aria-current={active === index ? "location" : undefined}
          tabIndex={active === index ? 0 : -1} onClick={() => jump(index)}
          onKeyDown={event => {
            let next = index;
            if (event.key === "ArrowDown") next = Math.min(last, index + 1);
            else if (event.key === "ArrowUp") next = Math.max(0, index - 1);
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = last;
            else return;
            event.preventDefault();
            buttons.current[next]?.focus({ preventScroll: true });
            if (next !== index) playInterfaceClick();
            jump(next);
          }} />
      ))}
    </nav>
  );
}
