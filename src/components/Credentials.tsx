import { ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS, EDUCATION_TIMELINE } from "../data/portfolio";

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="mx-auto max-w-[1120px] px-5 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="mb-8">
        <h2
          id="credentials-heading"
          className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#231B15]"
        >
          Education and Certifications
        </h2>
        <p className="mt-2 text-[16px] leading-[1.6] text-[#625348]">
          Academic timeline and verified cloud and backend credentials.
        </p>
      </div>

      {/* Education timeline */}
      <div className="border-t border-[#E5DDD2] py-6 sm:py-8">
        <h3 className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#625348] uppercase">
          Education Timeline
        </h3>
        <ol className="relative mt-5 space-y-6">
          {EDUCATION_TIMELINE.map((item, idx) => {
            const isLast = idx === EDUCATION_TIMELINE.length - 1;
            const isCurrent = item.status === "Current";
            return (
              <li
                key={item.institution}
                className="relative pl-7 sm:grid sm:grid-cols-12 sm:gap-6 sm:pl-8"
              >
                {/* Vertical connector line */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-[18px] left-[5.5px] h-[calc(100%+14px)] w-px bg-[#E5DDD2]"
                  />
                )}
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-[7px] left-0 h-[12px] w-[12px] rounded-full border-2 ${
                    isCurrent
                      ? "border-[#7C4A27] bg-[#7C4A27]"
                      : "border-[#A69583] bg-[#FBF9F5]"
                  }`}
                />

                <div className="sm:col-span-9">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="text-[17px] leading-[1.35] font-semibold text-[#231B15]">
                      {item.institution}
                    </p>
                    {isCurrent && (
                      <span className="rounded-full border border-[#7C4A27]/20 bg-[#7C4A27]/[0.06] px-2 py-0.5 font-mono text-[11px] font-medium text-[#7C4A27]">
                        Pursuing
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[15px] leading-[1.55] text-[#231B15]">
                    {item.program}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#625348]">
                    {item.location}
                  </p>
                </div>

                <p className="mt-1.5 font-mono text-[13px] font-medium text-[#625348] sm:col-span-3 sm:mt-0.5 sm:text-right">
                  {item.period}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Certifications */}
      <div className="border-t border-[#E5DDD2] pt-6 sm:pt-8">
        <h3 className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#625348] uppercase">
          Certifications
        </h3>
        <ul className="mt-4 divide-y divide-[#E5DDD2] border-t border-b border-[#E5DDD2]">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center sm:gap-6 sm:py-5"
            >
              <div className="flex items-start gap-3.5 sm:items-center">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] font-mono text-[11px] font-semibold tracking-[0.02em] text-[#231B15]"
                >
                  {cert.issuerCode}
                </span>
                <div>
                  <p className="text-[15.5px] leading-[1.4] font-medium text-[#231B15]">
                    {cert.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[12px] text-[#625348]">
                    {cert.issuer} · Issued {cert.issued}
                  </p>
                </div>
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1 self-start pl-[58px] text-sm font-medium text-[#7C4A27] transition-colors duration-150 hover:text-[#5F371C] sm:min-h-[36px] sm:self-center sm:pl-0"
                >
                  <span>{cert.verifyLabel ?? "Verify Credential"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
