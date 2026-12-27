import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EDITORIAL_EASE, EditorialReveal } from './MotionPrimitives';

export interface HeroSectionProps {
  /**
   * Portrait asset (black-on-white line-art) blended seamlessly into #F8F7F4 via mix-blend-multiply.
   */
  portraitSrc?: string;
}

function PortraitFallbackSvg() {
  return (
    <svg
      viewBox="0 0 360 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={PROFILE.portraitAlt}
      className="h-full w-full text-[#141618]"
    >
      <path
        d="M52 418C58 348 84 310 124 294C138 288 154 282 180 282C206 282 222 288 236 294C276 310 302 348 308 418"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M116 292C102 268 106 244 128 234M244 292C258 268 254 244 232 234"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M126 294L154 416M234 294L206 416"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M150 248V286M210 248V286"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M128 154C128 106 148 80 180 80C212 80 232 106 232 154C232 204 210 246 180 246C150 246 128 204 128 154Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="136"
        y="148"
        width="38"
        height="26"
        rx="7"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="186"
        y="148"
        width="38"
        height="26"
        rx="7"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M174 159H186M128 158H136M224 158H232"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="155" cy="161" r="2.4" fill="currentColor" />
      <circle cx="205" cy="161" r="2.4" fill="currentColor" />
      <path
        d="M162 212C172 220 188 220 198 212"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroSection({
  portraitSrc = PROFILE.portraitSrc,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial typography column */}
          <div className="lg:col-span-7">
            <EditorialReveal immediate y={10}>
              <p className="text-xs text-[#6E7278]">{PROFILE.hero.kicker}</p>

              <h1
                id="hero-heading"
                className="mt-5 text-balance font-[var(--font-display)] text-[clamp(2.35rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#141618]"
              >
                {PROFILE.hero.headline}
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-[1.68] text-[#4D5156] sm:text-[17px]">
                {PROFILE.hero.subcopy}
              </p>

              {/* Primary scroll action */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#om-mig"
                  className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#141618] px-5 text-sm font-medium text-[#F8F7F4] transition-colors duration-150 hover:bg-[#2B2F34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141618] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
                >
                  {PROFILE.hero.primaryAction}
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </EditorialReveal>
          </div>

          {/* Right monochrome line-art portrait + handwritten annotation */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto flex w-full max-w-[330px] flex-col items-center sm:max-w-[360px] lg:max-w-[380px]">
              {/* Crisp handwritten label + small curved arrow */}
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.16,
                  ease: EDITORIAL_EASE,
                }}
                className="pointer-events-none relative z-10 -mb-6 self-start pl-1 sm:-mb-7 sm:pl-2"
              >
                <span className="block -rotate-3 font-[var(--font-hand)] text-[23px] leading-none text-[#141618] sm:text-[26px]">
                  {PROFILE.hero.portraitAnnotation}
                </span>
                <svg
                  width="54"
                  height="32"
                  viewBox="0 0 54 32"
                  fill="none"
                  aria-hidden="true"
                  className="ml-12 mt-0.5 text-[#141618]/80"
                >
                  <path
                    d="M4 3C14 14 28 21 48 23"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M41 18L49 23.2L42.2 28.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>

              {/* Frameless portrait blended seamlessly into #F8F7F4 */}
              <motion.div
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.985 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="relative aspect-[3/4] w-full select-none overflow-hidden"
              >
                {portraitSrc && !imageError ? (
                  <img
                    src={portraitSrc}
                    alt={PROFILE.portraitAlt}
                    onError={() => setImageError(true)}
                    className="block h-full w-full object-contain object-bottom mix-blend-multiply [mask-image:radial-gradient(ellipse_78%_84%_at_50%_46%,black_74%,transparent_100%)]"
                  />
                ) : (
                  <PortraitFallbackSvg />
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
