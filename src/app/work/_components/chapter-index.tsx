"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { rulerProximity } from "../../ruler-proximity";
import styles from "./editorial.module.css";

export default function ChapterIndex({ chapters }: {
  chapters: readonly { id: string; label: string }[];
}) {
  const [active, setActive] = useState(chapters[0]?.id);
  const menu = useRef<HTMLDetailsElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const sections = chapters.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = Math.max(144, Math.min(200, window.innerHeight * 0.25));
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? sections.at(-1) :
        sections.findLast(section => section.getBoundingClientRect().top <= readingLine);
      setActive(current?.id ?? sections[0]?.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters]);

  function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (!lenis || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    if (menu.current) menu.current.open = false;
    if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    section.focus({ preventScroll: true });
    lenis.scrollTo(section);
  }

  const links = (isRuler: boolean) => chapters.map(({ id, label }, index) => (
    <li key={id}>
      <a data-ruler-tick={isRuler || undefined} data-tooltip={isRuler ? label : undefined} aria-label={isRuler ? label : undefined} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={event => jump(event, id)}>
        <span aria-hidden="true" className={styles.chapterNumber}>{String(index + 1).padStart(2, "0")}</span>
        {!isRuler && <span className={styles.chapterLabel}>{label}</span>}
      </a>
    </li>
  ));

  return (
    <>
      <nav className={styles.chapterRuler} aria-label="Case study chapters" {...rulerProximity}>
        <ol role="list">{links(true)}</ol>
      </nav>
      <details ref={menu} className={styles.chapterMenu}>
        <summary>Chapters <span>{chapters.find(chapter => chapter.id === active)?.label}</span></summary>
        <nav aria-label="Case study chapters"><ol role="list">{links(false)}</ol></nav>
      </details>
    </>
  );
}
