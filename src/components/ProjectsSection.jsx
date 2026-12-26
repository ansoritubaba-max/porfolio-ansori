import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  ArrowUpRight,
  X,
  CheckCircle2,
  Sparkles,
  Globe,
  Fingerprint,
  Code2,
  HeartHandshake,
  BookOpen,
  ExternalLink,
} from 'lucide-react';
import { projectGalleryData } from '../data/portfolioData';

const categories = ['All', 'Platform & SaaS', 'Web App', 'EdTech & AI'];

const accentStyles = {
  cyan: {
    banner: 'from-cyan-500/20 via-sky-500/10 to-slate-900',
    badge: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
    iconBg: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300',
    glow: 'hover:border-cyan-400/50 hover:shadow-[0_14px_45px_rgba(6,182,212,0.14)]',
  },
  emerald: {
    banner: 'from-emerald-500/20 via-teal-500/10 to-slate-900',
    badge: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
    iconBg: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
    glow: 'hover:border-emerald-400/50 hover:shadow-[0_14px_45px_rgba(16,185,129,0.14)]',
  },
  indigo: {
    banner: 'from-indigo-500/20 via-blue-500/10 to-slate-900',
    badge: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
    iconBg: 'bg-indigo-500/15 border-indigo-400/30 text-indigo-300',
    glow: 'hover:border-indigo-400/50 hover:shadow-[0_14px_45px_rgba(99,102,241,0.14)]',
  },
  amber: {
    banner: 'from-amber-500/20 via-orange-500/10 to-slate-900',
    badge: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
    iconBg: 'bg-amber-500/15 border-amber-400/30 text-amber-300',
    glow: 'hover:border-amber-400/50 hover:shadow-[0_14px_45px_rgba(245,158,11,0.14)]',
  },
  violet: {
    banner: 'from-violet-500/20 via-purple-500/10 to-slate-900',
    badge: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
    iconBg: 'bg-violet-500/15 border-violet-400/30 text-violet-300',
    glow: 'hover:border-violet-400/50 hover:shadow-[0_14px_45px_rgba(139,92,246,0.14)]',
  },
};

const getProjectIcon = (title) => {
  if (title.includes('ruangajar')) return Globe;
  if (title.includes('Wusul')) return Fingerprint;
  if (title.includes('Duave')) return Code2;
  if (title.includes('Undangan')) return HeartHandshake;
  return BookOpen;
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projectGalleryData
      : projectGalleryData.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24 border-t border-white/10" id="projects">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-techBlue mb-3">
            <Layers size={14} />
            <span>Selected Work &amp; Ventures</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Featured Projects &amp; Platforms
          </h2>
          <p className="text-slate-400 mt-2 max-w-xl text-sm md:text-base">
            Independent products, custom software services, and production web systems built from concept to deployment.
          </p>
        </div>

        {/* Category Filter with Gliding Pill */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition border ${
                  isActive
                    ? 'text-slate-950 border-techBlue font-semibold'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/25 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-techBlue rounded-[7px] shadow-[0_0_16px_rgba(6,182,212,0.28)] z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Showcase Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const style = accentStyles[project.accent] || accentStyles.cyan;
            const Icon = getProjectIcon(project.title);

            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                onClick={() => setSelectedProject(project)}
                className={`cursor-pointer bg-[#11192c]/85 backdrop-blur-sm rounded-2xl border border-white/10 ${style.glow} transition-colors duration-300 flex flex-col justify-between overflow-hidden group`}
              >
                {/* Visual Mockup Header */}
                <div
                  className={`relative h-36 bg-gradient-to-br ${style.banner} border-b border-white/10 p-5 flex flex-col justify-between overflow-hidden`}
                >
                  {/* Subtle UI Grid Texture */}
                  <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                  {/* Top Window Dots + Status */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    </div>
                    <span
                      className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${style.badge}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Center Visual Emblem + Metadata */}
                  <div className="relative z-10 flex items-end justify-between">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center shadow-lg ${style.iconBg} group-hover:scale-105 transition-transform`}
                    >
                      <Icon size={22} />
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        {project.category}
                      </span>
                      <span className="text-xs text-slate-200 font-semibold">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-techBlue transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Visit ${project.title}`}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-techBlue/20 text-slate-300 hover:text-techBlue border border-white/10 transition"
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                        <span className="p-1.5 rounded-lg text-slate-500 group-hover:text-techBlue transition">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mt-1 mb-3">
                      {project.role} • {project.client}
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>

                  {/* Stack & Action Footer */}
                  <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-techBlue group-hover:underline">
                      Case Study
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#0f172a] border border-white/15 rounded-2xl p-6 md:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
              >
                <X size={18} />
              </button>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-techBlue mb-2">
                <span>{selectedProject.category}</span>
                <span>•</span>
                <span>{selectedProject.year}</span>
                <span>•</span>
                <span className="text-emerald-400">{selectedProject.status}</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1 mb-6">
                {selectedProject.role} — {selectedProject.client}
              </p>

              <div className="space-y-4 text-sm">
                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
                    Challenge
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                    <Sparkles size={13} className="text-techBlue" /> Solution
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>

                <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/20">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 size={13} /> Impact
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {selectedProject.impact}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                  {selectedProject.stack.map((tag) => (
                    <span
                      key={tag}
                      className="text-techBlue bg-techBlue/10 border border-techBlue/20 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  {selectedProject.url && (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg border border-white/10 transition"
                    >
                      <span>Visit Site</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 bg-techBlue hover:bg-cyan-300 px-4 py-2 rounded-lg transition"
                  >
                    <span>Discuss Project</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
