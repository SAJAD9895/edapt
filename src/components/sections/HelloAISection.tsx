import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Cpu } from 'lucide-react';
import { HELLO_AI } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function HelloAISection() {
  return (
    <section className="relative bg-[#0A2540] text-white py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-[#00C49A]/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            dark
            eyebrow="Hello AI for Schools"
            title="Prepare the Next Generation for an AI-Powered World."
            description={HELLO_AI.description}
          />
          <Reveal delay={0.1}>
            <Link
              to="/hello-ai"
              className="inline-flex items-center gap-2 rounded-full bg-[#00C49A] px-6 py-3 text-sm font-semibold text-[#051320] hover:bg-[#2DD4B0] transition-colors shrink-0"
            >
              Explore Hello AI
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Two Major Offerings Side-by-Side with Rich Photography */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* A. Hello AI Textbooks */}
          <Reveal>
            <div className="h-full rounded-3xl border border-white/12 bg-white/[0.04] overflow-hidden flex flex-col">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-center bg-[#06182B] p-6 sm:p-7 gap-6 border-b border-white/10">
                <div className="sm:col-span-5">
                  <div className="overflow-hidden rounded-xl shadow-[0_20px_40px_-14px_rgba(0,0,0,0.5)] max-w-[190px] mx-auto sm:mx-0">
                    <img
                      src="/images/hello-ai-book.jpg"
                      alt="Hello AI Grade 1 AR-enabled textbook"
                      loading="lazy"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#2DD4B0]">
                    <BookOpen className="h-3.5 w-3.5" />
                    Offering A
                  </div>
                  <h3 className="mt-2.5 text-2xl font-bold text-white">
                    {HELLO_AI.textbooks.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {HELLO_AI.textbooks.subtitle}
                  </p>
                </div>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <ul className="space-y-3 text-sm text-slate-200">
                  {HELLO_AI.textbooks.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#00C49A] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 pt-5 border-t border-white/10">
                  <Link
                    to="/hello-ai"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2DD4B0] hover:text-white transition-colors"
                  >
                    Explore K–8 Curriculum
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* B. Advanced AI and Robotics Labs */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-white/12 bg-white/[0.04] overflow-hidden flex flex-col">
              <div className="relative h-64 sm:h-[268px] overflow-hidden border-b border-white/10">
                <img
                  src="/images/lab-robotics-students.jpg"
                  alt="Students building robotics kits inside a modern school AI lab"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06182B]/85 via-[#06182B]/25 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#2DD4B0]">
                    <Cpu className="h-3.5 w-3.5" />
                    Offering B
                  </div>
                  <h3 className="mt-1.5 text-2xl font-bold text-white">
                    {HELLO_AI.labs.title}
                  </h3>
                </div>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    {HELLO_AI.labs.subtitle}
                  </p>
                  <ul className="space-y-3 text-sm text-slate-200">
                    {HELLO_AI.labs.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4.5 w-4.5 text-[#00C49A] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 pt-5 border-t border-white/10">
                  <Link
                    to="/ai-labs"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2DD4B0] hover:text-white transition-colors"
                  >
                    Explore AI &amp; Robotics Labs
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
