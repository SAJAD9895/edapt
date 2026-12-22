import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { BRAND, STUDENT_PROJECTS, TESTIMONIALS } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Results & Success Stories"
            title="Real Learning. Real Skills. Real Impact."
            description="Authentic reflections from working professionals, graduates, and school principals across Edapt programs — published on Google Reviews, LinkedIn, and Hello AI partner schools."
          />
          <Reveal delay={0.1}>
            <a
              href={BRAND.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors shrink-0"
            >
              Read Google Reviews
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        {/* Interactive Testimonial Carousel */}
        <Reveal delay={0.1} className="mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-[#DCE4EC] bg-[#F6F8FA] p-7 sm:p-11 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-9 min-h-[190px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <Quote className="h-7 w-7 text-[#00C49A]" />
                      <span className="rounded-full bg-white border border-[#DCE4EC] px-3 py-1 text-xs font-semibold text-[#0A2540]">
                        {current.source}
                      </span>
                    </div>
                    <blockquote
                      className="text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.38] text-[#0A2540] font-normal"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      “{current.quote}”
                    </blockquote>
                    <div className="mt-7">
                      <div className="text-base font-bold text-[#0A2540]">{current.name}</div>
                      <div className="text-sm text-[#5A6B7D] mt-0.5">{current.role}</div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#DCE4EC] pt-6 lg:pt-0 lg:pl-8">
                <div className="text-sm font-mono text-[#5A6B7D]">
                  <span className="text-[#0A2540] font-bold">
                    0{index + 1}
                  </span>{' '}
                  / 0{TESTIMONIALS.length}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CBD4DF] bg-white text-[#0A2540] hover:border-[#0A2540] hover:bg-[#0A2540] hover:text-white transition-colors"
                  >
                    <ArrowLeft className="h-4.5 w-4.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CBD4DF] bg-white text-[#0A2540] hover:border-[#0A2540] hover:bg-[#0A2540] hover:text-white transition-colors"
                  >
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div className="hidden lg:flex items-center gap-1.5">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View testimonial from ${t.name}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === index ? 'w-7 bg-[#00C49A]' : 'w-2 bg-[#CBD4DF] hover:bg-[#94A3B8]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Featured Student Project Outcomes (from iitmpravartak.edapt.me) */}
        <div className="mt-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#68788A] mb-6">
              Featured Learner Projects &amp; Outcomes
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDENT_PROJECTS.map((proj, idx) => (
              <Reveal key={proj.name} delay={idx * 0.08}>
                <article className="group h-full overflow-hidden rounded-2xl border border-[#E4E9EF] bg-white flex flex-col hover:border-[#CBD4DF] hover:shadow-[0_14px_34px_-16px_rgba(10,37,64,0.14)] transition-all">
                  <div className="relative h-48 overflow-hidden bg-[#F6F8FA]">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0A2540]/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#2DD4B0]">
                      {proj.metric}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#0A2540]">{proj.title}</h3>
                      <p className="mt-2 text-sm text-[#4A5B6E] leading-relaxed">
                        {proj.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[#F6F8FA] px-2.5 py-0.5 text-[11px] font-medium text-[#4A5B6E]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E4E9EF]">
                      <div className="text-sm font-semibold text-[#0A2540]">{proj.name}</div>
                      <div className="text-xs text-[#68788A]">{proj.role}</div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
