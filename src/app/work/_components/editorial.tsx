import Image from "next/image";
import { useId, type ReactNode } from "react";
import styles from "./editorial.module.css";

export function CaseSection({ id, label, title, intro, children }: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={styles.chapter} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <header className={styles.chapterHeading}>
        <p className={styles.eyebrow}>{label}</p>
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p className={styles.intro}>{intro}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}

export function ImageTrigger({ src, title, className, description, phone, original, website, children }: {
  src: string;
  title: string;
  className?: string;
  description?: string;
  phone?: boolean;
  website?: boolean;
  original?: { src: string; width: number; height: number };
  children: ReactNode;
}) {
  const action = website ? "View full website" : "View full image";
  return (
    <button type="button" className={`${styles.imageTrigger} ${className ?? ""}`}
      data-phone={phone || undefined} data-lightbox-src={original?.src ?? src} data-lightbox-title={title}
      data-lightbox-width={original?.width} data-lightbox-height={original?.height}
      aria-label={`${action}: ${title}`} aria-describedby={description} aria-haspopup="dialog">
      {children}
      <span className={styles.expand} aria-hidden="true">
        <span className={styles.expandLabel}>{action}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 4h5v5M20 4l-6 6M9 20H4v-5M4 20l6-6" />
        </svg>
      </span>
    </button>
  );
}

type ExhibitImage = {
  src: string;
  width: number;
  height: number;
  title: string;
  caption?: string;
  alt: string;
};

export function Exhibit({ images, sizes }: {
  images: readonly [ExhibitImage] | readonly [ExhibitImage, ExhibitImage];
  sizes: string;
}) {
  const id = useId();
  const paired = images.length === 2;
  return (
    <figure className={styles.exhibit} data-paired={paired || undefined}>
      <div className={styles.mediaSurface}>
        {images.map(({ src, width, height, alt, title, caption }, index) => (
          <ImageTrigger key={src} src={src} title={title} phone={height > width * 1.35}
            description={caption ? `${id}-${index}` : undefined}>
            <Image src={src} width={width} height={height} sizes={sizes} loading="lazy" alt={alt} />
          </ImageTrigger>
        ))}
      </div>
      <figcaption>
        {images.map(({ src, title, caption }, index) => (
          <div key={src}>
            <strong>{title}</strong>
            {caption && <span id={`${id}-${index}`}>{caption}</span>}
          </div>
        ))}
      </figcaption>
    </figure>
  );
}

export function Subheading({ title, label, children }: { title: ReactNode; label?: string; children: ReactNode }) {
  return (
    <div className={styles.subheading}>
      {label && <p className={styles.eyebrow}>{label}</p>}
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
