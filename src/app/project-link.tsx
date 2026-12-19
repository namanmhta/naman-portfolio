"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projectOpen } from "./work/_components/project-transition";

type HeroSource = { src: string; srcSet?: string; sizes?: string };

export default function ProjectLink({ href, name, className, hero }: {
  href: string;
  name: string;
  className: string;
  hero: HeroSource;
}) {
  const link = useRef<HTMLAnchorElement>(null);
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const { src, srcSet, sizes } = hero;

  useEffect(() => {
    const card = link.current?.closest("article");
    if (!card) return;

    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    if (connection?.saveData || /2g/.test(connection?.effectiveType ?? "")) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const supportsTransition = typeof document.startViewTransition === "function" &&
      CSS.supports("selector(:active-view-transition-type(project-open))");
    let warmup: HTMLImageElement | undefined;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      router.prefetch(href);
      if (!supportsTransition || motion.matches) return;
      const image = new window.Image();
      warmup = image;
      image.fetchPriority = "low";
      if (sizes) image.sizes = sizes;
      if (srcSet) image.srcset = srcSet;
      image.src = src;
      image.decode().then(() => {
        if (warmup === image) setReady(true);
      }, () => {
        // A failed warmup leaves the native link fully functional.
      });
    });

    const refreshWarmup = () => {
      warmup = undefined;
      setReady(false);
      observer.disconnect();
      observer.observe(card);
    };

    refreshWarmup();
    window.addEventListener("resize", refreshWarmup);
    motion.addEventListener("change", refreshWarmup);
    return () => {
      warmup = undefined;
      observer.disconnect();
      window.removeEventListener("resize", refreshWarmup);
      motion.removeEventListener("change", refreshWarmup);
    };
  }, [href, router, src, srcSet, sizes]);

  return (
    <Link ref={link} className={className} href={href} aria-label={`View case study: ${name}`}
      prefetch={false} transitionTypes={ready ? [projectOpen] : undefined}>
      View case study <span aria-hidden="true">↗</span>
    </Link>
  );
}
