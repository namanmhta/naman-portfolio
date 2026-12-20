import Image, { type ImageProps, type StaticImageData } from "next/image";
import { ImageTrigger } from "./editorial";
import { caseHeroSizes, ProjectArtwork } from "./project-transition";

export default function ProjectHero({ name, title, alt, src, className }: Pick<ImageProps, "className" | "alt"> & { name: string; title: string; src: StaticImageData }) {
  return (
    <ProjectArtwork name={name}>
      <ImageTrigger src={src.src} title={title}>
        <Image src={src} className={className} alt={alt} sizes={caseHeroSizes} preload />
      </ImageTrigger>
    </ProjectArtwork>
  );
}
