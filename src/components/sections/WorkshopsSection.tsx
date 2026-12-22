import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { WORKSHOPS } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function WorkshopsSection() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Practical AI Workshops"
            title="Learn AI. Apply It. Transform Your Work."
            description="Action-oriented online and offline workshops for professionals, beginners, and business leaders across Kerala and the GCC."
          />
          <Reveal delay={0.1}>
            <Link
              to="/workshops"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors shrink-0"
            >
              View all workshops
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Distinct alternating editorial bands — zero monotonous card repetition */}
        <div className="mt-14 sm:mt-20 divide-y divide-[#E4E9EF] border-y border-[#E4E9EF]">
          {WORKSHOPS.map((ws, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={ws.id} delay={0.05}>
                <article className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden rounded-2xl border border-[#E4E9EF] bg-[#F6F8FA] shadow-[0_12px_36px_-18px_rgba(10,37,64,0.16)] group">
                      <img
                        src={ws.image}
                        alt={ws.title}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center rounded-full bg-[#ECFBF7] px-3 py-1 text-xs font-semibold text-[#008F70]">
                        {ws.mode}
                      </span>
                      <span className="text-xs font-medium text-[#68788A]">{ws.eyebrow}</span>
                    </div>

                    <h3 className="mt-4 text-2xl sm:text-3xl font-bold text-[#0A2540] leading-tight tracking-[-0.025em]">
                      {ws.title}
                    </h3>
                    {ws.malayalamTitle && (
                      <p className="mt-1 text-sm font-medium text-[#008F70]">
                        {ws.malayalamTitle}
                      </p>
                    )}

                    <p className="mt-4 text-base text-[#4A5B6E] leading-relaxed">
                      {ws.shortDesc}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                      {ws.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-[#0A2540]"
                        >
                          <Check className="h-4 w-4 text-[#00A882] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <a
                        href={ws.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
                      >
                        {ws.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <span className="text-xs text-[#68788A]">For {ws.audience}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
