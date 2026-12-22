import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Cpu,
  GraduationCap,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import { BRAND } from '../../data/edaptData';

const PROGRAM_LINKS = [
  {
    title: 'Applied Generative AI & Agentic AI',
    description: '10-week live cohort by IIT Madras Pravartak',
    to: '/programs',
    icon: GraduationCap,
  },
  {
    title: 'Practical AI Workshops',
    description: 'Claude Mastery, Ellarkkum AI & The AI Office',
    to: '/workshops',
    icon: Sparkles,
  },
  {
    title: 'Hello AI for Schools',
    description: 'AR-enabled K–8 AI curriculum & LMS ecosystem',
    to: '/hello-ai',
    icon: BookOpen,
  },
  {
    title: 'AI & Robotics Labs',
    description: 'Turnkey lab setups for future-ready campuses',
    to: '/ai-labs',
    icon: Cpu,
  },
];

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Programs', to: '/programs', hasDropdown: true },
  { label: 'For Schools', to: '/hello-ai' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'About Us', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-[#E4E9EF]/90 shadow-[0_1px_12px_rgba(10,37,64,0.04)]'
          : 'bg-white/95 border-b border-[#E4E9EF]/50'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C49A] rounded-lg"
          aria-label="Edapt Home"
        >
          <img
            src="/images/edapt-logo.png"
            alt="EDAPT"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    location.pathname === '/programs' || location.pathname === '/ai-labs'
                      ? 'text-[#0A2540] bg-[#F2F6F9]'
                      : 'text-[#4A5B6E] hover:text-[#0A2540] hover:bg-[#F6F8FA]'
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute left-0 top-full pt-2.5 w-[420px]"
                    >
                      <div className="rounded-2xl bg-white p-2.5 shadow-[0_20px_50px_-14px_rgba(10,37,64,0.18)] border border-[#E4E9EF]">
                        <div className="space-y-0.5">
                          {PROGRAM_LINKS.map((sub) => {
                            const Icon = sub.icon;
                            return (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                className="group flex items-start gap-3.5 rounded-xl p-3 hover:bg-[#F6F8FA] transition-colors"
                              >
                                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFBF7] text-[#009976] group-hover:bg-[#0A2540] group-hover:text-white transition-colors">
                                  <Icon className="h-4.5 w-4.5" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-[#0A2540] flex items-center gap-1">
                                    {sub.title}
                                  </div>
                                  <p className="text-xs text-[#68788A] mt-0.5 leading-snug">
                                    {sub.description}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="mt-2 pt-2 border-t border-[#E4E9EF] px-3 pb-1 flex items-center justify-between">
                          <span className="text-xs text-[#68788A]">IIT Madras Pravartak Partner</span>
                          <a
                            href={BRAND.iitmUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A2540] hover:text-[#009976] transition-colors"
                          >
                            iitmpravartak.edapt.me
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#0A2540] bg-[#F2F6F9]'
                      : 'text-[#4A5B6E] hover:text-[#0A2540] hover:bg-[#F6F8FA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            to="/programs"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113252] transition-all shadow-[0_4px_14px_rgba(10,37,64,0.16)] hover:shadow-[0_6px_18px_rgba(10,37,64,0.24)]"
          >
            Explore Programs
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl p-2 text-[#0A2540] hover:bg-[#F6F8FA] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-y-auto bg-white border-t border-[#E4E9EF]"
          >
            <div className="px-5 py-6 space-y-1.5">
              <NavLink
                to="/"
                end
                className="block rounded-xl px-4 py-3 text-base font-semibold text-[#0A2540] hover:bg-[#F6F8FA]"
              >
                Home
              </NavLink>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileProgramsOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-[#0A2540] hover:bg-[#F6F8FA]"
                >
                  <span>Programs</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileProgramsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileProgramsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-4"
                    >
                      <div className="space-y-1 border-l-2 border-[#E4E9EF] pl-4 py-2">
                        {PROGRAM_LINKS.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className="block rounded-lg py-2 text-sm font-medium text-[#4A5B6E] hover:text-[#0A2540]"
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { label: 'For Schools', to: '/hello-ai' },
                { label: 'AI Labs', to: '/ai-labs' },
                { label: 'Workshops', to: '/workshops' },
                { label: 'About Us', to: '/about' },
                { label: 'Insights', to: '/insights' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-[#0A2540] hover:bg-[#F6F8FA]"
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="pt-6 border-t border-[#E4E9EF] space-y-3">
                <Link
                  to="/programs"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0A2540] px-6 py-3.5 text-sm font-semibold text-white"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BRAND.whatsappSupport}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#CBD4DF] px-6 py-3 text-sm font-semibold text-[#0A2540]"
                >
                  WhatsApp Support
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
