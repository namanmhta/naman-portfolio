"use client";

import { useEffect, useRef, useState } from "react";
import ToolIcons, { projectTools } from "./home-tools";
import styles from "./home.module.css";

const roles = [
  {
    id: "designer", title: "Product Designer", dates: "Apr 2026 — Present", highlight: "",
    description: "Designing AI-powered products, mobile apps and design systems with developers and stakeholders.",
  },
  {
    id: "intern", title: "UI/UX Design Intern", dates: "Feb — Mar 2026", highlight: "Converted to full-time",
    description: "Contributed to interface exploration, prototyping and developer handoffs before moving into a full-time design role.",
  },
] as const;
type Role = (typeof roles)[number]["id"];
const experienceTools = [...projectTools, "Canva"] as const;

export function ExperienceRows() {
  const [selected, setSelected] = useState<Role | null>("designer");
  const [hovered, setHovered] = useState<Role | null>(null);
  const active = hovered ?? selected;
  return (
    <div onPointerLeave={() => setHovered(null)}>
      {roles.map(role => {
        const expanded = active === role.id;
        return (
          <div key={role.id} className={styles.experience}
            onPointerEnter={event => {
              if (event.pointerType === "mouse" && !event.currentTarget.parentElement?.querySelector(":focus-visible")) {
                setHovered(role.id);
              }
            }}>
            <button type="button" className={styles.experienceToggle}
              aria-expanded={expanded} aria-controls={`role-${role.id}`}
              onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setHovered(null); }}
              onClick={() => {
                setHovered(null);
                setSelected(current => current === role.id ? null : role.id);
              }}>
              <span className={styles.experienceName}><strong>Designoweb</strong> <span>{role.title}</span></span>
              <span className={styles.leader} aria-hidden="true" />
              {role.highlight && <span className={styles.achievement}>{role.highlight}</span>}
              <span className={styles.date}>{role.dates}</span>
            </button>
            <div className={styles.experiencePanel} data-expanded={expanded} id={`role-${role.id}`} inert={!expanded}
              onFocusCapture={() => { setSelected(role.id); setHovered(null); }}>
              <div>
                <p>{role.description}</p>
                <div className={styles.experienceMeta}>
                  <a className={styles.inlineLink} href="https://designoweb.com/" target="_blank" rel="noopener noreferrer">Website <span aria-hidden="true">↗</span></a>
                  <ToolIcons tools={experienceTools} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const interests = [
  ["Product Strategy", "Cognitive Psychology", "Human–Computer Interaction", "Behavioural Design", "UX Psychology", "Decision Science", "Systems Thinking", "Mental Models", "Jobs to Be Done", "Cognitive Load", "Information Architecture", "Interaction Design", "Human-centred AI", "Product Discovery", "Service Design", "Accessibility"],
  ["Design Systems", "Data Visualisation", "UX Research", "Design Engineering", "Rapid Prototyping", "Typography", "Colour Theory", "Motion Design", "Creative Coding", "Computer Science", "Software Architecture", "AI-native Experiences", "Visual Hierarchy", "Design Tokens", "Responsive Design", "Usability Engineering"],
] as const;

export function Interests() {
  const region = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    let visible = false;
    const sync = () => setRunning(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={region} className={styles.interests} data-running={running && !paused}>
      {interests.map((terms, row) => (
        <div className={styles.marquee} key={row}>
          <div className={styles.marqueeTrack}>
            {[false, true].map(duplicate => (
              <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {terms.map(term => <li key={term}>{term}</li>)}
              </ul>
            ))}
          </div>
        </div>
      ))}
      <button type="button" className={styles.pauseInterests} onClick={() => setPaused(value => !value)}>
        {paused ? "Resume interests" : "Pause interests"}
      </button>
    </div>
  );
}
