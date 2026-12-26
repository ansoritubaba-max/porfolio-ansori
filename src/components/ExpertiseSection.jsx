import { motion } from 'framer-motion';
import { Code, Server, PenTool, Cpu, Check, ShieldCheck } from 'lucide-react';
import { expertisePillars, engineeringStandards } from '../data/portfolioData';

const pillarIcons = {
  dev: Code,
  net: Server,
  design: PenTool,
  ai: Cpu,
};

const ExpertiseSection = () => {
  return (
    <section className="py-24 border-t border-white/10" id="expertise">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-techBlue mb-3">
              <ShieldCheck size={14} />
              <span>Capabilities &amp; Stack</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Core Technical Expertise
            </h2>
            <p className="text-slate-400 mt-2 text-sm md:text-base">
              Bridging full-stack software engineering and production network infrastructure to deliver reliable, end-to-end digital systems.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-white/[0.04] border border-white/10 px-3.5 py-2 rounded-lg self-start md:self-auto">
            4 Core Engineering Domains
          </span>
        </div>

        {/* 2x2 Executive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expertisePillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.id] || Code;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 22,
                  delay: idx * 0.08,
                }}
                className="bg-[#11192c]/85 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/10 hover:border-techBlue/45 hover:shadow-[0_14px_45px_rgba(6,182,212,0.1)] transition-colors duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Row: Domain Index + Icon */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="text-[11px] font-mono font-semibold tracking-widest text-techBlue/90 bg-techBlue/10 border border-techBlue/20 px-2.5 py-1 rounded-md">
                      {pillar.index} // {pillar.domain}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-techBlue/40 group-hover:bg-techBlue/10 flex items-center justify-center transition">
                      <Icon className="text-techBlue" size={20} />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-bold text-white text-xl mb-2 group-hover:text-techBlue transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {pillar.subtitle}
                  </p>

                  {/* Key Deliverables */}
                  <ul className="space-y-2 mb-6">
                    {pillar.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <Check
                          size={15}
                          className="text-techBlue shrink-0 mt-0.5"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Footer */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {pillar.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.07, y: -1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="bg-[#0b1120] border border-white/10 group-hover:border-white/15 hover:border-techBlue/40 hover:text-techBlue text-slate-300 px-2.5 py-1 rounded-md transition-colors cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering Standards Strip */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {engineeringStandards.map((std, i) => (
            <motion.div
              key={std.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.15 + i * 0.07 }}
              className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 hover:border-techBlue/30 rounded-xl p-5 flex flex-col gap-1.5 transition-colors"
            >
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-techBlue" />
                {std.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {std.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ExpertiseSection;
