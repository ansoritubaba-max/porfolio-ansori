import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MapPin } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const AvailabilityWidget = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-40 hidden lg:flex flex-col gap-2.5 w-64 bg-[#0f172a]/85 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          Open for Consulting
        </span>
        <span className="text-[10px] font-mono text-slate-500">UTC+7</span>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-slate-400">
        <MapPin size={13} className="text-techBlue shrink-0" />
        <span>{profileData.location}</span>
      </div>

      <button
        type="button"
        onClick={handleCopyEmail}
        className="mt-1 w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-techBlue/15 border border-white/10 hover:border-techBlue/30 text-xs font-mono text-slate-200 transition"
      >
        <span className="truncate">{profileData.email}</span>
        {copied ? (
          <Check size={14} className="text-emerald-400 shrink-0 ml-2" />
        ) : (
          <Copy size={14} className="text-techBlue shrink-0 ml-2" />
        )}
      </button>
    </motion.div>
  );
};

export default AvailabilityWidget;
