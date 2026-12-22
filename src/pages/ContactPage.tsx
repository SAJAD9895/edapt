import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/edaptData';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';

interface FormState {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

const INITIAL: FormState = {
  name: '',
  email: '',
  phone: '',
  topic: 'Applied Generative AI & Agentic AI Program',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — EDAPT';
  }, []);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10)
      next.message = 'Please share a brief message (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setValidated(true);
    }
  };

  const encodedSummary = encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nPhone: ${form.phone.trim() || 'Not provided'}\nTopic: ${form.topic}\n\n${form.message.trim()}`
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Edapt"
        title="Let’s Build What’s Next Together."
        description="Whether you are exploring our IIT Madras Pravartak–certified professional program, planning a Hello AI school partnership, or organizing a business workshop, our team is ready to help."
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <h2 className="text-2xl font-bold text-[#0A2540]">Head Office</h2>
                <div className="mt-5 space-y-5 text-sm sm:text-base text-[#4A5B6E]">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFBF7] text-[#008F70]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <address className="not-italic leading-relaxed text-[#0A2540]">
                      <span className="font-bold block">EDAPT</span>
                      {BRAND.addressLines.map((line) => (
                        <span key={line} className="block text-[#4A5B6E]">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-3.5 group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFBF7] text-[#008F70]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#68788A]">Email</div>
                      <div className="font-semibold text-[#0A2540] group-hover:text-[#009976] transition-colors">
                        {BRAND.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={BRAND.whatsappSupport}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFBF7] text-[#008F70]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#68788A]">Phone &amp; WhatsApp</div>
                      <div className="font-semibold text-[#0A2540] group-hover:text-[#009976] transition-colors">
                        {BRAND.phone}
                      </div>
                    </div>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="pt-8 border-t border-[#E4E9EF] space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#68788A]">
                  Quick Channels
                </h3>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={BRAND.whatsappSchoolDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-[#DCE4EC] bg-[#F6F8FA] px-4 py-3 text-sm font-semibold text-[#0A2540] hover:border-[#00C49A] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-[#00A882]" />
                      Schedule a School Demo (WhatsApp)
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#68788A]" />
                  </a>
                  <a
                    href={BRAND.googleReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-[#DCE4EC] bg-[#F6F8FA] px-4 py-3 text-sm font-semibold text-[#0A2540] hover:border-[#00C49A] transition-colors"
                  >
                    <span>Read Verified Google Reviews</span>
                    <ArrowUpRight className="h-4 w-4 text-[#68788A]" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Frontend-validated Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="rounded-3xl border border-[#E4E9EF] bg-[#F6F8FA] p-6 sm:p-10">
                  <h2 className="text-2xl font-bold text-[#0A2540]">Send an Inquiry</h2>
                  <p className="mt-2 text-sm text-[#4A5B6E]">
                    Validate your inquiry below to open it directly in your email client or WhatsApp
                    with Edapt’s official support team.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#0A2540] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            setValidated(false);
                          }}
                          className="w-full rounded-xl border border-[#CBD4DF] bg-white px-4 py-3 text-sm text-[#0A2540] focus:border-[#00C49A] focus:outline-none focus:ring-2 focus:ring-[#00C49A]/20"
                          placeholder="Your name"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#0A2540] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            setValidated(false);
                          }}
                          className="w-full rounded-xl border border-[#CBD4DF] bg-white px-4 py-3 text-sm text-[#0A2540] focus:border-[#00C49A] focus:outline-none focus:ring-2 focus:ring-[#00C49A]/20"
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-[#0A2540] mb-1.5"
                        >
                          Phone / WhatsApp (Optional)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            setValidated(false);
                          }}
                          className="w-full rounded-xl border border-[#CBD4DF] bg-white px-4 py-3 text-sm text-[#0A2540] focus:border-[#00C49A] focus:outline-none focus:ring-2 focus:ring-[#00C49A]/20"
                          placeholder="+91 ..."
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-medium text-[#0A2540] mb-1.5"
                        >
                          Area of Interest
                        </label>
                        <select
                          id="contact-topic"
                          value={form.topic}
                          onChange={(e) => {
                            setForm({ ...form, topic: e.target.value });
                            setValidated(false);
                          }}
                          className="w-full rounded-xl border border-[#CBD4DF] bg-white px-4 py-3 text-sm text-[#0A2540] focus:border-[#00C49A] focus:outline-none focus:ring-2 focus:ring-[#00C49A]/20"
                        >
                          <option>Applied Generative AI & Agentic AI Program</option>
                          <option>Hello AI K–8 School Curriculum</option>
                          <option>AI & Robotics Lab Setup</option>
                          <option>Claude AI / Ellarkkum AI / The AI Office Workshop</option>
                          <option>The Age of Intelligence (Book / Bulk Order)</option>
                          <option>General Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#0A2540] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          setValidated(false);
                        }}
                        className="w-full rounded-xl border border-[#CBD4DF] bg-white px-4 py-3 text-sm text-[#0A2540] focus:border-[#00C49A] focus:outline-none focus:ring-2 focus:ring-[#00C49A]/20 resize-y"
                        placeholder="Tell us about your learning goals, school, or team..."
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="rounded-full bg-[#0A2540] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#113252] transition-colors"
                    >
                      Prepare Inquiry Message
                    </button>

                    {validated && (
                      <div className="rounded-2xl border border-[#00C49A]/40 bg-[#ECFBF7] p-5 space-y-3">
                        <div className="flex items-start gap-2.5 text-sm text-[#0A2540]">
                          <CheckCircle2 className="h-5 w-5 text-[#008F70] shrink-0 mt-0.5" />
                          <p>
                            Your message is validated and ready. Because this website runs without a
                            connected backend server, please send it directly using one of the
                            official Edapt channels below:
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3 pl-7">
                          <a
                            href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                              `Edapt Inquiry: ${form.topic}`
                            )}&body=${encodedSummary}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white hover:bg-[#113252]"
                          >
                            Send via Email ({BRAND.email})
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={`https://wa.me/919072616500?text=${encodedSummary}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#00C49A] px-4 py-2 text-xs font-semibold text-[#051320] hover:bg-[#2DD4B0]"
                          >
                            Send via WhatsApp
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
