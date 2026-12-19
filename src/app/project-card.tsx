import Image, { getImageProps, type StaticImageData } from "next/image";
import ProjectLink from "./project-link";
import ToolIcons, { type Tool } from "./home-tools";
import styles from "./home.module.css";
import { caseHeroSizes, ProjectArtwork } from "./work/_components/project-transition";

export interface FeaturedProject {
  name: string;
  title?: string;
  summary: string;
  study?: {
    href: string;
    heroName: string;
    cover: StaticImageData;
    hero: StaticImageData;
    coverAlt: string;
    year?: string;
    app?: string;
    tools: readonly Tool[];
    timeline: string;
  };
}

const coverSizes = "(min-width: 64rem) calc((min(68vw, 1280px) - 2px) * 5 / 6 - 2px), (min-width: 40rem) calc((100vw - 66px) * 5 / 6 - 2px), calc(100vw - 44px)";

export default function ProjectCard({ name, title, summary, study }: FeaturedProject) {
  const hero = study && getImageProps({ src: study.hero, sizes: caseHeroSizes, alt: "" }).props;

  return (
    <article className={study ? styles.project : undefined}>
      {study && (
        <>
          {study.year
            ? <time className={styles.projectRail} dateTime={study.year}>{study.year}</time>
            : <span className={styles.projectRail} aria-hidden="true">{name}</span>}
          <div className={styles.projectMedia}>
            <ProjectArtwork name={study.heroName}>
              <Image className={styles.projectCover} src={study.cover} alt={study.coverAlt} fill sizes={coverSizes} />
            </ProjectArtwork>
          </div>
        </>
      )}
      <div className={styles.projectCaption}>
        <h3>{title ?? name}</h3>
        <p>{summary}</p>
        {study && hero && (
          <div className={styles.projectLinks}>
            {study.app && (
              <>
                <a className={`${styles.inlineLink} ${styles.projectExternal}`} href={study.app} target="_blank" rel="noopener noreferrer">View app <span aria-hidden="true">↗</span></a>
                <span aria-hidden="true">/</span>
              </>
            )}
            <ProjectLink className={`${styles.inlineLink} ${styles.caseLink}`} href={study.href} name={name} hero={{
              src: hero.src, srcSet: hero.srcSet, sizes: hero.sizes,
            }} />
          </div>
        )}
      </div>
      {study && <div className={styles.projectMeta}><ToolIcons tools={study.tools} /><span>{study.timeline}</span></div>}
    </article>
  );
}
