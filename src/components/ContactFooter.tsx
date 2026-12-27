import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EditorialReveal } from './MotionPrimitives';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <>
      <section
        id="kontakt"
        aria-labelledby="kontakt-heading"
        className="border-t border-[#E3E1DA] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
          <EditorialReveal className="max-w-2xl">
            <p className="text-xs text-[#6E7278]">
              <span className="mr-2 font-[var(--font-mono)] tabular-nums">
                {PROFILE.contact.index}.
              </span>
              {PROFILE.location}
            </p>

            <h2
              id="kontakt-heading"
              className="mt-3 text-balance font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[#141618] sm:text-3xl lg:text-[34px]"
            >
              {PROFILE.contact.heading}
            </h2>

            <p className="mt-3.5 max-w-[56ch] text-[15px] leading-relaxed text-[#4D5156]">
              {PROFILE.contact.subcopy}
            </p>

            {/* Visual hierarchy: Primary (Open mail), Secondary (Copy mail), Tertiary (LinkedIn) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md bg-[#141618] px-5 text-sm font-medium text-[#F8F7F4] transition-colors duration-150 hover:bg-[#2B2F34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {PROFILE.contact.sendEmailLabel}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#D8D5CC] bg-transparent px-4 text-sm font-medium text-[#141618] transition-colors duration-150 hover:border-[#141618] hover:bg-[#F2F0EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#141618]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-[#6E7278]" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? PROFILE.contact.copiedEmailLabel
                    : PROFILE.contact.copyEmailLabel}
                </span>
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 text-sm font-medium text-[#55595F] transition-colors duration-150 hover:bg-[#F2F0EB] hover:text-[#141618] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618]"
              >
                {PROFILE.contact.linkedinLabel}
                <ArrowUpRight
                  className="h-4 w-4 text-[#6E7278]"
                  aria-hidden="true"
                />
              </a>
            </div>

            <p className="mt-3.5 font-[var(--font-mono)] text-xs text-[#6E7278]">
              {PROFILE.email}
            </p>

            <span className="sr-only" aria-live="polite">
              {copied ? PROFILE.contact.copiedEmailLabel : ''}
            </span>
          </EditorialReveal>
        </div>
      </section>

      {/* Minimal single-row footer */}
      <footer className="border-t border-[#E3E1DA] py-7">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-6 text-xs text-[#6E7278] lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#141618]">
              {PROFILE.contact.copyright}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[#4D5156] transition-colors hover:text-[#141618] focus-visible:outline-none focus-visible:underline"
          >
            {PROFILE.contact.backToTop}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
