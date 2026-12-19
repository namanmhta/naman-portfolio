"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { playInterfaceClick } from "./interface-sound";
import { rulerProximity } from "./ruler-proximity";
import styles from "./shell.module.css";

const lastTick = 18;
const ticks = Array.from({ length: lastTick + 1 }, (_, index) => index);

export default function ScrollRuler() {
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const [sections, setSections] = useState<string[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const limit = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    function update() {
      frame = 0;
      const tick = limit.current ? Math.round(lastTick * window.scrollY / limit.current) : 0;
      setActive(Math.min(lastTick, Math.max(0, tick)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      limit.current = Math.max(0, root.scrollHeight - root.clientHeight);
      const sections = Array.from(document.querySelectorAll("#main-content > section[aria-labelledby], #contact"))
        .map(section => ({
          top: section.getBoundingClientRect().top + window.scrollY,
          name: section.id === "home-hero" ? "Home" :
            document.getElementById(section.getAttribute("aria-labelledby") ?? "")?.textContent?.trim(),
        }));
      // Sample within the viewport at each stop, from its top at 0% to its bottom at 100%.
      setSections(limit.current > 0 ? ticks.map(tick => {
        const readingPosition = root.scrollHeight * tick / lastTick;
        return sections.findLast(section => section.top <= readingPosition)?.name ?? "Home";
      }) : []);
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(root);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  function jump(tick: number) {
    const top = Math.round(limit.current * tick / lastTick);
    if (lenis) lenis.scrollTo(top, { lerp: 0.16 });
    else window.scrollTo({ top, behavior: "instant" });
  }

  if (!sections.length) return null;
  return (
    <div data-peel-source="ruler" className={styles.ruler} role="group" aria-label="Scroll progress" {...rulerProximity}>
      {ticks.map(tick => (
        <button data-ruler-tick key={tick} type="button" ref={element => { buttons.current[tick] = element; }}
          data-tooltip={sections[tick]}
          aria-label={`Scroll to ${Math.round(100 * tick / lastTick)}% · ${sections[tick]}`}
          aria-current={active === tick ? "true" : undefined}
          tabIndex={active === tick ? 0 : -1} onClick={() => jump(tick)}
          onKeyDown={event => {
            let next = tick;
            if (event.key === "ArrowDown") next = Math.min(lastTick, tick + 1);
            else if (event.key === "ArrowUp") next = Math.max(0, tick - 1);
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = lastTick;
            else return;
            event.preventDefault();
            buttons.current[next]?.focus({ preventScroll: true });
            if (next !== tick) playInterfaceClick();
            jump(next);
          }} />
      ))}
    </div>
  );
}
