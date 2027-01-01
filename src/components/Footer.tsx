import { SITE_CONFIG } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#E5DDD2]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-8 text-sm text-[#625348] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-medium text-[#231B15]">
            © 2027 {SITE_CONFIG.name}
          </p>
          <p className="mt-0.5 text-[13px]">{SITE_CONFIG.cityRegion}</p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]"
        >
          <a
            href={SITE_CONFIG.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#231B15]"
          >
            GitHub
          </a>
          <a
            href={SITE_CONFIG.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#231B15]"
          >
            LinkedIn
          </a>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#231B15]"
          >
            WhatsApp
          </a>
          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#231B15]"
          >
            Resume
          </a>
          {SITE_CONFIG.sideProjectLink.href && (
            <a
              href={SITE_CONFIG.sideProjectLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#231B15]"
            >
              {SITE_CONFIG.sideProjectLink.label}
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
