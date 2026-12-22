import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { LAB_GALLERY } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function AILabsShowcaseSection() {
  const [selected, setSelected] = useState<(typeof LAB_GALLERY)[number] | null>(null);

  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="AI Labs Visual Showcase"
            title="Spaces Engineered for Curiosity and Real Creation."
            description="Modern computing laboratories, robotics workbenches, 3D prototyping stations, and collaborative environments installed and supported end-to-end by Edapt."
          />
          <Reveal delay={0.1}>
            <Link
              to="/ai-labs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors shrink-0"
            >
              View full AI Labs showcase
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetric editorial masonry-style grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {LAB_GALLERY.map((item, idx) => {
            const spans = [
              'md:col-span-7 md:row-span-2',
              'md:col-span-5',
              'md:col-span-5',
              'md:col-span-4',
              'md:col-span-4',
              'md:col-span-4',
            ];
            const heights = [
              'h-72 sm:h-80 md:h-full md:min-h-[460px]',
              'h-60 sm:h-[222px]',
              'h-60 sm:h-[222px]',
              'h-64',
              'h-64',
              'h-64',
            ];
            return (
              <Reveal key={item.title} delay={idx * 0.05} className={spans[idx]}>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`group relative block w-full overflow-hidden rounded-2xl border border-[#E4E9EF] bg-[#0A2540] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C49A] ${heights[idx]}`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051320]/85 via-[#051320]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2DD4B0]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 text-base sm:text-lg font-bold leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#051320]/85 backdrop-blur-md p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-[#0A2540] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#051320]/70 text-white hover:bg-[#051320] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.src}
                alt={selected.title}
                className="w-full max-h-[70vh] object-contain bg-[#051320]"
              />
              <div className="p-5 sm:p-6 text-white border-t border-white/10">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2DD4B0]">
                  {selected.category}
                </span>
                <h3 className="mt-1 text-xl font-bold">{selected.title}</h3>
                <p className="mt-1.5 text-sm text-slate-300">{selected.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
