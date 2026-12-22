import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../../data/edaptData';
import { LegalModal } from '../ui/LegalModal';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'prepared'>('idle');
  const [legalDoc, setLegalDoc] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('prepared');
  };

  return (
    <footer className="bg-[#051320] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Address */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-block">
              <img
                src="/images/edapt-logo.png"
                alt="EDAPT"
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              An AI education and technology company helping professionals, schools, and businesses
              build practical capabilities for the AI era — since 2017.
            </p>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#00C49A] shrink-0 mt-1" />
                <address className="not-italic leading-relaxed text-slate-300">
                  {BRAND.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#00C49A] shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.whatsappSupport}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-[#00C49A] shrink-0" />
                <span>{BRAND.phone}</span>
              </a>
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-5">
              Programs
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/programs" className="text-slate-400 hover:text-white transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link to="/hello-ai" className="text-slate-400 hover:text-white transition-colors">
                  Hello AI
                </Link>
              </li>
              <li>
                <Link to="/ai-labs" className="text-slate-400 hover:text-white transition-colors">
                  AI Labs
                </Link>
              </li>
              <li>
                <Link to="/workshops" className="text-slate-400 hover:text-white transition-colors">
                  AI Workshops
                </Link>
              </li>
              <li>
                <Link to="/workshops" className="text-slate-400 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-5">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-slate-400 hover:text-white transition-colors">
                  Blog and Resources
                </Link>
              </li>
              <li>
                <a
                  href={BRAND.careersUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  Careers
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.googleReviewsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  Google Reviews
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Socials */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-3">
                Newsletter
              </h4>
              <p className="text-sm text-slate-400 mb-4">
                Stay informed on Edapt programs, AI workshops, and insights.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="you@company.com"
                    className="flex-1 rounded-full bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00C49A] focus:outline-none focus:ring-1 focus:ring-[#00C49A]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#00C49A] px-5 py-2.5 text-sm font-semibold text-[#051320] hover:bg-[#2DD4B0] transition-colors shrink-0"
                  >
                    Subscribe
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-xs text-rose-400">Please enter a valid email address.</p>
                )}
                {status === 'prepared' && (
                  <div className="rounded-xl bg-[#00C49A]/10 border border-[#00C49A]/30 p-3 text-xs text-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#00C49A] shrink-0 mt-0.5" />
                    <div>
                      Direct newsletter backend is not connected in this preview.{' '}
                      <a
                        href={`mailto:${BRAND.email}?subject=Newsletter%20Subscription&body=Please%20add%20${encodeURIComponent(
                          email.trim()
                        )}%20to%20the%20Edapt%20newsletter.`}
                        className="underline font-semibold text-[#2DD4B0] hover:text-white"
                      >
                        Send subscription request via email
                      </a>
                      .
                    </div>
                  </div>
                )}
              </form>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-3">
                Connect
              </h4>
              <div className="flex flex-wrap gap-2">
                {BRAND.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-[#00C49A] hover:text-white transition-colors"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>© 2026 Edapt. All rights reserved. Transforming education since 2017.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('cookies')}
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </button>
          </div>
        </div>
      </div>

      <LegalModal activeKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
}
