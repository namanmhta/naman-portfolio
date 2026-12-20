import type { ReactNode } from "react";
import ImageLightbox from "./_components/image-lightbox";

export default function CaseStudyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ImageLightbox />
    </>
  );
}
