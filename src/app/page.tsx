import ScrollRuler from "./scroll-ruler";
import Image from "next/image";
import Link from "next/link";
import editorial from "../styles/editorial.module.css";
import styles from "./home.module.css";
import homeProHero from "../assets/homepro-hero.webp";
import leepCover from "../assets/leep-cover.webp";
import { ExperienceRows, Interests } from "./home-details";
import ToolIcons, { projectTools } from "./home-tools";

const selectedWork = [
  {
    name: "HomePro",
    title: "HomePro: Rethinking home services through one connected ecosystem.",
    summary: "Designed an AI-powered home services ecosystem spanning customer and service provider apps, supported by an admin dashboard.",
    year: "2026",
    cover: homeProHero,
    coverAlt: "HomePro customer and provider apps alongside the admin dashboard",
    app: "https://play.google.com/store/apps/details?id=com.dow.homeprouser",
    href: "/work/homepro",
    tools: projectTools,
    timeline: "March — May 2026",
  },
  {
    name: "Leep Ring",
    summary: "Redesigning a smart-ring companion app to make everyday health data more personal, accessible and meaningful.",
    cover: leepCover,
    coverAlt: "A smart ring frames a phone showing the Leep app against a white background",
    href: "/work/leep-ring",
  },
  { name: "24/7 Cleaning Group", summary: "A UK cleaning group project spanning the parent site, fleet, pressure and truck washing sites, and a CRM. The case focuses on reusable design and quotation journeys." },
] as const;

const education = [
  {
    institution: "Aryaman Vikram Birla Institute of Learning",
    qualification: "Haldwani, India",
    dates: "2014 — 2021",
    result: "79.8%",
    bullets: ["Physics, Chemistry & Mathematics (PCM)"],
  },
  {
    institution: "Chandigarh University",
    qualification: "Computer Science & Engineering",
    dates: "2022 — 2026",
    result: "7.37 CGPA",
    bullets: [
      "2020 & 2022 Inter-house Football Winner",
      "2023 Battle of the Bands Winner — IIT Ropar",
      "2024 Inter-house Football Competition Winner",
      "2024 CU Fest Battle of the Bands Winner",
    ],
  },
  {
    institution: "Google",
    qualification: "UX Design Professional Certificate",
    dates: "August 12, 2025",
    result: "Professional Certificate",
    bullets: ["UX research", "Wireframing", "Prototyping", "Usability testing"],
    platform: "Coursera",
    href: "https://coursera.org/verify/professional-cert/K6H5GZVCBHNW",
  },
] as const;

const contactProfiles = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/naman-mehta21/" },
  { name: "Behance", href: "https://www.behance.net/namanmehta21" },
] as const;

