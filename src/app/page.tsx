import ScrollRuler from "./scroll-ruler";
import Image from "next/image";
import Link from "next/link";
import editorial from "../styles/editorial.module.css";
import styles from "./home.module.css";
import homeProHero from "../assets/homepro-hero.webp";

const selectedWork: readonly {
  name: string;
  summary: string;
  caseStudy?: { href: string; cover: typeof homeProHero };
}[] = [
  {
    name: "HomePro",
    summary: "AI-assisted service booking across customer, provider and admin tools, with flows for one-time and recurring services.",
    caseStudy: { href: "/work/homepro", cover: homeProHero },
  },
  {
    name: "Leep Ring",
    summary: "Smart-ring home and vitals redesign focused on making sleep, heart and activity data easier to read.",
  },
  {
    name: "24/7 Cleaning Group",
    summary: "A UK cleaning group project spanning the parent site, fleet, pressure and truck washing sites, and a CRM. The case focuses on reusable design and quotation journeys.",
  },
];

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
          <h2 id="work-title" className={styles.sectionTitle}>Selected work</h2>
          <ul className={styles.projects} role="list">
            {selectedWork.map(({ name, summary, caseStudy }) => {
              const content = (
                <>
                  <div className={styles.projectRail}>
                    <h3>{name}</h3>
                  </div>
                  <div className={styles.projectMedia} aria-hidden="true">
                    {caseStudy && (
                      <Image
                        className={styles.projectCover}
                        src={caseStudy.cover}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) calc((min(68vw, 1280px) - 2px) * 5 / 6 - 2px), (min-width: 40rem) calc((100vw - 66px) * 5 / 6 - 2px), calc(100vw - 44px)"
                      />
                    )}
                  </div>
                  <p className={styles.projectCaption}>{summary}</p>
                </>
              );

              return (
                <li key={name} className={styles.projectRow}>
                  <article>
                    {caseStudy ? (
                      <Link href={caseStudy.href} prefetch={false} className={`${styles.project} ${styles.projectLink}`} aria-label={`${name} case study`}>
                        {content}
                      </Link>
                    ) : (
                      <div className={styles.project}>{content}</div>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="experience-title" className={styles.section}>
          <h2 id="experience-title" className={styles.sectionTitle}>Experience</h2>
          <details className={styles.experience}>
            <summary>
              <span className={styles.experienceName}>
                <strong>DesignOWeb</strong> <span>UX Designer</span>
              </span>
              <span className={styles.leader} aria-hidden="true" />
              <span className={styles.date}><time dateTime="2026-02">Feb 2026</time> – present</span>
              <span className={styles.disclosureIcon} aria-hidden="true" />
            </summary>
            <p>Contributed to 10 delivered projects across apps, websites and CRM tools.</p>
          </details>
        </section>

        <section aria-labelledby="education-title" className={styles.section}>
          <h2 id="education-title" className={styles.sectionTitle}>Education</h2>
          <ul className={styles.tickets} role="list">
            <li className={styles.ticket}>
              <div>
                <h3>B.E. Computer Science &amp; Engineering</h3>
                <p>Chandigarh University</p>
              </div>
              <span className={editorial.meta}><time dateTime="2026">2026</time></span>
            </li>
            <li className={styles.ticket}>
              <div>
                <h3>Google UX Design Professional Certificate</h3>
              </div>
            </li>
          </ul>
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
