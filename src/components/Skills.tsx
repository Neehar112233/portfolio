import { SKILL_GROUPS } from "../data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1120px] px-5 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="mb-8">
        <h2
          id="skills-heading"
          className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#231B15]"
        >
          Technical Skills
        </h2>
        <p className="mt-2 text-[16px] leading-[1.6] text-[#625348]">
          Languages, frameworks, databases and core fundamentals I work with.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="border-t border-[#E5DDD2] py-5 sm:py-6"
          >
            <h3 className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#625348] uppercase">
              {group.category}
            </h3>
            <p className="mt-2 text-[16px] leading-[1.65] font-medium text-[#231B15]">
              {group.items.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
