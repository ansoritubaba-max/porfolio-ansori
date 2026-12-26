import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, MapPin, Send, ArrowUp, ExternalLink } from 'lucide-react';
import GitHubIcon from './GitHubIcon';
import { profileData } from '../data/portfolioData';

const ContactFooter = () => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project Inquiry from ${formState.name || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="py-24 border-t border-white/10" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Direct Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-techBlue">
              <Mail size={14} />
              <span>Contact</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Let&apos;s build reliable systems together.
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-lg">
              Have a web application, institutional digital transformation, or MikroTik network architecture project in mind? Reach out directly or send a brief message.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-2 bg-techBlue hover:bg-cyan-300 text-slate-950 font-semibold px-5 py-2.5 rounded-xl text-sm transition shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                >
                  <Mail size={16} />
                  <span>{profileData.email}</span>
                </motion.a>

                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 px-4 py-2.5 rounded-xl text-sm font-mono transition"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} className="text-techBlue" />
                      <span>Copy Email</span>
                    </>
                  )}
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 px-4 py-2.5 rounded-xl text-sm font-mono transition"
                >
                  <GitHubIcon size={15} className="text-techBlue" />
                  <span>@{profileData.githubHandle}</span>
                  <ExternalLink size={12} className="text-slate-500" />
                </motion.a>
              </div>

              <p className="text-xs font-mono text-slate-500 flex items-center gap-1.5 pt-1">
                <MapPin size={13} className="text-techBlue" />
                <span>
                  {profileData.location} • {profileData.availability}
                </span>
              </p>
            </div>
          </motion.div>

          {/* Right Column: Quick Inquiry Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="bg-[#11192c]/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono text-slate-400 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="John Doe"
                  className="w-full bg-[#0b1120] border border-white/10 focus:border-techBlue rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono text-slate-400 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="john@company.com"
                  className="w-full bg-[#0b1120] border border-white/10 focus:border-techBlue rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono text-slate-400 mb-1.5"
              >
                Project Brief
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Tell me about your web system or network infrastructure needs..."
                className="w-full bg-[#0b1120] border border-white/10 focus:border-techBlue rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-techBlue hover:text-slate-950 text-white font-semibold py-3 rounded-xl text-sm border border-white/10 hover:border-techBlue transition"
            >
              <Send size={15} />
              <span>Send Inquiry</span>
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} {profileData.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-slate-300 transition">
            About
          </a>
          <a href="#experience" className="hover:text-slate-300 transition">
            Experience
          </a>
          <a href="#projects" className="hover:text-slate-300 transition">
            Projects
          </a>
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-slate-300 transition inline-flex items-center gap-1"
          >
            <GitHubIcon size={13} />
            <span>GitHub</span>
          </a>
          <a
            href="#about"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-techBlue hover:text-cyan-300 transition font-mono"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </footer>
    </>
  );
};

export default ContactFooter;
