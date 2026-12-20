"use client";

import Link, { useLinkStatus } from "next/link";
import { useSyncExternalStore } from "react";
import { projectOpen } from "./work/_components/project-transition";

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const motion = matchMedia(reducedMotion);
  motion.addEventListener("change", onChange);
  return () => motion.removeEventListener("change", onChange);
}

function canAnimate() {
  return typeof document.startViewTransition === "function" &&
    CSS.supports("selector(:active-view-transition-type(project-open))") &&
    !matchMedia(reducedMotion).matches;
}

function CaseLinkLabel() {
  const { pending } = useLinkStatus();
  return <span data-project-pending={pending || undefined}>View case study <span aria-hidden="true">↗</span></span>;
}

export default function ProjectLink({ href, name, className }: {
  href: string;
  name: string;
  className: string;
}) {
  const animated = useSyncExternalStore(subscribe, canAnimate, () => false);

  return (
    <Link className={className} href={href} aria-label={`View case study: ${name}`}
      transitionTypes={animated ? [projectOpen] : undefined}>
      <CaseLinkLabel />
    </Link>
  );
}
