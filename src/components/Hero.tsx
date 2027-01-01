import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "../data/portfolio";
import { HeroBlueprint } from "./HeroBlueprint";

export function Hero() {
  const quickLinks = [
    {
      label: "Email",
      href: SITE_CONFIG.emailHref,
      icon: Mail,
      external: false,
    },
    {
      label: "LinkedIn",
      href: SITE_CONFIG.linkedinHref,
      icon: Linkedin,
      external: true,
    },
    {
      label: "GitHub",
      href: SITE_CONFIG.githubHref,
      icon: Github,
      external: true,
    },
    {
      label: "WhatsApp",
      href: SITE_CONFIG.whatsappHref,
      icon: MessageCircle,
      external: true,
    },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1120px] px-5 pt-8 pb-10 sm:px-6 md:pt-12 md:pb-12 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left editorial identity */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 font-mono text-[12px] font-medium tracking-[0.01em] text-[#2E5A3C] sm:text-[13px]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#2E5A3C]"
            />
            {SITE_CONFIG.availability}
          </p>

          <h1
            id="hero-heading"
            className="mt-4 text-[clamp(2.25rem,4.9vw,3.85rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-[#231B15]"
          >
            {SITE_CONFIG.heroHeading}
          </h1>

          <p className="mt-3 text-[clamp(1.2rem,2.2vw,1.5rem)] leading-[1.32] font-medium tracking-[-0.018em] text-[#231B15]">
            {SITE_CONFIG.heroHeadline}
          </p>

          <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.6] text-[#625348] sm:text-[17px]">
            {SITE_CONFIG.heroDescription}
          </p>

          <p className="mt-4 inline-flex items-start gap-1.5 font-mono text-[12.5px] leading-[1.5] text-[#625348]">
            <MapPin
              className="mt-[2.5px] h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>{SITE_CONFIG.location}</span>
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] bg-[#7C4A27] px-4 text-[14.5px] font-medium whitespace-nowrap text-[#FFFFFF] transition-colors duration-150 hover:bg-[#5F371C] sm:gap-2 sm:px-5 sm:text-[15px]"
            >
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-[14.5px] font-medium whitespace-nowrap text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27] sm:px-5 sm:text-[15px]"
            >
              View Resume
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ul
            aria-label="Direct contact links"
            className="mt-6 grid grid-cols-2 gap-x-5 gap-y-1 border-t border-[#E5DDD2] pt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-y-2"
          >
            {quickLinks.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#625348] transition-colors duration-150 hover:text-[#7C4A27] sm:min-h-[36px]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right interactive architecture visual */}
        <div className="lg:col-span-5">
          <HeroBlueprint />
        </div>
      </div>
    </section>
  );
}
