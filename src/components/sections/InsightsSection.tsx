import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '../../data/edaptData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function InsightsSection() {
  const featured = INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <section className="bg-[#F6F8FA] py-20 sm:py-28 lg:py-32 border-t border-[#E4E9EF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Insights & Articles"
            title="Explore Ideas Shaping the Future."
            description="Perspectives on Artificial Intelligence, Generative AI, automation, education reform, and practical transformation."
          />
          <Reveal delay={0.1}>
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors shrink-0"
            >
              View all insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {featured.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 0.08}>
              <article className="group h-full flex flex-col bg-white rounded-2xl border border-[#E4E9EF] overflow-hidden hover:border-[#CBD4DF] hover:shadow-[0_14px_34px_-16px_rgba(10,37,64,0.12)] transition-all">
                <div className="h-52 overflow-hidden bg-[#0A2540]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#008F70]">
                        {article.category}
                      </span>
                      <span className="text-[#68788A]">{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-lg sm:text-xl font-bold text-[#0A2540] leading-snug group-hover:text-[#008F70] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#4A5B6E] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E4E9EF]">
                    <a
                      href={article.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] hover:text-[#009976] transition-colors"
                    >
                      Read article on Edapt
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
