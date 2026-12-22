import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

export function FinalCTASection() {
  return (
    <section className="relative bg-[#0A2540] text-white py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[340px] w-[700px] rounded-full bg-[#00C49A]/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2DD4B0]">
            Start With Edapt
          </p>
          <h2 className="mt-5 text-3xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.03em] text-white">
            Your Future Starts With What You Learn Today.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Discover how Edapt can help you build AI skills, transform education and unlock new
            opportunities.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/programs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#00C49A] px-7 py-3.5 text-sm font-semibold text-[#051320] hover:bg-[#2DD4B0] transition-colors shadow-[0_10px_30px_-8px_rgba(0,196,154,0.45)]"
            >
              Explore Our Programs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/40 transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
