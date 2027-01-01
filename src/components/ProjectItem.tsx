import { ArrowUpRight, ChevronDown, Expand } from "lucide-react";
import type { ProjectItemData } from "../data/portfolio";

interface ProjectItemProps {
  project: ProjectItemData;
  onExpandImage: () => void;
}

export function ProjectItem({ project, onExpandImage }: ProjectItemProps) {
  const isFirst = project.index === "01";

  return (
    <article
      id={`project-${project.id}`}
      className="grid grid-cols-1 gap-6 border-t border-[#E5DDD2] py-10 sm:py-11 lg:grid-cols-12 lg:items-start lg:gap-10"
    >
      {/* Compact clickable screenshot thumbnail (opens full lightbox modal) */}
      <div className="lg:col-span-4">
        <button
          type="button"
          onClick={onExpandImage}
          className="group relative block w-full max-w-[420px] overflow-hidden rounded-[10px] border border-[#E5DDD2] bg-[#FFFFFF] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C4A27]/60"
          aria-label={`View full screenshot of ${project.title}`}
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4EFE8]">
            <img
              src={project.screenshot.src}
              srcSet={project.screenshot.srcSet}
              sizes="(max-width: 1023px) 100vw, 340px"
              width={project.screenshot.width}
              height={project.screenshot.height}
              alt={project.screenshot.alt}
              loading={isFirst ? "eager" : "lazy"}
              decoding={isFirst ? "sync" : "async"}
              fetchPriority={isFirst ? "high" : "auto"}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </div>
          <span className="flex items-center justify-between gap-2 border-t border-[#E5DDD2] bg-[#FFFFFF] px-3 py-2 text-[12px] text-[#625348] transition-colors duration-150 group-hover:text-[#7C4A27]">
            <span className="font-medium">Preview screenshot</span>
            <Expand className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </span>
        </button>
        <p className="mt-2 max-w-[420px] text-[12px] leading-[1.5] text-[#625348]">
          Click to view full-size preview.
        </p>
      </div>

      {/* Primary engineering content */}
      <div className="lg:col-span-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[12px] font-medium text-[#625348]">
            {project.index}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-[#E5DDD2]" />
          <span className="text-[13px] font-medium text-[#625348]">
            {project.subtitle}
          </span>
          {project.status === "Live" && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E5A3C]/20 bg-[#2E5A3C]/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E5A3C]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#2E5A3C]"
              />
              Live
            </span>
          )}
        </div>

        <h3 className="mt-2 text-[24px] leading-[1.2] font-semibold tracking-[-0.022em] text-[#231B15] sm:text-[26px]">
          {project.title}
        </h3>

        <p className="mt-2.5 max-w-[66ch] text-[15.5px] leading-[1.6] text-[#625348]">
          {project.description}
        </p>

        <ul className="mt-4 space-y-2 text-[14.5px] leading-[1.55] text-[#231B15]">
          {project.contributions.map((point) => (
            <li key={point} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C4A27]/70"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Highlighted technical result */}
        <div className="mt-5 max-w-[64ch] rounded-[10px] border border-[#E5DDD2] bg-[#FFFFFF] px-4 py-3">
          <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#625348] uppercase">
            {project.highlightedResult.label}
          </p>
          <p className="mt-1 text-[14px] leading-[1.55] font-medium text-[#231B15]">
            {project.highlightedResult.value}
          </p>
        </div>

        {/* Tech stack */}
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5 font-mono text-[12px] text-[#625348]"
        >
          {project.stack.map((tech, idx) => (
            <li key={tech} className="inline-flex items-center gap-2">
              <span>{tech}</span>
              {idx < project.stack.length - 1 && (
                <span aria-hidden="true" className="text-[#C7B8A8]">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Primary project links — always visible */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[8px] bg-[#7C4A27] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#5F371C]"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
          >
            {project.githubLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Native accessible disclosure for engineering notes */}
        <details className="engineering-details mt-4 max-w-[66ch] border-t border-[#E5DDD2]/80 pt-3">
          <summary className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[13.5px] font-medium text-[#7C4A27] transition-colors duration-150 hover:text-[#5F371C]">
            <span>Engineering details</span>
            <ChevronDown
              className="disclosure-chevron h-4 w-4"
              aria-hidden="true"
            />
          </summary>
          <div className="disclosure-body mt-2 space-y-2 pb-1 text-[14px] leading-[1.6] text-[#625348]">
            {project.engineeringDetails.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}
