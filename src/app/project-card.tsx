import Image, { type StaticImageData } from "next/image";
import ProjectLink from "./project-link";
import ToolIcons, { type Tool } from "./home-tools";
import styles from "./home.module.css";
import { caseHeroSizes, ProjectArtwork } from "./work/_components/project-transition";

export interface FeaturedProject {
  name: string;
  summary: string;
  study: {
    href: string;
    heroName: string;
    cover: StaticImageData;
    coverAlt: string;
    year: string;
    app?: string;
    tools: readonly Tool[];
    timeline: string;
  };
}

export default function ProjectCard({ name, summary, study }: FeaturedProject) {
  return (
    <article className={styles.project}>
      <div className={styles.projectMedia}>
        <ProjectArtwork name={study.heroName}>
          <Image className={styles.projectCover} src={study.cover} alt={study.coverAlt} fill sizes={caseHeroSizes} />
        </ProjectArtwork>
      </div>
      <div className={styles.projectCaption}>
        <h3>{name}</h3>
        <p>{summary}</p>
        <div className={styles.projectLinks}>
          {study.app && (
            <>
              <a className={`${styles.inlineLink} ${styles.projectExternal}`} href={study.app} target="_blank" rel="noopener noreferrer">View app <span aria-hidden="true">↗</span></a>
              <span aria-hidden="true">/</span>
            </>
          )}
          <ProjectLink className={`${styles.inlineLink} ${styles.caseLink}`} href={study.href} name={name} />
        </div>
      </div>
      <div className={styles.projectMeta}>
        <ToolIcons tools={study.tools} />
        <span>{study.timeline.replace(` ${study.year}`, "")}</span>
      </div>
    </article>
  );
}
