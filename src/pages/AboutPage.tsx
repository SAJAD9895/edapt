import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Briefcase, Compass, MapPin, Target } from 'lucide-react';
import { BOOK, BRAND, CAREERS } from '../data/edaptData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { StatsSection } from '../components/sections/StatsSection';
import { FinalCTASection } from '../components/sections/FinalCTASection';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — EDAPT';
  }, []);

  return (
    <>
      <PageHero
        eyebrow="About Edapt"
        title="An AI Education & Technology Company Built for Real-World Impact."
        description="Founded in 2017 and headquartered at AI International College in Inkel City, Malappuram, Kerala, Edapt builds practical AI learning programs, K–8 school ecosystems, and enterprise workshops across India and the GCC."
        image="/images/hero-campus.jpg"
        imageAlt="Modern Edapt collaboration studio"
      >
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
        >
          Explore Programs
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-[#CBD4DF] bg-white px-6 py-3 text-sm font-semibold text-[#0A2540] hover:border-[#0A2540] transition-colors"
        >
          Contact Our Team
        </Link>
      </PageHero>

      <StatsSection />

      {/* Mission & Approach */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Philosophy"
                title="Clarity Over Hype. Capability Over Theory."
                description="Technology changes rapidly, yet most education stays stuck in outdated syllabi or passive videos. Edapt translates emerging AI breakthroughs into structured, hands-on learning systems people can apply immediately."
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: Target,
                  title: 'Applied by Design',
                  text: 'Every program, workshop, and lab is anchored in building tangible workflows, real projects, and verifiable outcomes.',
                },
                {
                  icon: Compass,
                  title: 'Accessible Across Stages',
                  text: 'From K–8 learners in Hello AI classrooms to working professionals and business leaders in Kerala and the GCC.',
                },
                {
                  icon: MapPin,
                  title: 'Rooted in Kerala, Connected Globally',
                  text: 'Operating from Malappuram with live cohorts reaching India, UAE, Saudi Arabia, Qatar, and beyond.',
                },
                {
                  icon: Briefcase,
                  title: 'Trusted Partnerships',
                  text: 'Exclusive program partner of IIT Madras Pravartak in Kerala, alongside partner schools implementing Hello AI.',
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.title} delay={idx * 0.07}>
                    <div className="h-full rounded-2xl border border-[#E4E9EF] bg-[#F6F8FA] p-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFBF7] text-[#008F70]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-[#0A2540]">{card.title}</h3>
                      <p className="mt-2 text-sm text-[#4A5B6E] leading-relaxed">{card.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Book */}
      <section className="bg-[#F7F6F2] py-20 sm:py-28 border-y border-[#E6E3DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#DFDCD2] bg-white p-6">
                <img
                  src="/images/age-of-intelligence.png"
                  alt="The Age of Intelligence by Umer Abdussalam"
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008F70]">
                Founder &amp; Leadership
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#0A2540]">
                {BOOK.author}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#5A6B7D]">{BOOK.authorRole}</p>
              <p className="mt-5 text-base sm:text-lg text-[#4A5B6E] leading-relaxed">
                {BOOK.authorBio}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={BOOK.buyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
                >
                  Explore {BOOK.title}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://www.youtube.com/@UmerAbdussalam"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD4DF] bg-white px-6 py-3 text-sm font-semibold text-[#0A2540] hover:border-[#0A2540] transition-colors"
                >
                  YouTube Channel
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Open Roles (Verified from edapt.me/edapt-careers) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Careers"
              title="Join the Team Building the Future of Learning."
              description="Current openings published on the official Edapt Careers portal in Malappuram, Kerala."
            />
            <a
              href={BRAND.careersUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] hover:text-[#009976] shrink-0"
            >
              View Edapt Careers
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {CAREERS.map((role, idx) => (
              <Reveal key={role.title} delay={idx * 0.06}>
                <a
                  href={BRAND.careersUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-2xl border border-[#E4E9EF] bg-[#F6F8FA] p-6 hover:bg-white hover:border-[#00C49A] transition-all"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-[#ECFBF7] px-3 py-1 text-xs font-semibold text-[#008F70]">
                      {role.type}
                    </span>
                    <span className="text-xs text-[#68788A]">{role.location}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0A2540] group-hover:text-[#008F70] transition-colors flex items-center justify-between">
                    {role.title}
                    <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5B6E] leading-relaxed">{role.summary}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
