import { ViewTransition, type ReactNode } from "react";

export const projectOpen = "project-open";
export const caseHeroSizes = "(min-width: 64rem) calc(min(68vw, 1280px) - 24px), (min-width: 40rem) calc(100vw - 64px - 2 * clamp(8px, 1vw, 12px)), calc(100vw - 56px)";
export const projectHeroNames = {
  homepro: "homepro-hero",
  cleaningGroup: "cleaning-group-hero",
  leepRing: "leep-ring-hero",
} as const;

export function ProjectArtwork({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} default="none" share={{ [projectOpen]: "project-artwork", default: "none" }}>
      {children}
    </ViewTransition>
  );
}
