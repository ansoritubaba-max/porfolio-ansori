import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import GitHubIcon from './components/GitHubIcon';
import Navbar from './components/Navbar';
import NetworkParticles from './components/NetworkParticles';
import AvailabilityWidget from './components/AvailabilityWidget';
import LanyardCard from './components/LanyardCard';
import ExpertiseSection from './components/ExpertiseSection';
import ProjectsSection from './components/ProjectsSection';
import ContactFooter from './components/ContactFooter';
import IntroOverlay from './components/IntroOverlay';
import CursorSpotlight from './components/CursorSpotlight';
import ScrollProgress from './components/ScrollProgress';
import {
  profileData,
  workExperienceData,
  educationData,
  trustedInstitutions,
} from './data/portfolioData';

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 200, damping: 22 },
  },
};

function App() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-300 selection:bg-techBlue selection:text-slate-950 relative overflow-x-hidden">
      {/* Welcome Curtain & Visual Motion Layers */}
      <IntroOverlay />
      <ScrollProgress />
      <CursorSpotlight />

      {/* Subtle Ambient Background */}
      <NetworkParticles />
      <div className="fixed inset-0 z-0 opacity-[0.07] pointer-events-none bg-[linear-gradient(to_right,#06b6d4_1px,transparent_1px),linear-gradient(to_bottom,#06b6d4_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_50%_at_50%_0%,#000_65%,transparent_100%)]" />

      <Navbar />
      <AvailabilityWidget />

      <main className="max-w-7xl mx-auto px-6 pt-24 pb-8 relative z-10">
        {/* === HERO SECTION === */}
        <section
          id="about"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 pt-4 pb-20 lg:pt-8"
        >
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-2.5 bg-white/[0.04] backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-mono text-slate-300 tracking-wide">
                {profileData.availability}
              </span>
            </motion.div>

            <motion.div variants={heroItem} className="space-y-3">
              <p className="text-sm font-mono uppercase tracking-widest text-techBlue">
                {profileData.role}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.12] tracking-tight">
                {profileData.headline}
              </h1>
            </motion.div>

            <motion.p
              variants={heroItem}
              className="text-base sm:text-lg leading-relaxed max-w-2xl text-slate-400"
            >
              {profileData.summary}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 bg-techBlue hover:bg-cyan-300 text-slate-950 font-semibold px-6 py-3 rounded-xl text-sm transition shadow-[0_0_25px_rgba(6,182,212,0.25)]"
              >
                <span>View Selected Work</span>
                <ArrowRight size={16} />
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium px-6 py-3 rounded-xl text-sm border border-white/10 hover:border-white/25 transition"
              >
                <span>Contact Me</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/[0.03] hover:bg-white/10 text-slate-300 hover:text-white font-mono px-4 py-3 rounded-xl text-sm border border-white/10 hover:border-white/25 transition"
              >
                <GitHubIcon size={16} className="text-techBlue" />
                <span>GitHub</span>
              </motion.a>
            </motion.div>

            {/* Subtle Metadata Strip */}
            <motion.div
              variants={heroItem}
              className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400"
            >
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-techBlue" />
                {profileData.location}
              </span>
              <span>•</span>
              <span>Laravel &amp; React</span>
              <span>•</span>
              <span>MikroTik &amp; Linux Infra</span>
            </motion.div>

            {/* Key Metrics Strip */}
            <motion.div
              variants={heroItem}
              className="pt-4 grid grid-cols-3 gap-4 max-w-lg border-t border-white/10"
            >
              <motion.div whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 300 }}>
                <p className="text-2xl font-extrabold text-white tracking-tight">
                  5+ <span className="text-techBlue text-base font-mono">Yrs</span>
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Web &amp; Network Infra
                </p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 300 }}>
                <p className="text-2xl font-extrabold text-white tracking-tight">
                  8+ <span className="text-techBlue text-base font-mono">Apps</span>
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Production Systems
                </p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 300 }}>
                <p className="text-2xl font-extrabold text-white tracking-tight">
                  100<span className="text-techBlue text-base font-mono">%</span>
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  End-to-End Delivery
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Dynamic Physics Lanyard Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <LanyardCard />
          </motion.div>
        </section>

        {/* === TRUSTED INSTITUTIONS & VENTURES STRIP === */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="py-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 shrink-0">
              Ventures &amp; Collaborations
            </p>
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              {trustedInstitutions.map((org) => (
                <span
                  key={org}
                  className="text-xs font-mono text-slate-300 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-lg hover:border-techBlue/30 hover:text-white transition-colors"
                >
                  {org}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* === EXPERIENCE & EDUCATION === */}
        <section className="py-24 border-t border-white/10" id="experience">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            {/* Work Experience Timeline */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-techBlue mb-3">
                <Briefcase size={14} />
                <span>Career Path</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight mb-10">
                Work Experience
              </h2>

              <div className="space-y-8 relative">
                {/* Animated Vertical Timeline Line */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top' }}
                  className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-techBlue/80 via-white/20 to-transparent"
                />

                {workExperienceData.map((job, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 22,
                      delay: index * 0.08,
                    }}
                    className="relative pl-8 group"
                  >
                    <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-[#0b1120] border-2 border-techBlue group-hover:bg-techBlue group-hover:scale-125 transition-all duration-300" />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="text-lg font-bold text-white group-hover:text-techBlue transition-colors">
                        {job.role}
                      </h3>
                      <span className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-md border border-white/10">
                        {job.year}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-techBlue/90 mb-2">
                      {job.company}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {job.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Cards */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-techBlue mb-3">
                <GraduationCap size={14} />
                <span>Academic Background</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight mb-10">
                Education
              </h2>

              <div className="space-y-5">
                {educationData.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      type: 'spring',
                      stiffness: 210,
                      damping: 22,
                      delay: index * 0.1,
                    }}
                    className="bg-[#11192c]/80 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-techBlue/40 transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-techBlue bg-techBlue/10 px-2.5 py-1 rounded-md border border-techBlue/20">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-techBlue transition-colors">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-slate-300 font-medium mt-0.5 mb-3">
                      {edu.degree}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {edu.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* === CORE EXPERTISE === */}
        <ExpertiseSection />

        {/* === PROJECTS & CASE STUDIES === */}
        <ProjectsSection />

        {/* === CONTACT & FOOTER === */}
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;