export default function HomePage() {
  return (
    <div className={styles.rail}>
      <ScrollRuler />
      <main id="main-content" tabIndex={-1}>
        <section id="home-hero" className={styles.hero} aria-labelledby="intro-title">
          <div className={styles.portrait}>
            <Image
              src="/media/naman-portrait-distorted.webp"
              alt="Naman Mehta in profile, with pixelated edges around his hair and shoulders"
              width={768}
              height={768}
              fetchPriority="high"
              loading="eager"
              unoptimized
            />
          </div>
          <div className={styles.identity}>
            <h1 id="intro-title" className={styles.name}>Naman Mehta</h1>
            <p className={styles.positioning}>Product Designer &amp; Design Engineer</p>
          </div>
          <div className={styles.introduction}>
            <p>
              I design AI-enabled products and turn complex workflows into interfaces people can use.
              I work from user flows through developer handoff and build functional prototypes with Codex and Claude.
            </p>
            <div className={`${editorial.grid} ${styles.highlights}`}>
              <p><strong>10 delivered projects</strong></p>
              <a href="#work">View selected work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className={styles.section} tabIndex={-1}>
          <h2 id="work-title" className={styles.sectionTitle}>Featured Projects</h2>
          <ul className={styles.projects} role="list">
            {selectedWork.map(project => (
              <li key={project.name} className={styles.projectRow}>
                <article className={"cover" in project ? styles.project : undefined}>
                  {"cover" in project && (
                    <>
                      {"year" in project
                        ? <time className={styles.projectRail} dateTime={project.year}>{project.year}</time>
                        : <span className={styles.projectRail} aria-hidden="true">{project.name}</span>}
                      <div className={styles.projectMedia}>
                        <Image className={styles.projectCover} src={project.cover} alt={project.coverAlt} fill
                          sizes="(min-width: 64rem) calc((min(68vw, 1280px) - 2px) * 5 / 6 - 2px), (min-width: 40rem) calc((100vw - 66px) * 5 / 6 - 2px), calc(100vw - 44px)" />
                      </div>
                    </>
                  )}
                  <div className={styles.projectCaption}>
                    <h3>{"title" in project ? project.title : project.name}</h3>
                    <p>{project.summary}</p>
                    {"href" in project && (
                      <div className={styles.projectLinks}>
                        {"app" in project && (
                          <>
                            <a className={styles.inlineLink} href={project.app} target="_blank" rel="noopener noreferrer">View app <span aria-hidden="true">↗</span></a>
                            <span aria-hidden="true">/</span>
                          </>
                        )}
                        <Link className={`${styles.inlineLink} ${"app" in project ? "" : styles.coverLink}`} href={project.href}
                          aria-label={`View case study: ${project.name}`} prefetch={false}>View case study <span aria-hidden="true">↗</span></Link>
                      </div>
                    )}
                  </div>
                  {"tools" in project && <div className={styles.projectMeta}><ToolIcons tools={project.tools} /><span>{project.timeline}</span></div>}
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="experience-title" className={styles.section}>
          <h2 id="experience-title" className={styles.sectionTitle}>Experience</h2>
          <ExperienceRows />
        </section>

        <section aria-labelledby="education-title" className={styles.section}>
          <h2 id="education-title" className={styles.sectionTitle}>Education <span className={styles.muted}>&amp; Areas of Interest</span></h2>
          <ul className={styles.tickets} role="list">
            {education.map(item => (
              <li key={item.institution} className={styles.ticket}>
                <article className={styles.ticketPaper}>
                  <div className={styles.ticketStock}>
                    <header>
                      <h3>{item.institution}{"platform" in item ? (
                        <span className={styles.muted}> · {item.platform} <Image className={styles.ticketBadge} src="/media/education/coursera.svg" width={15} height={15} alt="" unoptimized /></span>
                      ) : (
                        <> <Image className={styles.ticketBadge} src="/media/education/india.svg" width={18} height={12} alt="India" unoptimized /></>
                      )}</h3>
                      <p>{item.qualification}</p>
                      <p>{item.dates}</p>
                    </header>
                    <div className={styles.ticketDetails}>
                      <strong>{item.result}</strong>
                      <ul className={styles.ticketBullets} role="list">
                        {item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
                      </ul>
                      {"href" in item && <a className={styles.inlineLink} href={item.href} target="_blank" rel="noopener noreferrer">Verify certificate <span aria-hidden="true">↗</span></a>}
                      <span className={styles.barcode} aria-hidden="true" />
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <Interests />
        </section>

        <section aria-labelledby="skills-title" className={styles.section}>
          <h2 id="skills-title" className={styles.sectionTitle}>Skills &amp; tools</h2>
          <dl className={styles.skills}>
            <div className={editorial.grid}>
              <dt>Skills</dt>
              <dd>Product design, interaction design, design systems, usability testing, responsive design and developer handoff.</dd>
            </div>
            <div className={editorial.grid}>
              <dt>Tools</dt>
              <dd>Figma, Framer, Jitter, Spline, Codex and Claude.</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer id="contact" aria-labelledby="contact-title" className={`${styles.section} ${styles.footer}`} tabIndex={-1}>
        <h2 id="contact-title" className={styles.sectionTitle}>Get in touch</h2>
        <div className={styles.contactRow}>
          <ul className={styles.profiles} role="list">
            {contactProfiles.map(({ name, href }) => (
              <li key={name}>
                <a href={href}>{name} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
          <span className={editorial.meta}>namanmehta.me</span>
        </div>
      </footer>
    </div>
  );
}
