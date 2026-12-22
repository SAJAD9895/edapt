import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, BookOpen } from 'lucide-react';
import { BRAND, HELLO_AI, SCHOOL_FAQS } from '../data/edaptData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FAQAccordion } from '../components/ui/FAQAccordion';
import { FinalCTASection } from '../components/sections/FinalCTASection';

export function HelloAIPage() {
  useEffect(() => {
    document.title = 'Hello AI for Schools — EDAPT';
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Hello AI · K–8 Technology Ecosystem"
        title="Coding Is Not Enough."
        description={HELLO_AI.description}
        image="/images/lab-robotics-students.jpg"
        imageAlt="Students collaborating on robotics in a Hello AI school lab"
      >
        <a
          href={BRAND.whatsappSchoolDemo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
        >
          Schedule a School Demo
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link
          to="/ai-labs"
          className="inline-flex items-center gap-2 rounded-full border border-[#CBD4DF] bg-white px-6 py-3.5 text-sm font-semibold text-[#0A2540] hover:border-[#0A2540] transition-colors"
        >
          Explore AI &amp; Robotics Labs
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      {/* Two Pillars */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-[#0A2540] p-8 flex justify-center">
                <img
                  src="/images/hello-ai-book.jpg"
                  alt="Hello AI Grade 1 AR-enabled textbook"
                  className="w-64 h-auto rounded-xl shadow-2xl"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#008F70]">
                <BookOpen className="h-4 w-4" />
                Curriculum &amp; Textbooks
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#0A2540]">
                {HELLO_AI.textbooks.title}
              </h2>
              <p className="mt-4 text-base text-[#4A5B6E] leading-relaxed">
                {HELLO_AI.textbooks.subtitle}
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#0A2540]">
                {HELLO_AI.textbooks.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#00A882] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Technology Spectrum */}
          <SectionHeading
            eyebrow="Full Spectrum of Technology"
            title="Building Architects, Not Just Passive Tool Users."
            description="Students explore six interconnected foundational domains across the K–8 pathway."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HELLO_AI.techSpectrum.map((tech, idx) => (
              <Reveal key={tech.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#E4E9EF] bg-[#F6F8FA] p-6">
                  <div className="flex items-center justify-between text-xs font-mono text-[#008F70]">
                    <span>0{idx + 1}</span>
                    <Cpu className="h-4 w-4 opacity-70" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0A2540]">{tech.title}</h3>
                  <p className="mt-2 text-sm text-[#4A5B6E] leading-relaxed">{tech.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* School Principal Testimonials */}
      <section className="bg-[#0A2540] text-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Partner School Voices"
            title="The Proof Is in the Partnership."
            description="Feedback from principals leading Hello AI adoption across partner schools."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HELLO_AI.principalTestimonials.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 0.08}>
                <blockquote className="h-full rounded-2xl border border-white/12 bg-white/[0.04] p-7 flex flex-col justify-between">
                  <p
                    className="text-base leading-relaxed text-slate-200 italic"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    “{t.quote}”
                  </p>
                  <footer className="mt-6 pt-4 border-t border-white/10">
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-xs text-[#2DD4B0] mt-0.5">{t.role}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{t.school}</div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="School FAQs"
            title="Questions from Educators & Principals."
          />
          <div className="mt-12">
            <FAQAccordion items={SCHOOL_FAQS} />
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
