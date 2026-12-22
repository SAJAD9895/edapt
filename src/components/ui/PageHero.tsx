import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
  dark?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  image,
  imageAlt = '',
  dark = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden py-16 sm:py-24 lg:py-28 border-b ${
        dark
          ? 'bg-[#051320] text-white border-white/10'
          : 'bg-[#F6F8FA] text-[#0A2540] border-[#E4E9EF]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          dark ? 'bg-arch-grid-dark opacity-70' : 'bg-arch-grid opacity-80'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#00C49A]/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-10 items-center ${
            image ? 'lg:grid-cols-12 lg:gap-14' : ''
          }`}
        >
          <div className={image ? 'lg:col-span-6' : 'max-w-3xl'}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] ${
                dark ? 'text-[#2DD4B0]' : 'text-[#008F70]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-[#2DD4B0]' : 'bg-[#00C49A]'}`}
              />
              {eyebrow}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="mt-5 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-[-0.03em]"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className={`mt-5 text-base sm:text-lg leading-relaxed ${
                dark ? 'text-slate-300' : 'text-[#4A5B6E]'
              }`}
            >
              {description}
            </motion.p>
            {children && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                {children}
              </motion.div>
            )}
          </div>

          {image && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <div
                className={`overflow-hidden rounded-3xl border shadow-[0_24px_60px_-20px_rgba(10,37,64,0.22)] ${
                  dark ? 'border-white/15 bg-[#0A2540]' : 'border-[#DCE4EC] bg-white'
                }`}
              >
                <img
                  src={image}
                  alt={imageAlt}
                  className="w-full h-[280px] sm:h-[360px] object-cover"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
