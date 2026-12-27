import { PROFILE } from '../data/profile';
import { EditorialReveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section
      id="om-mig"
      aria-labelledby="om-mig-heading"
      className="border-t border-[#E3E1DA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        {/* 2-column editorial story layout */}
        <EditorialReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="om-mig-heading"
              className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[#141618] sm:text-3xl"
            >
              <span className="mr-2.5 font-[var(--font-mono)] text-base font-normal text-[#6E7278] tabular-nums">
                {PROFILE.about.index}.
              </span>
              {PROFILE.about.heading}
            </h2>

            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-[#6E7278]">
              {PROFILE.about.marginalNote}
            </p>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {PROFILE.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`max-w-[64ch] leading-[1.72] ${
                  idx === 0
                    ? 'text-base text-[#141618] sm:text-[17px]'
                    : 'text-[15px] text-[#4D5156] sm:text-base'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </EditorialReveal>

        {/* 3 clean editorial pillars */}
        <StaggerGroup
          stagger={0.07}
          className="mt-14 grid grid-cols-1 divide-y divide-[#E3E1DA] border-y border-[#E3E1DA] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {PROFILE.about.pillars.map((pillar, idx) => (
            <StaggerItem
              key={pillar.number}
              className={`py-7 md:px-7 ${idx === 0 ? 'md:pl-0' : ''} ${
                idx === PROFILE.about.pillars.length - 1 ? 'md:pr-0' : ''
              }`}
            >
              <span className="font-[var(--font-mono)] text-xs text-[#6E7278] tabular-nums">
                {pillar.number}
              </span>
              <h3 className="mt-2.5 font-[var(--font-display)] text-base font-semibold tracking-tight text-[#141618]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4D5156]">
                {pillar.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
