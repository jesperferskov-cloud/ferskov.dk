import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { EDITORIAL_EASE, EditorialReveal } from './MotionPrimitives';

export function VerticalTimeline() {
  const timelineContainerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="erfaring"
      aria-labelledby="erfaring-heading"
      className="border-t border-[#E3E1DA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Sticky editorial section heading */}
          <div className="lg:col-span-4">
            <EditorialReveal className="lg:sticky lg:top-24">
              <h2
                id="erfaring-heading"
                className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[#141618] sm:text-3xl"
              >
                <span className="mr-2.5 font-[var(--font-mono)] text-base font-normal text-[#6E7278] tabular-nums">
                  {PROFILE.experience.index}.
                </span>
                {PROFILE.experience.heading}
              </h2>

              <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[#55595F]">
                {PROFILE.experience.intro}
              </p>
            </EditorialReveal>
          </div>

          {/* Right column: Vertical editorial timeline */}
          <div className="lg:col-span-8">
            <div ref={timelineContainerRef} className="relative pl-7 sm:pl-9">
              {/* Background hairline spine */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[5px] w-px bg-[#DFDDD5]"
              />

              {/* Scroll-animated ink progress line (GPU scaleY only) */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: smoothScaleY }}
                  className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-[#141618]"
                />
              )}

              <ol className="divide-y divide-[#E8E6DF]">
                {PROFILE.experience.items.map((item, idx) => (
                  <li
                    key={item.id}
                    className={`relative ${
                      idx === 0 ? 'pb-8' : 'py-8'
                    } ${idx === PROFILE.experience.items.length - 1 ? 'pb-2' : ''}`}
                  >
                    {/* Subtle animated dot marker */}
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReduced
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0.35, scale: 0.75 }
                      }
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.45 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className={`absolute -left-7 sm:-left-9 ${
                        idx === 0 ? 'top-1.5' : 'top-9.5'
                      } flex h-[11px] w-[11px] items-center justify-center rounded-full border bg-[#F8F7F4] ${
                        item.kind === 'education'
                          ? 'border-[#6E7278]'
                          : 'border-[#141618]'
                      }`}
                    >
                      <span
                        className={`h-[5px] w-[5px] rounded-full ${
                          item.kind === 'education'
                            ? 'bg-transparent'
                            : 'bg-[#141618]'
                        }`}
                      />
                    </motion.span>

                    <motion.article
                      initial={
                        prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                      className="grid grid-cols-1 gap-1.5 sm:grid-cols-12 sm:gap-5"
                    >
                      <div className="sm:col-span-3">
                        <time className="font-[var(--font-mono)] text-xs text-[#6E7278] tabular-nums">
                          {item.period}
                        </time>
                      </div>

                      <div className="sm:col-span-9">
                        <h3 className="font-[var(--font-display)] text-base font-semibold leading-snug tracking-tight text-[#141618]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#6E7278]">
                          {item.organization}
                        </p>
                      </div>
                    </motion.article>
                  </li>
                ))}
              </ol>
            </div>

            {/* Quiet, compact courses & volunteer note */}
            <EditorialReveal className="mt-10 border-t border-[#E3E1DA] pt-6">
              <p className="max-w-[66ch] text-sm leading-relaxed text-[#55595F]">
                {PROFILE.experience.additionalNote}
              </p>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
