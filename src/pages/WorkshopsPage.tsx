import { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND, WORKSHOP_FAQS, WORKSHOPS } from '../data/edaptData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FAQAccordion } from '../components/ui/FAQAccordion';
import { FinalCTASection } from '../components/sections/FinalCTASection';

type Filter = 'All' | 'Online' | 'Offline';

export function WorkshopsPage() {
  const [filter, setFilter] = useState<Filter>('All');

  useEffect(() => {
    document.title = 'Practical AI Workshops — EDAPT';
  }, []);

  const filtered =
    filter === 'All' ? WORKSHOPS : WORKSHOPS.filter((w) => w.mode === filter);

  return (
    <>
      <PageHero
        eyebrow="Practical AI Education"
        title="Online & Offline AI Workshops."
        description="Hands-on workshops designed for professionals, beginners, and business owners across Kerala and GCC hubs — covering Claude AI workflows, AI fundamentals in Malayalam, and practical business automation systems."
        image="/images/claude-workshop.png"
        imageAlt="Edapt Claude AI Mastery Workshop"
      >
        <a
          href={BRAND.whatsappSupport}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
        >
          Ask About Next Cohort
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Workshop Catalog"
              title="Learn AI. Apply It. Transform Your Work."
              description="Filter by learning format. Visit any workshop’s official page for current cohort availability and registration."
            />

            <div className="inline-flex items-center rounded-full border border-[#DCE4EC] bg-[#F6F8FA] p-1 self-start sm:self-auto">
              {(['All', 'Online', 'Offline'] as Filter[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    filter === tab
                      ? 'bg-[#0A2540] text-white shadow-sm'
                      : 'text-[#4A5B6E] hover:text-[#0A2540]'
                  }`}
                >
                  {tab === 'All' ? 'All Workshops' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 space-y-10">
            {filtered.map((ws) => (
              <Reveal key={ws.id}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-[#E4E9EF] bg-[#F6F8FA] p-5 sm:p-8">
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-2xl border border-[#DCE4EC] bg-white">
                      <img
                        src={ws.image}
                        alt={ws.title}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#ECFBF7] border border-[#00C49A]/30 px-3 py-1 text-xs font-semibold text-[#008F70]">
                        {ws.mode}
                      </span>
                      <span className="text-xs font-medium text-[#68788A]">{ws.eyebrow}</span>
                    </div>
                    <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-[#0A2540]">
                      {ws.title}
                    </h2>
                    {ws.malayalamTitle && (
                      <p className="mt-1 text-sm font-medium text-[#008F70]">
                        {ws.malayalamTitle}
                      </p>
                    )}
                    <p className="mt-4 text-base text-[#4A5B6E] leading-relaxed">
                      {ws.shortDesc}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-[#0A2540]">
                      {ws.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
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
                        className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
                      >
                        {ws.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <span className="text-xs text-[#68788A]">Best for: {ws.audience}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FA] py-20 sm:py-28 border-t border-[#E4E9EF]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Workshop FAQs"
            title="Everything You Need to Know."
          />
          <div className="mt-12">
            <FAQAccordion items={WORKSHOP_FAQS} />
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
