import Image from "next/image";
import { useId, type ReactNode } from "react";
import styles from "./editorial.module.css";

export function CaseSection({ id, label, title, intro, children }: {
  id: string;
  label: string;
  title: string;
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
          <a key={src} className={styles.imageLink} href={src}
            data-phone={height > width * 1.35 || undefined}
            aria-label={`Inspect image: ${title}`}
            aria-describedby={caption ? `${id}-${index}` : undefined}>
            <Image src={src} width={width} height={height} sizes={sizes} loading="lazy" alt={alt} />
          </a>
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

export function Subheading({ title, label, children }: { title: string; label?: string; children: ReactNode }) {
  return (
    <div className={styles.subheading}>
      {label && <p className={styles.eyebrow}>{label}</p>}
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
