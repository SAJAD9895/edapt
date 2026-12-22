import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { IITM_PROGRAM, STUDENT_PROJECTS } from '../data/edaptData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FinalCTASection } from '../components/sections/FinalCTASection';

export function ProgramsPage() {
  useEffect(() => {
    document.title = 'Professional AI Programs — EDAPT';
  }, []);

  return (
    <>
      <PageHero
        dark
        eyebrow="Exclusive Partnership in Kerala · IIT Madras Pravartak"
        title={IITM_PROGRAM.title}
        description="A 10-week, beginner-friendly, live hands-on program designed to take professionals from AI foundations to building workflow automation, RAG assistants, AI media engines, and autonomous agents — without coding."
        image="/images/moments-1.jpg"
        imageAlt="IIT Madras Pravartak immersion cohort session"
      >
        <a
          href={IITM_PROGRAM.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#00C49A] px-6 py-3.5 text-sm font-semibold text-[#051320] hover:bg-[#2DD4B0] transition-colors"
        >
          Visit IITM Program Page
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href="#curriculum"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
        >
          Explore 4-Module Curriculum
        </a>
      </PageHero>

      {/* Program Highlights Bar */}
      <section className="bg-white border-b border-[#E4E9EF] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Duration', value: '10 Weeks' },
              { label: 'Learning Format', value: 'Live Hands-On' },
              { label: 'Weekly Commitment', value: '5–8 Hours' },
              { label: 'Coding Prerequisite', value: 'None Required' },
            ].map((item) => (
              <div key={item.label} className="border-l-2 border-[#00C49A] pl-4">
                <div className="text-xs font-medium uppercase tracking-[0.1em] text-[#68788A]">
                  {item.label}
                </div>
                <div className="mt-1 text-xl font-bold text-[#0A2540]">{item.value}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-[#68788A] max-w-4xl leading-relaxed">
            {IITM_PROGRAM.disclaimer}
          </p>
        </div>
      </section>

      {/* Certificate + Highlights */}
      <section className="bg-[#F6F8FA] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#DCE4EC] bg-white p-5 sm:p-8 shadow-[0_18px_45px_-20px_rgba(10,37,64,0.14)]">
                <img
                  src="/images/iitm-certificate.png"
                  alt="Sample IITM Pravartak and Edapt completion certificate"
                  className="w-full h-auto object-contain"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Why This Program"
                title="Built Around Doing, Not Passive Watching."
                description="Every week combines live mentor guidance, structured hands-on labs, portfolio reviews, and an optional 1-day campus immersion at IIT Madras Research Park."
              />
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {IITM_PROGRAM.highlights.map((h) => (
                  <div key={h.title} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#00A882] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0A2540]">{h.title}</div>
                      <p className="text-xs text-[#5A6B7D] mt-0.5">{h.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Module Practical Curriculum */}
      <section id="curriculum" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Curriculum Architecture"
            title="4-Module Practical Curriculum."
            description="Structured to progress smoothly from everyday AI fluency to deploying real agents, RAG assistants, and no-code digital products."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7">
            {IITM_PROGRAM.modules.map((mod, idx) => (
              <Reveal key={mod.number} delay={idx * 0.07}>
                <div className="h-full rounded-3xl border border-[#E4E9EF] bg-[#F6F8FA] p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#008F70]">
                        Module {mod.number}
                      </span>
                      <Layers className="h-4 w-4 text-[#94A3B8]" />
                    </div>
                    <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#0A2540] leading-snug">
                      {mod.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A5B6E] leading-relaxed">{mod.summary}</p>
                    <ul className="mt-5 space-y-2.5 text-sm text-[#0A2540]">
                      {mod.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00C49A] mt-2 shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-5 border-t border-[#DCE4EC]">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#68788A]">
                      Key Deliverable
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0A2540]">
                      {mod.deliverable}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 12 Skills & Tools Ecosystem */}
          <div className="mt-16 rounded-3xl border border-[#E4E9EF] bg-[#0A2540] p-8 sm:p-10 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4B0]">
                  <Sparkles className="h-3.5 w-3.5" />
                  12 Real-World Skills
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {IITM_PROGRAM.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4B0]">
                  Platforms &amp; Tools Explored
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {IITM_PROGRAM.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-[#00C49A]/15 border border-[#00C49A]/30 px-3.5 py-1.5 text-xs font-medium text-[#CCF5EB]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Immersion & Outcomes */}
      <section className="bg-[#F6F8FA] py-20 sm:py-28 border-t border-[#E4E9EF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Learner Outcomes"
            title="Real Projects Built by Graduates."
            description="Sample capstone outcomes featured on the official IIT Madras Pravartak Edapt program portal."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDENT_PROJECTS.map((proj) => (
              <div
                key={proj.name}
                className="overflow-hidden rounded-2xl border border-[#E4E9EF] bg-white"
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
                <div className="p-6">
                  <span className="text-xs font-semibold text-[#008F70]">{proj.metric}</span>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0A2540]">{proj.title}</h3>
                  <p className="mt-2 text-sm text-[#4A5B6E]">{proj.description}</p>
                  <div className="mt-4 pt-3 border-t border-[#E4E9EF] text-xs text-[#68788A]">
                    <span className="font-semibold text-[#0A2540]">{proj.name}</span> · {proj.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
