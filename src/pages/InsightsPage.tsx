import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, INSIGHTS_ARTICLES } from '../data/edaptData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { FinalCTASection } from '../components/sections/FinalCTASection';

const CATEGORIES = [
  'All',
  'Artificial Intelligence',
  'Generative AI',
  'AI Automation',
  'Technology',
  'Education',
  'Business Transformation',
];

export function InsightsPage() {
  const [category, setCategory] = useState('All');

  useEffect(() => {
    document.title = 'Insights & Articles — EDAPT';
  }, []);

  const filtered =
    category === 'All'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === category);

  return (
    <>
      <PageHero
        eyebrow="Insights & Resources"
        title="Explore Ideas Shaping the Future."
        description="Articles and perspectives across Artificial Intelligence, Generative AI, automation, education reform, and practical business transformation."
      >
        <a
          href={BRAND.blogsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
        >
          Visit Edapt Blog Portal
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 pb-10 border-b border-[#E4E9EF]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  category === cat
                    ? 'bg-[#0A2540] text-white'
                    : 'bg-[#F6F8FA] text-[#4A5B6E] hover:text-[#0A2540] hover:bg-[#EBF0F5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 0.05}>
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
                      <h2 className="mt-3 text-xl font-bold text-[#0A2540] leading-snug group-hover:text-[#008F70] transition-colors">
                        {article.title}
                      </h2>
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
                        Read on Edapt
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-12 text-xs text-[#68788A] max-w-2xl">
            Curated topic summaries grounded in Edapt’s programs and publications. Full article
            archives are hosted on the official{' '}
            <a
              href={BRAND.blogsUrl}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#0A2540]"
            >
              edapt.me/blogs
            </a>{' '}
            portal.
          </p>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
