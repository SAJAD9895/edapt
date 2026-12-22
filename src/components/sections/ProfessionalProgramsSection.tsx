import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Database,
  Layers,
  Sparkles,
  Users,
  Video,
  Workflow,
  Award,
} from 'lucide-react';
import { IITM_PROGRAM } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const HIGHLIGHT_ICONS = [
  Sparkles,
  CheckCircle2,
  Users,
  Workflow,
  Bot,
  Database,
  Video,
  Award,
];

export function ProfessionalProgramsSection() {
  return (
    <section className="relative bg-[#F6F8FA] py-20 sm:py-28 lg:py-32 border-y border-[#E4E9EF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Overview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Flagship Professional Program"
              title="Build Skills That Move You Forward."
              description="Designed for working professionals, founders, and career builders ready to move past casual prompting into practical AI systems."
            />

            <Reveal delay={0.12} className="mt-8">
              <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 shadow-[0_8px_30px_-14px_rgba(10,37,64,0.08)]">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#009976]">
                  {IITM_PROGRAM.partner}
                </p>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#0A2540] leading-snug">
                  {IITM_PROGRAM.title}
                </h3>

                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#E4E9EF] py-4 text-left">
                  <div>
                    <div className="text-xs text-[#68788A]">Duration</div>
                    <div className="text-sm font-bold text-[#0A2540] mt-0.5">
                      {IITM_PROGRAM.duration}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#68788A]">Format</div>
                    <div className="text-sm font-bold text-[#0A2540] mt-0.5">Live Online</div>
                  </div>
                  <div>
                    <div className="text-xs text-[#68788A]">Weekly</div>
                    <div className="text-sm font-bold text-[#0A2540] mt-0.5">5–8 hrs</div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={IITM_PROGRAM.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-5 py-3 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
                  >
                    Explore IITM Programs
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    to="/programs"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD4DF] px-5 py-3 text-sm font-semibold text-[#0A2540] hover:bg-[#F6F8FA] transition-colors"
                  >
                    View Curriculum
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-[#68788A]">
                  {IITM_PROGRAM.disclaimer}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Feature Visual + Structured Highlights */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-[#DCE4EC] bg-white p-4 sm:p-6 shadow-[0_16px_45px_-20px_rgba(10,37,64,0.12)]">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-7 overflow-hidden rounded-2xl bg-[#F6F8FA] border border-[#E4E9EF]">
                    <img
                      src="/images/iitm-certificate.png"
                      alt="Sample IITM Pravartak and Edapt program certificate mockup"
                      loading="lazy"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="sm:col-span-5 space-y-3 px-1">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFBF7] px-3 py-1 text-xs font-semibold text-[#008F70]">
                      <Layers className="h-3.5 w-3.5" />
                      Sample Certificate
                    </div>
                    <h4 className="text-lg font-bold text-[#0A2540] leading-snug">
                      Mentor-guided builds &amp; portfolio-ready outcomes.
                    </h4>
                    <p className="text-sm text-[#4A5B6E] leading-relaxed">
                      Every learner completes evaluated capstone projects spanning workflow
                      automation, RAG assistants, AI media pipelines, or no-code products.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {IITM_PROGRAM.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <Reveal key={item.title} delay={0.05 * idx}>
                    <div className="flex items-start gap-3.5 rounded-2xl border border-[#E4E9EF]/90 bg-white/80 p-4.5 hover:bg-white hover:border-[#CBD4DF] transition-colors h-full">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFBF7] text-[#008F70]">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#0A2540]">{item.title}</h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#5A6B7D] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#68788A] mr-2">
                  Core Tools Covered:
                </span>
                {IITM_PROGRAM.tools.slice(0, 10).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#DCE4EC] bg-white px-3 py-1 text-xs font-medium text-[#0A2540]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
