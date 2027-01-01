import { useMemo, useState } from "react";
import { PROJECTS } from "../data/portfolio";
import { ImageModal, type ModalImage } from "./ImageModal";
import { ProjectItem } from "./ProjectItem";

export function ProjectSection() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const galleryImages = useMemo<ModalImage[]>(
    () =>
      PROJECTS.map((project) => ({
        src: project.screenshot.src,
        alt: project.screenshot.alt,
        caption: project.screenshot.caption,
        title: project.title,
      })),
    []
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1120px] px-5 pt-4 pb-12 sm:px-6 md:pt-6 md:pb-16 lg:px-8"
    >
      <div className="pb-6">
        <h2
          id="projects-heading"
          className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#231B15]"
        >
          Selected Projects
        </h2>
        <p className="mt-2 text-[16px] leading-[1.6] text-[#625348]">
          A selection of applications I've built and tested. Click any thumbnail
          to view the full screenshot.
        </p>
      </div>

      <div>
        {PROJECTS.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            onExpandImage={() => setActiveImageIndex(index)}
          />
        ))}
      </div>

      <div className="border-t border-[#E5DDD2]" />

      <ImageModal
        images={galleryImages}
        activeIndex={activeImageIndex}
        onChangeIndex={setActiveImageIndex}
        onClose={() => setActiveImageIndex(null)}
      />
    </section>
  );
}
