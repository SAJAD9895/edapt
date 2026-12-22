import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BRAND, HOME_FAQS } from '../../data/edaptData';
import { FAQAccordion } from '../ui/FAQAccordion';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function FAQSection() {
  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-28 lg:py-32 border-t border-[#E4E9EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clear Answers Before You Get Started."
              description="Everything you need to know about Edapt’s professional AI programs, practical workshops, Hello AI school curriculum, and AI & Robotics Labs."
            />

            <Reveal delay={0.12} className="mt-8">
              <div className="rounded-2xl border border-[#DCE4EC] bg-[#F6F8FA] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFBF7] text-[#008F70]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0A2540]">Still have a question?</h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#4A5B6E] leading-relaxed">
                      Talk to our team about choosing the right program, workshop, or school
                      partnership.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={BRAND.whatsappSupport}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0A2540] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
                  >
                    Chat on WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center rounded-full border border-[#CBD4DF] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0A2540] hover:border-[#0A2540] transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Accordion */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <FAQAccordion items={HOME_FAQS} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
