import type { Metadata } from "next";
import SignalFooter from "./signal-footer";
import BehindTheDesign from "./behind-the-design";
import ScrollRuler from "./scroll-ruler";
import Image from "next/image";
import editorial from "../styles/editorial.module.css";
import styles from "./home.module.css";
import homeProHero from "../assets/homepro-hero.webp";
import leepHero from "../assets/leep-hero.webp";
import { ExperienceRows, Interests } from "./home-details";
import { InteractiveName, InteractivePortrait } from "./home-identity";
import { projectTools } from "./home-tools";
import ProjectCard, { type FeaturedProject } from "./project-card";
import { cleaningCover, cleaningCoverAlt } from "./work/cleaning-group/media";
import { projectHeroNames } from "./work/_components/project-transition";

export const metadata: Metadata = {
  title: "Naman Mehta",
  alternates: { canonical: "https://namanmehta.me/" },
  openGraph: {
    type: "website",
    url: "https://namanmehta.me/",
    title: "Naman Mehta · Product Designer & Design Engineer",
    description: "Product design and engineering for AI-enabled products and complex workflows.",
    images: [{
      url: "https://namanmehta.me/media/naman-portrait-distorted.webp",
      width: 768,
      height: 768,
      alt: "Naman Mehta in profile",
    }],
  },
};

const selectedWork = [
  {
    name: "HomePro",
    summary: "Designed an AI-powered home services ecosystem spanning customer and service provider apps, supported by an admin dashboard.",
    study: {
      href: "/work/homepro",
      heroName: projectHeroNames.homepro,
      cover: homeProHero,
      coverAlt: "HomePro customer and provider apps alongside the admin dashboard",
      year: "2026",
      app: "https://play.google.com/store/apps/details?id=com.dow.homeprouser",
      tools: projectTools,
      timeline: "March — May 2026",
    },
  },
  {
    name: "Leep Ring",
    summary: "Redesigning a smart-ring companion app to make everyday health data more personal, accessible and meaningful.",
    study: {
      href: "/work/leep-ring",
      heroName: projectHeroNames.leepRing,
      cover: leepHero,
      coverAlt: "A smart ring frames the Leep app’s Sleep screen against a dark background",
      year: "2026",
      app: "https://apps.apple.com/us/app/leep-ring/id6751873126",
      tools: ["Figma", "ChatGPT", "Claude", "Jitter"],
      timeline: "Aug — Sept 2026",
    },
  },
  {
    name: "24/7 Cleaning Group",
    summary: "Four websites and an AI-assisted CRM for a UK commercial cleaning group — from first enquiry to lead management.",
    study: {
      href: "/work/cleaning-group",
      heroName: projectHeroNames.cleaningGroup,
      cover: cleaningCover,
      coverAlt: cleaningCoverAlt,
      year: "2026",
      tools: ["Figma", "Jitter", "ChatGPT", "Claude"],
      timeline: "July – August 2026",
    },
  },
] satisfies readonly FeaturedProject[];

const projectGroups = new Map<string, FeaturedProject[]>();
for (const project of selectedWork) {
  const year = project.study.year;
  const group = projectGroups.get(year);
  if (group) group.push(project);
  else projectGroups.set(year, [project]);
}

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

export default function HomePage() {
  return (
    <div data-peel-source="rail" className={styles.rail}>
      <BehindTheDesign />
      <ScrollRuler />
      <main id="main-content" tabIndex={-1}>
        <section id="home-hero" className={styles.hero} aria-labelledby="intro-title">
          <InteractivePortrait>
            <Image
              src="/media/naman-portrait-distorted.webp"
              alt="Naman Mehta in profile, with pixelated edges around his hair and shoulders"
              width={768}
              height={768}
              fetchPriority="high"
              loading="eager"
              unoptimized
            />
          </InteractivePortrait>
          <div className={styles.identity}>
            <InteractiveName />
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
          <h2 id="work-title" className={styles.sectionTitle}><span className={editorial.headingSupport}>Featured</span> Projects</h2>
          {Array.from(projectGroups, ([year, projects]) => (
            <div key={year} className={styles.projectGroup}>
              <div className={styles.projectRail}>
                <time dateTime={year}>{year}</time>
              </div>
              <ul className={styles.projects} role="list">
                {projects.map(project => (
                  <li key={project.name} className={styles.projectRow}>
                    <ProjectCard {...project} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="experience" aria-labelledby="experience-title" className={styles.section}>
          <h2 id="experience-title" className={styles.sectionTitle}>Experience</h2>
          <ExperienceRows />
        </section>

        <section id="education" aria-labelledby="education-title" className={styles.section}>
          <h2 id="education-title" className={styles.sectionTitle}>Education <span className={editorial.headingSupport}>&amp; Areas of Interest</span></h2>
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

        <section id="skills" aria-labelledby="skills-title" className={styles.section}>
          <h2 id="skills-title" className={styles.sectionTitle}>Skills <span className={editorial.headingSupport}>&amp; tools</span></h2>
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

      <SignalFooter className={`${styles.section} ${styles.footer}`} />
    </div>
  );
}
