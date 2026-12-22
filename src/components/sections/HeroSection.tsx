import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#00C49A]/[0.07] blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#0A2540]/[0.05] blur-[90px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8E2EC] bg-[#F7FAFC] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0A2540]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#00A882]" />
              <span>AI Education &amp; Technology · Since 2017</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-[2.5rem] sm:text-5xl lg:text-[4.15rem] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A2540]"
            >
              Empowering People and Businesses for the{' '}
              <span className="relative inline-block text-[#008F70]">
                AI Era.
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-[6px] rounded-full bg-[#00C49A]/25 -z-10"
                />
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:pb-2"
          >
            <p className="text-base sm:text-lg leading-relaxed text-[#4A5B6E]">
              From professional AI education to future-ready school programs and intelligent
              business solutions, Edapt helps people and organizations turn technology into
              real-world impact.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#113252] transition-all shadow-[0_8px_24px_-6px_rgba(10,37,64,0.3)] hover:translate-y-[-1px]"
              >
                Explore Programs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#introducing-edapt"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD4DF] bg-white px-5 py-3.5 text-sm font-semibold text-[#0A2540] hover:border-[#0A2540] hover:bg-[#F6F8FA] transition-colors"
              >
                Discover Edapt
                <ArrowDownRight className="h-4 w-4 text-[#00A882]" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Hero Visual Composition */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 sm:mt-16"
        >
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#DCE4EC] bg-[#0A2540] shadow-[0_30px_80px_-24px_rgba(10,37,64,0.22)]">
            <motion.div style={{ y: imageY, scale: imageScale }} className="will-change-transform">
              <img
                src="/images/hero-campus.jpg"
                alt="Edapt AI innovation and education environment"
                className="w-full h-[300px] sm:h-[420px] lg:h-[520px] object-cover object-center"
              />
            </motion.div>

            {/* Subtle editorial scrim bottom bar */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#051320]/80 via-[#051320]/25 to-transparent" />

            <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 bg-[#051320] sm:bg-transparent px-5 py-4 sm:px-8 sm:py-6 text-white">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-white/90">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#00C49A]" />
                  Professional AI Cohorts
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#00C49A]/80" />
                  Hello AI K–8 Schools
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#00C49A]/60" />
                  Applied Business Workshops
                </span>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2DD4B0] hover:text-white transition-colors shrink-0"
              >
                Headquartered in Inkel City, Kerala
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
