"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent } from "react";
import editorial from "../_components/editorial.module.css";
import styles from "./brand-system.module.css";

const assetRoot = "/media/cleaning-group/brand";

const brands = [
  { key: "group", label: "Cleaning Group", logo: [830, 300], colours: ["#3A6EEF", "#CF142B", "#F2FDFF", "#111111"] },
  { key: "fleet", label: "Fleet Washing", logo: [846, 300], colours: ["#EB5E28", "#252422", "#FFFCF2", "#CCC5B9"] },
  { key: "truck", label: "Truck Washing", logo: [812, 300], colours: ["#4078A9", "#C2210C", "#F2FDFF", "#193043"] },
  { key: "pressure", label: "Pressure Washing", logo: [833, 300], colours: ["#F4C400", "#111111", "#FFFCF2", "#CCC5B9"] },
  { key: "crm", label: "CRM", logo: [139, 40], colours: ["#EB5E28", "#14266E", "#F7F5F2", "#1F1F21"] },
] as const;

const lightInk = new Set(["#3A6EEF", "#CF142B", "#111111", "#252422", "#4078A9", "#C2210C", "#193043", "#14266E", "#1F1F21"]);
const weights = ["Regular", "Semibold", "Bold"] as const;

export default function BrandSystem() {
  const id = useId();
  const [selected, setSelected] = useState<number>(0);
  const [feedback, setFeedback] = useState({ colour: "", message: "" });
  const [pressed, setPressed] = useState("");
  const brand = brands[selected];
  const crm = brand.key === "crm";

  function select(index: number) {
    setSelected(index);
    setFeedback({ colour: "", message: "" });
    setPressed("");
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % brands.length; break;
      case "ArrowLeft": next = (index + brands.length - 1) % brands.length; break;
      case "Home": next = 0; break;
      case "End": next = brands.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(next);
    document.getElementById(`${id}-${brands[next].key}-tab`)?.focus();
  }

  async function copyColour(colour: string) {
    try {
      await navigator.clipboard.writeText(colour);
      setFeedback({ colour, message: `Copied ${colour}` });
    } catch {
      setFeedback({ colour: "", message: `Could not copy ${colour}` });
    }
  }

  return (
    <div className={styles.system}>
      <header className={`${editorial.chapterHeading} ${styles.header}`}>
        <h2 id="system-title">Design system</h2>
        <div className={styles.tabs} role="tablist" aria-label="Brand foundations">
          {brands.map(({ key, label }, index) => (
            <button key={key} id={`${id}-${key}-tab`} type="button" role="tab" data-brand={key}
              aria-selected={index === selected} aria-controls={`${id}-${key}-panel`}
              tabIndex={index === selected ? 0 : -1}
              onClick={() => select(index)} onKeyDown={event => moveTab(event, index)}>{label}</button>
          ))}
        </div>
      </header>
      {brands.filter(entry => entry.key !== brand.key).map(({ key }) => (
        <div key={key} hidden role="tabpanel" id={`${id}-${key}-panel`} aria-labelledby={`${id}-${key}-tab`} />
      ))}
      <div key={brand.key} className={styles.panel} data-brand={brand.key} role="tabpanel"
        id={`${id}-${brand.key}-panel`} aria-labelledby={`${id}-${brand.key}-tab`}>
        <div className={styles.identity}>
          <div>
            <p className={styles.label}>Brand identity</p>
            <div className={styles.logo}>
              <Image src={`${assetRoot}/${brand.key}.svg`} alt={`${brand.label} logo`}
                width={brand.logo[0]} height={brand.logo[1]} unoptimized />
            </div>
          </div>
          <div className={styles.specimens} aria-label="Button specimens">
            {[
              { kind: "primary", label: crm ? "Create Task" : brand.key === "fleet" ? "Get a Quote" : "Get A Quote", iconFirst: crm },
              { kind: "secondary", label: crm ? "View New Leads" : "Contact Us", iconFirst: !crm },
            ].map(({ kind, label, iconFirst }) => (
              <button key={kind} type="button" className={styles.specimen} data-kind={kind}
                onClick={() => setPressed(kind)}
                onAnimationEnd={() => setPressed("")} data-feedback={pressed === kind || undefined}>
                <Image src={`${assetRoot}/${brand.key}-${kind}.svg`} alt="" width={crm ? 14 : 24}
                  height={crm ? 14 : 24} className={iconFirst ? styles.iconFirst : undefined} unoptimized />
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className={styles.label}>Colour palette</p>
        <div className={styles.ribbon}>
          {brand.colours.map(colour => (
            <button key={colour} type="button" style={{ backgroundColor: colour, color: lightInk.has(colour) ? "#fff" : "#111" }}
              aria-label={`Copy ${colour}`} onClick={() => void copyColour(colour)}>
              {feedback.colour === colour && <span aria-hidden="true">✓</span>}
              {colour}
            </button>
          ))}
        </div>
        <p className={styles.status} role="status">{feedback.message}</p>
        <div className={styles.typography}>
          <p className={styles.label}>Typography</p>
          <div className={styles.typeGrid} data-crm={crm || undefined}>
            {!crm && <div className={styles.gothic}>
              <span className={styles.sample} aria-hidden="true">Aa</span>
              <strong>Special Gothic Expanded One</strong>
              <span>Regular</span>
            </div>}
            <div className={styles.figtree}>
              <strong>Figtree</strong>
              <div className={styles.weights}>
                {weights.map(weight => <div key={weight} data-weight={weight}>
                  <span className={styles.sample} aria-hidden="true">Aa</span>
                  <span>{weight}</span>
                </div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
