import { STATS } from '../../data/edaptData';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { Reveal } from '../ui/Reveal';

export function StatsSection() {
  return (
    <section
      aria-label="Trust and achievements"
      className="relative bg-[#051320] text-white border-y border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/12">
          {STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.08}
              className={`flex flex-col justify-between ${
                idx === 0 ? 'lg:pr-8' : idx === STATS.length - 1 ? 'lg:pl-8' : 'lg:px-8'
              }`}
            >
              <div>
                <div className="font-display text-3xl sm:text-4xl xl:text-[2.6rem] font-bold tracking-[-0.03em] text-white leading-[1.1]">
                  {stat.value !== null ? (
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      isYear={stat.isYear}
                    />
                  ) : (
                    <span className="text-[#2DD4B0] text-2xl sm:text-[1.7rem] xl:text-[1.95rem] leading-tight block">
                      {stat.display}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-white">{stat.label}</p>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                {stat.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
