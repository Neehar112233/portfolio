import { ArrowUpRight } from "lucide-react";
import { ABOUT_PARAGRAPHS, SITE_CONFIG } from "../data/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1120px] px-5 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="border-t border-[#E5DDD2] pt-14 md:pt-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="about-heading"
              className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#231B15]"
            >
              About Me
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-[62ch] space-y-4 text-[16px] leading-[1.7] text-[#625348] sm:text-[17px]">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={idx === 0 ? "text-[#231B15]" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E5DDD2] pt-5">
              <span className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#625348] uppercase">
                Coding Profiles
              </span>
              {SITE_CONFIG.codingProfiles.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#231B15] transition-colors duration-150 hover:text-[#7C4A27] sm:min-h-[32px]"
                >
                  <span>{profile.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
