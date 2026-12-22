import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_AREAS } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function MissionSection() {
  const [professionals, schools, workshops] = BUSINESS_AREAS;

  return (
    <section id="introducing-edapt" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Introducing Edapt"
            title="Building the Future Through AI Education."
            description="Edapt bridges foundational literacy, professional mastery, and institutional transformation. We design practical learning systems that help individuals, schools, and enterprises move confidently into the AI era."
          />
          <Reveal delay={0.12}>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors shrink-0"
            >
              Read our story since 2017
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Three DISTINCT visual compositions (not repetitive uniform cards) */}
        <div className="mt-14 sm:mt-20 space-y-6 lg:space-y-8">
          {/* Pillar 01: Full-width editorial horizontal feature */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-[#E4E9EF] bg-[#F6F8FA]">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#009976]">
                    <span>{professionals.tag}</span>
                    <span className="text-[#94A3B8] font-mono">{professionals.index}</span>
                  </div>
                  <h3 className="mt-5 text-2xl sm:text-3xl font-bold text-[#0A2540] tracking-[-0.025em]">
                    {professionals.title}
                  </h3>
                  <p className="mt-4 text-base text-[#4A5B6E] leading-relaxed">
                    {professionals.description}
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-[#DCE4EC] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#68788A]">
                    Live Cohorts · Automation · Agent Engineering · RAG
                  </span>
                  <Link
                    to={professionals.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors"
                  >
                    {professionals.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] overflow-hidden">
                <img
                  src={professionals.image}
                  alt={professionals.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>

          {/* Pillars 02 & 03: Asymmetric 7 / 5 split with contrasting visual treatments */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Pillar 02: Image-top light editorial panel */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="group h-full overflow-hidden rounded-3xl border border-[#E4E9EF] bg-white flex flex-col">
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={schools.image}
                    alt={schools.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex-1 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#009976]">
                      <span>{schools.tag}</span>
                      <span className="text-[#94A3B8] font-mono">{schools.index}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-[#0A2540] tracking-[-0.025em]">
                      {schools.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#4A5B6E] leading-relaxed">
                      {schools.description}
                    </p>
                  </div>
                  <div className="mt-7 flex items-center gap-5">
                    <Link
                      to={schools.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors"
                    >
                      {schools.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/ai-labs"
                      className="text-sm font-medium text-[#68788A] hover:text-[#0A2540] transition-colors"
                    >
                      AI &amp; Robotics Labs →
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Pillar 03: Deep navy high-contrast executive panel */}
            <Reveal delay={0.14} className="lg:col-span-5">
              <div className="group h-full overflow-hidden rounded-3xl bg-[#0A2540] text-white flex flex-col justify-between p-7 sm:p-9 relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-56 w-56 rounded-full bg-[#00C49A]/15 blur-3xl"
                />
                <div className="relative">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4B0]">
                    <span>{workshops.tag}</span>
                    <span className="text-white/40 font-mono">{workshops.index}</span>
                  </div>
                  <h3 className="mt-5 text-2xl sm:text-[1.7rem] font-bold leading-tight tracking-[-0.025em]">
                    {workshops.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {workshops.description}
                  </p>
                  <div className="mt-6 space-y-2.5 text-sm text-slate-200 border-t border-white/12 pt-5">
                    <div className="flex items-center justify-between">
                      <span>Claude AI Mastery</span>
                      <span className="text-xs text-[#2DD4B0] font-medium">Live Online</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Ellarkkum AI (Malayalam)</span>
                      <span className="text-xs text-[#2DD4B0] font-medium">10 Live Classes</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>The AI Office</span>
                      <span className="text-xs text-[#2DD4B0] font-medium">Kerala &amp; GCC</span>
                    </div>
                  </div>
                </div>
                <div className="relative mt-8">
                  <Link
                    to={workshops.href}
                    className="inline-flex items-center gap-2 rounded-full bg-[#00C49A] px-5 py-2.5 text-sm font-semibold text-[#051320] hover:bg-[#2DD4B0] transition-colors"
                  >
                    {workshops.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
