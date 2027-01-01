import { useCallback, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { CONTACT_COPY, SITE_CONFIG } from "../data/portfolio";

type CopyState = "idle" | "copied" | "error";

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timeoutRef = useRef<number | null>(null);
  const emailTextRef = useRef<HTMLSpanElement>(null);

  const selectEmailText = () => {
    const node = emailTextRef.current;
    if (!node) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  const handleCopyEmail = useCallback(async () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
      } else {
        // Fallback for non-secure local previews or restricted contexts
        const textArea = document.createElement("textarea");
        textArea.value = SITE_CONFIG.email;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textArea);
        if (!ok) throw new Error("Copy command rejected");
      }
      setCopyState("copied");
    } catch {
      selectEmailText();
      setCopyState("error");
    }

    timeoutRef.current = window.setTimeout(() => {
      setCopyState("idle");
    }, 2800);
  }, []);

  const secondaryLinks = [
    { label: "LinkedIn", href: SITE_CONFIG.linkedinHref, icon: Linkedin },
    { label: "WhatsApp", href: SITE_CONFIG.whatsappHref, icon: MessageCircle },
    { label: "GitHub", href: SITE_CONFIG.githubHref, icon: Github },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1120px] px-5 pt-14 pb-20 sm:px-6 md:pt-20 md:pb-24 lg:px-8"
    >
      <div className="border-t border-[#E5DDD2] pt-14 md:pt-16">
        <div className="max-w-[640px]">
          <h2
            id="contact-heading"
            className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#231B15]"
          >
            {CONTACT_COPY.heading}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#625348] sm:text-[17px]">
            {CONTACT_COPY.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.emailHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#7C4A27] px-5 text-[15px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#5F371C]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email Me
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border px-4 text-sm font-medium transition-colors duration-150 ${
                copyState === "copied"
                  ? "border-[#2E5A3C]/30 bg-[#2E5A3C]/[0.06] text-[#2E5A3C]"
                  : "border-[#E5DDD2] bg-[#FFFFFF] text-[#231B15] hover:border-[#7C4A27] hover:text-[#7C4A27]"
              }`}
              aria-label="Copy email address to clipboard"
            >
              {copyState === "copied" ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-1">
            <p className="text-[15px] text-[#231B15]">
              <span
                ref={emailTextRef}
                className="select-all font-mono text-[14px] text-[#231B15] sm:text-[15px]"
              >
                {SITE_CONFIG.email}
              </span>
            </p>
            <p
              role="status"
              aria-live="polite"
              className={`min-h-[20px] text-[13px] ${
                copyState === "error"
                  ? "text-[#991B1B]"
                  : copyState === "copied"
                    ? "text-[#2E5A3C]"
                    : "text-transparent"
              }`}
            >
              {copyState === "copied"
                ? "Email copied to clipboard."
                : copyState === "error"
                  ? "Could not copy automatically. The email address is selected above."
                  : "\u00A0"}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {secondaryLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#625348]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
