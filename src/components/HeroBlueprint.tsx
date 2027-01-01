import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { PROJECTS } from "../data/portfolio";

export function HeroBlueprint() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const project = PROJECTS[activeProjectIndex];
  const activeStage = project.blueprint[activeStageIndex] ?? project.blueprint[0];

  const handleSelectProject = (idx: number) => {
    setActiveProjectIndex(idx);
    setActiveStageIndex(0);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleSelectProject((activeProjectIndex + 1) % PROJECTS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleSelectProject(
        (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length
      );
    }
  };

  return (
    <aside
      aria-label="Interactive system architecture preview"
      className="rounded-[12px] border border-[#E5DDD2] bg-[#FFFFFF]"
    >
      {/* Header + project switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DDD2] px-4 py-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#625348] uppercase">
          System Architecture
        </span>
        {project.status === "Live" && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#2E5A3C]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#2E5A3C]"
            />
            Live
          </span>
        )}
      </div>

      <div
        role="tablist"
        aria-label="Select project architecture"
        onKeyDown={handleTabKeyDown}
        className="grid grid-cols-3 border-b border-[#E5DDD2] bg-[#FBF9F5] p-1"
      >
        {PROJECTS.map((item, idx) => {
          const isSelected = idx === activeProjectIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`blueprint-panel-${item.id}`}
              id={`blueprint-tab-${item.id}`}
              onClick={() => handleSelectProject(idx)}
              className={`min-h-[36px] rounded-[7px] px-2 text-[12.5px] font-medium transition-colors duration-150 ${
                isSelected
                  ? "border border-[#E5DDD2] bg-[#FFFFFF] text-[#231B15]"
                  : "border border-transparent text-[#625348] hover:text-[#231B15]"
              }`}
            >
              {item.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Interactive request flow */}
      <div
        role="tabpanel"
        id={`blueprint-panel-${project.id}`}
        aria-labelledby={`blueprint-tab-${project.id}`}
        key={project.id}
        className="fade-in px-4 py-4"
      >
        <ol className="relative space-y-1.5">
          {project.blueprint.map((stage, idx) => {
            const isStageActive = idx === activeStageIndex;
            const isLast = idx === project.blueprint.length - 1;
            return (
              <li key={stage.label} className="relative pl-6">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-[19px] left-[5.5px] h-[calc(100%-6px)] w-px bg-[#E5DDD2]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute top-[12px] left-0 h-[12px] w-[12px] rounded-full border transition-colors duration-150 ${
                    isStageActive
                      ? "border-[#7C4A27] bg-[#7C4A27]"
                      : "border-[#C7B8A8] bg-[#FFFFFF]"
                  }`}
                />
                <button
                  type="button"
                  onMouseEnter={() => setActiveStageIndex(idx)}
                  onFocus={() => setActiveStageIndex(idx)}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left transition-colors duration-150 ${
                    isStageActive
                      ? "bg-[#7C4A27]/[0.06] text-[#231B15]"
                      : "text-[#625348] hover:bg-[#FBF9F5] hover:text-[#231B15]"
                  }`}
                >
                  <span className="text-[13.5px] font-medium text-[#231B15]">
                    {stage.label}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[#625348]">
                    {stage.tech}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <p
          aria-live="polite"
          className="mt-3 min-h-[42px] rounded-[8px] border border-[#E5DDD2] bg-[#FBF9F5] px-3 py-2 text-[12.5px] leading-[1.5] text-[#625348]"
        >
          <span className="font-medium text-[#231B15]">
            {activeStage.label}:
          </span>{" "}
          {activeStage.detail}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DDD2] pt-3">
          <p className="font-mono text-[11px] leading-[1.45] text-[#625348]">
            {project.compactMetric}
          </p>
          <a
            href={`#project-${project.id}`}
            className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-medium text-[#7C4A27] transition-colors duration-150 hover:text-[#5F371C]"
          >
            <span>Inspect</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
