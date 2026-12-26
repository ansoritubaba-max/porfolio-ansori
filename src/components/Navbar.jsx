import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import GitHubIcon from './GitHubIcon';
import { profileData } from '../data/portfolioData';

const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 bg-[#0b1120]/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Identity */}
        <a
          href="#about"
          className="flex items-center gap-2.5 text-white font-bold tracking-tight group"
        >
          <span className="w-8 h-8 rounded-lg bg-techBlue/15 border border-techBlue/30 flex items-center justify-center font-mono text-xs text-techBlue group-hover:bg-techBlue/25 transition">
            MA
          </span>
          <span className="text-base sm:text-lg">{profileData.shortName}</span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </a>

        {/* Desktop Nav with Active Scroll Spy */}
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-400">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-lg transition-colors ${
                  isActive ? 'text-white' : 'hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-white/[0.08] border border-white/10 rounded-lg z-0"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <motion.a
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.96 }}
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition"
          >
            <GitHubIcon size={17} />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="hidden sm:inline-flex items-center gap-1.5 bg-techBlue text-slate-950 hover:bg-cyan-300 font-semibold px-4 py-2 rounded-lg text-sm transition shadow-[0_0_20px_rgba(6,182,212,0.2)]"
          >
            <span>Get in Touch</span>
            <ArrowUpRight size={15} />
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:text-techBlue transition"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0f172a]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <nav className="px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? 'text-techBlue bg-techBlue/10 border border-techBlue/20'
                        : 'text-slate-300 hover:text-techBlue'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 py-2.5 px-3 rounded-lg text-sm font-medium text-slate-200 bg-white/5 border border-white/10 flex items-center gap-2"
              >
                <GitHubIcon size={16} className="text-techBlue" />
                <span>GitHub (@{profileData.githubHandle})</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
