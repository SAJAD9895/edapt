import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, ShieldCheck, Wrench } from 'lucide-react';
import { BRAND, HELLO_AI } from '../data/edaptData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AILabsShowcaseSection } from '../components/sections/AILabsShowcaseSection';
import { FinalCTASection } from '../components/sections/FinalCTASection';

export function AILabsPage() {
  useEffect(() => {
    document.title = 'AI & Robotics Labs — EDAPT';
  }, []);

  return (
    <>
      <PageHero
        dark
        eyebrow="Turnkey School Infrastructure"
        title="Advanced AI & Robotics Labs."
        description="Modern, fully equipped AI and robotics learning spaces designed, installed, and supported end-to-end by Edapt — bringing hardware, software, and educator training together under one roof."
        image="/images/lab-computer-modern.jpg"
        imageAlt="Modern school AI computing laboratory"
      >
        <a
          href={BRAND.whatsappSchoolDemo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#00C49A] px-6 py-3.5 text-sm font-semibold text-[#051320] hover:bg-[#2DD4B0] transition-colors"
        >
          Schedule a Lab Consultation
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link
          to="/hello-ai"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
        >
          Hello AI Curriculum
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      {/* End-to-End Delivery Model */}
      <section className="bg-[#F6F8FA] py-20 sm:py-28 border-b border-[#E4E9EF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="End-to-End Delivery"
            title="From Blueprint to Active Learning Environment."
            description="Every installation is customized to your school’s space, grade levels, and budget."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: Cpu,
                title: 'Hardware & Software Setup',
                text: 'Curated robotics kits, IoT sensors, 3D printing benches, VR/AR modules, and AI-ready software environments configured for classroom reliability.',
              },
              {
                icon: Wrench,
                title: 'Installation & Configuration',
                text: 'Professional on-site setup, workstation layout planning, safety checks, and integration with the Hello AI curriculum and LMS.',
              },
              {
                icon: ShieldCheck,
                title: 'Training & Ongoing Support',
                text: 'Dedicated faculty onboarding, continuous technical support, maintenance guidance, and TechFest frameworks to keep labs thriving.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl border border-[#E4E9EF] bg-white p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFBF7] text-[#008F70]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#0A2540]">{item.title}</h3>
                    <p className="mt-3 text-sm text-[#4A5B6E] leading-relaxed">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.15} className="mt-12 rounded-2xl border border-[#DCE4EC] bg-white p-7 sm:p-9">
            <h3 className="text-lg font-bold text-[#0A2540] mb-5">Included Lab Capabilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {HELLO_AI.labs.features.map((f) => (
                <div key={f} className="flex items-start gap-2.5 text-sm text-[#0A2540]">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#00A882] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <AILabsShowcaseSection />

      <FinalCTASection />
    </>
  );
}
