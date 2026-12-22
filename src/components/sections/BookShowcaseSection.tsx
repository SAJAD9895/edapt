import { ArrowUpRight, BookOpenCheck } from 'lucide-react';
import { BOOK } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';

export function BookShowcaseSection() {
  return (
    <section className="relative bg-[#F7F6F2] py-20 sm:py-28 lg:py-32 border-y border-[#E6E3DA] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Book Visual */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-[#0A2540]/[0.07] blur-3xl"
              />
              <img
                src={BOOK.coverImage}
                alt={`${BOOK.title} book cover by ${BOOK.author}`}
                loading="lazy"
                className="relative w-full h-auto drop-shadow-[0_32px_45px_rgba(10,37,64,0.18)]"
              />
            </div>
          </Reveal>

          {/* Editorial Typography Spread */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#008F70]">
                <BookOpenCheck className="h-3.5 w-3.5" />
                <span>Featured Publication</span>
              </div>

              <h2
                className="mt-5 text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#0A2540] leading-[1.06] tracking-[-0.02em]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {BOOK.title}
              </h2>
              <p
                className="mt-3 text-xl sm:text-2xl italic text-[#3F5164]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {BOOK.subtitle}
              </p>

              <p className="mt-6 text-base sm:text-lg text-[#4A5B6E] leading-relaxed max-w-2xl">
                {BOOK.intro}
              </p>

              <div className="mt-8 border-t border-[#DFDCD2] pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#68788A] mb-4">
                  Key Topics Explored
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {BOOK.keyTopics.map((topic, idx) => (
                    <div key={topic} className="flex items-start gap-3 text-sm text-[#0A2540]">
                      <span className="font-mono text-xs text-[#008F70] mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="leading-snug">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-9 pt-6 border-t border-[#DFDCD2] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <div className="text-xs uppercase tracking-[0.12em] text-[#68788A]">
                    Authored by
                  </div>
                  <div className="mt-1 text-lg font-bold text-[#0A2540]">{BOOK.author}</div>
                  <div className="text-xs text-[#5A6B7D]">{BOOK.authorRole}</div>
                </div>
                <a
                  href={BOOK.buyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A2540] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#113252] transition-colors shadow-[0_10px_28px_-10px_rgba(10,37,64,0.35)]"
                >
                  Explore the Book
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
