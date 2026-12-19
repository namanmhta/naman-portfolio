import Image, { type ImageProps } from "next/image";
import { caseHeroSizes, ProjectArtwork } from "./project-transition";

export default function ProjectHero({ name, alt, ...image }: Pick<ImageProps, "src" | "className" | "alt"> & { name: string }) {
  return (
    <ProjectArtwork name={name}>
      <Image {...image} alt={alt} sizes={caseHeroSizes} preload />
    </ProjectArtwork>
  );
}
