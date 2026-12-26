import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValueEvent,
} from 'framer-motion';
import { Terminal, ShieldCheck, Wifi, RotateCw, Mail, MapPin } from 'lucide-react';

// Helper to clamp numeric values
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/**
 * Interactive Physics-Based Lanyard Card
 * - Anchored woven fabric straps with real-time cubic Bezier curves & spring lag
 * - Pendulum tilt physics driven by drag displacement & velocity
 * - 3D flip between Front (Identity Pass) and Back (Credentials & QR)
 */
const LanyardCard = () => {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 380, height: 520 });
  const [isDragging, setIsDragging] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const dragDistanceRef = useRef(0);

  // Card drag motion values (pivoted around top-center clasp)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Slightly lagging spring for the strap midpoint so the fabric has realistic inertia/whip
  const strapLagX = useSpring(rawX, { stiffness: 150, damping: 14, mass: 0.9 });
  const strapLagY = useSpring(rawY, { stiffness: 150, damping: 14, mass: 0.9 });

  // Velocity-aware pendulum rotation when dragging/releasing
  const xVelocity = useVelocity(rawX);
  const targetRotate = useTransform([rawX, xVelocity], ([x, v]) =>
    clamp(-x * 0.08 + v * 0.012, -22, 22)
  );
  const cardRotate = useSpring(targetRotate, { stiffness: 220, damping: 18 });

  // Dynamic SVG paths for the left & right woven fabric straps
  const baseAttachY = 124; // Resting Y of the metal crimp/clasp

  const buildPaths = (width, x, y, lagX, lagY) => {
    const cx = width / 2;
    const attachX = cx + x;
    const attachY = baseAttachY + y;

    // Left (back) strap anchored at top-left, curving into the clasp
    const leftTopX = cx - 54;
    const leftCp1X = leftTopX + lagX * 0.22;
    const leftCp1Y = 38 + lagY * 0.18;
    const leftCp2X = attachX - 16 - (x - lagX) * 0.35;
    const leftCp2Y = attachY - 38;
    const leftPath = `M ${leftTopX},-14 C ${leftCp1X},${leftCp1Y} ${leftCp2X},${leftCp2Y} ${attachX - 3},${attachY}`;

    // Right (front) strap anchored at top-right, overlapping slightly at the clasp
    const rightTopX = cx + 54;
    const rightCp1X = rightTopX + lagX * 0.22;
    const rightCp1Y = 38 + lagY * 0.18;
    const rightCp2X = attachX + 16 - (x - lagX) * 0.35;
    const rightCp2Y = attachY - 38;
    const rightPath = `M ${rightTopX},-14 C ${rightCp1X},${rightCp1Y} ${rightCp2X},${rightCp2Y} ${attachX + 3},${attachY}`;

    return { leftPath, rightPath };
  };

  const [strapPaths, setStrapPaths] = useState(() => buildPaths(380, 0, 0, 0, 0));

  // Measure container so SVG strap coordinates match Framer Motion pixel offsets 1:1
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const width = el.clientWidth || 380;
      const height = el.clientHeight || 520;
      setSize({ width, height });
      setStrapPaths(
        buildPaths(width, rawX.get(), rawY.get(), strapLagX.get(), strapLagY.get())
      );
    };

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [rawX, rawY, strapLagX, strapLagY]);

  const syncPaths = () => {
    setStrapPaths(
      buildPaths(size.width, rawX.get(), rawY.get(), strapLagX.get(), strapLagY.get())
    );
  };

  useMotionValueEvent(rawX, 'change', syncPaths);
  useMotionValueEvent(rawY, 'change', syncPaths);
  useMotionValueEvent(strapLagX, 'change', syncPaths);
  useMotionValueEvent(strapLagY, 'change', syncPaths);

  const handleCardClick = () => {
    // Only flip if it was a clean click/tap, not a drag release
    if (dragDistanceRef.current < 6) {
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[520px] flex items-start justify-center select-none overflow-visible"
    >
      {/* --- ANCHORED WOVEN FABRIC STRAPS (SVG) --- */}
      <svg
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0"
      >
        <defs>
          {/* Woven nylon crosshatch texture */}
          <pattern
            id="wovenPattern"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="6" height="6" fill="transparent" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
            />
            <line
              x1="0"
              y1="0"
              x2="6"
              y2="0"
              stroke="rgba(0,0,0,0.28)"
              strokeWidth="1.5"
            />
          </pattern>

          {/* Back strap darker slate gradient */}
          <linearGradient id="strapBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0b1324" />
            <stop offset="50%" stopColor="#162238" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Front strap richer navy/slate with subtle sheen */}
          <linearGradient id="strapFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#111c33" />
            <stop offset="45%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Soft shadow filter for strap depth */}
          <filter id="strapShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="5"
              floodColor="#000000"
              floodOpacity="0.5"
            />
          </filter>
        </defs>

        {/* 1. LEFT (BACK) FABRIC STRAP */}
        <g filter="url(#strapShadow)">
          {/* Cyan selvedge edge piping */}
          <path
            d={strapPaths.leftPath}
            fill="none"
            stroke="rgba(6, 182, 212, 0.28)"
            strokeWidth="26"
            strokeLinecap="butt"
          />
          {/* Main woven fabric body */}
          <path
            d={strapPaths.leftPath}
            fill="none"
            stroke="url(#strapBackGrad)"
            strokeWidth="23"
            strokeLinecap="butt"
          />
          {/* Nylon weave texture */}
          <path
            d={strapPaths.leftPath}
            fill="none"
            stroke="url(#wovenPattern)"
            strokeWidth="23"
            strokeLinecap="butt"
          />
        </g>

        {/* 2. RIGHT (FRONT) FABRIC STRAP */}
        <g filter="url(#strapShadow)">
          {/* Cyan selvedge edge piping */}
          <path
            d={strapPaths.rightPath}
            fill="none"
            stroke="rgba(6, 182, 212, 0.45)"
            strokeWidth="26"
            strokeLinecap="butt"
          />
          {/* Main woven fabric body */}
          <path
            id="frontStrapTextPath"
            d={strapPaths.rightPath}
            fill="none"
            stroke="url(#strapFrontGrad)"
            strokeWidth="23"
            strokeLinecap="butt"
          />
          {/* Nylon weave texture */}
          <path
            d={strapPaths.rightPath}
            fill="none"
            stroke="url(#wovenPattern)"
            strokeWidth="23"
            strokeLinecap="butt"
          />
          {/* Subtle center stitch line */}
          <path
            d={strapPaths.rightPath}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {/* Printed lanyard typography curving with the strap */}
          <text
            fill="rgba(226, 232, 240, 0.6)"
            fontSize="7.5"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontWeight="700"
            letterSpacing="2.2"
          >
            <textPath
              href="#frontStrapTextPath"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="central"
            >
              ANSORI • SYSTEMS &amp; WEB
            </textPath>
          </text>
        </g>
      </svg>

      {/* --- DRAGGABLE CLASP + 3D FLIP ID CARD --- */}
      <motion.div
        drag
        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
        dragElastic={0.42}
        dragTransition={{ bounceStiffness: 220, bounceDamping: 18 }}
        onDragStart={() => {
          setIsDragging(true);
          dragDistanceRef.current = 0;
        }}
        onDrag={(_, info) => {
          dragDistanceRef.current = Math.hypot(info.offset.x, info.offset.y);
        }}
        onDragEnd={() => {
          setIsDragging(false);
        }}
        style={{
          x: rawX,
          y: rawY,
          rotate: cardRotate,
          top: `${baseAttachY - 6}px`,
          transformOrigin: 'top center',
        }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ cursor: 'grabbing' }}
        className="absolute flex flex-col items-center cursor-grab z-10"
      >
        {/* Subtle ambient pendulum sway when idle */}
        <motion.div
          animate={isDragging ? { rotate: 0 } : { rotate: [-1.4, 1.4, -1.4] }}
          transition={
            isDragging
              ? { duration: 0.2 }
              : { repeat: Infinity, duration: 5.5, ease: 'easeInOut' }
          }
          style={{ transformOrigin: 'top center' }}
          className="flex flex-col items-center"
        >
          {/* 1. Brushed Metal Crimp & Swivel Clasp */}
          <div className="flex flex-col items-center z-20 -mb-2.5">
            {/* Fabric Clamp / Crimp */}
            <div className="w-11 h-5 rounded-sm bg-gradient-to-r from-slate-500 via-slate-200 to-slate-500 border border-slate-400/60 shadow-md flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-700 shadow-inner border border-slate-400/40" />
            </div>
            {/* Swivel Neck */}
            <div className="w-3.5 h-3 bg-gradient-to-r from-slate-500 via-slate-300 to-slate-500 border-x border-slate-600/50" />
            {/* Metal Lobster Hook / Ring */}
            <div className="w-5 h-5 rounded-full border-[2.5px] border-slate-300 shadow-[0_2px_6px_rgba(0,0,0,0.6)] bg-transparent" />
          </div>

          {/* 2. 3D Perspective Wrapper for Flip */}
          <div
            onClick={handleCardClick}
            style={{ perspective: '1200px' }}
            className="relative w-[272px] h-[368px] cursor-pointer"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full h-full"
            >
              {/* === FRONT FACE === */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                className="absolute inset-0 bg-gradient-to-b from-[#131d33] via-[#0f172a] to-[#0b1120] rounded-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_25px_rgba(6,182,212,0.12)] border border-white/15 flex flex-col justify-between overflow-hidden group"
              >
                {/* Top Punched Slot Hole */}
                <div className="w-full flex justify-center pt-1 pb-1.5">
                  <div className="w-12 h-2.5 rounded-full bg-[#070b14] border border-white/10 shadow-inner" />
                </div>

                {/* Card Header */}
                <div className="w-full bg-white/[0.03] rounded-lg py-2 px-3.5 flex items-center justify-between border border-white/10">
                  <div className="flex items-center gap-1.5">
                    <Terminal size={13} className="text-techBlue" />
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-slate-200">
                      ENG_PASS
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-[9px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ACTIVE
                  </span>
                </div>

                {/* Portrait Frame */}
                <div className="px-3 mt-2.5">
                  <div className="relative w-full aspect-[4/4.3] bg-slate-900 rounded-xl overflow-hidden border border-techBlue/40 shadow-[inset_0_0_20px_rgba(6,182,212,0.12)]">
                    {!imgError ? (
                      <img
                        src="/saya.png"
                        alt="M. Ansori Mubarok"
                        draggable={false}
                        onError={() => setImgError(true)}
                        className="object-cover w-full h-full grayscale-[30%] group-hover:grayscale-0 transition duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-3xl font-mono font-bold text-techBlue">
                        MA
                      </div>
                    )}

                    {/* Subtle holographic shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-techBlue/10 via-transparent to-cyan-200/10 pointer-events-none" />
                    <motion.div
                      animate={{ top: ['-15%', '115%'] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                      className="absolute left-0 right-0 h-[1px] bg-techBlue/70 shadow-[0_0_12px_#06b6d4] pointer-events-none"
                    />
                  </div>
                </div>

                {/* Identity Details */}
                <div className="text-center px-2 pt-2.5 pb-1">
                  <h2 className="text-lg font-extrabold text-white tracking-tight leading-tight group-hover:text-techBlue transition-colors">
                    M. Ansori Mubarok
                  </h2>
                  <p className="text-[10px] font-mono text-slate-400 mt-0.5 uppercase tracking-wider">
                    Web Developer &amp; Net Eng
                  </p>

                  <div className="mt-2.5 flex items-center justify-between bg-techBlue/10 px-3 py-1.5 rounded-lg border border-techBlue/20">
                    <span className="text-[10px] font-mono text-techBlue font-semibold tracking-wider">
                      ID: NET-934-DEV
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 flex items-center gap-1">
                      <RotateCw size={10} className="text-techBlue" />
                      Flip
                    </span>
                  </div>
                </div>
              </div>

              {/* === BACK FACE === */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#0b1120] to-[#070b14] rounded-2xl p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_25px_rgba(6,182,212,0.12)] border border-techBlue/30 flex flex-col justify-between overflow-hidden"
              >
                {/* Top Slot */}
                <div className="w-full flex justify-center">
                  <div className="w-12 h-2.5 rounded-full bg-[#05080f] border border-white/10 shadow-inner" />
                </div>

                {/* Magnetic / Security Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-techBlue" />
                    <span className="text-[10px] font-mono font-bold tracking-widest text-white">
                      VERIFIED_ACCESS
                    </span>
                  </div>
                  <Wifi size={14} className="text-slate-400 rotate-90" />
                </div>

                {/* Technical Credentials */}
                <div className="space-y-2 font-mono text-[10px] text-slate-300 bg-white/[0.03] p-3 rounded-xl border border-white/5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">STACK</span>
                    <span className="text-techBlue">Laravel • React • MikroTik</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-1.5">
                    <span className="text-slate-500 flex items-center gap-1">
                      <MapPin size={10} /> NODE
                    </span>
                    <span>Lampung, ID</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-1.5">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Mail size={10} /> MAIL
                    </span>
                    <span className="text-slate-200">ansoritubaba@gmail.com</span>
                  </div>
                </div>

                {/* Stylized QR Matrix */}
                <div className="flex items-center gap-3 bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                  <div className="w-16 h-16 bg-white p-1.5 rounded-lg shrink-0">
                    <svg viewBox="0 0 25 25" className="w-full h-full fill-slate-900">
                      <rect x="0" y="0" width="7" height="7" rx="1" />
                      <rect x="1" y="1" width="5" height="5" fill="white" />
                      <rect x="2" y="2" width="3" height="3" />
                      <rect x="18" y="0" width="7" height="7" rx="1" />
                      <rect x="19" y="1" width="5" height="5" fill="white" />
                      <rect x="20" y="2" width="3" height="3" />
                      <rect x="0" y="18" width="7" height="7" rx="1" />
                      <rect x="1" y="19" width="5" height="5" fill="white" />
                      <rect x="2" y="20" width="3" height="3" />
                      <rect x="9" y="1" width="2" height="2" />
                      <rect x="13" y="2" width="3" height="2" />
                      <rect x="9" y="5" width="4" height="2" />
                      <rect x="1" y="9" width="3" height="2" />
                      <rect x="6" y="9" width="2" height="4" />
                      <rect x="10" y="10" width="5" height="5" rx="0.5" fill="#06b6d4" />
                      <rect x="17" y="9" width="3" height="2" />
                      <rect x="21" y="11" width="4" height="3" />
                      <rect x="9" y="17" width="2" height="4" />
                      <rect x="13" y="17" width="4" height="2" />
                      <rect x="19" y="16" width="3" height="3" />
                      <rect x="15" y="21" width="4" height="4" />
                      <rect x="21" y="21" width="4" height="4" />
                    </svg>
                  </div>
                  <div className="text-[10px] font-mono leading-relaxed text-slate-400">
                    <p className="text-white font-semibold">DIGITAL SIGNATURE</p>
                    <p className="text-[9px] text-techBlue/90 mt-0.5">
                      SHA256: 9F4A...82C1
                    </p>
                    <p className="text-[9px] mt-1 text-slate-500">
                      Available for Web &amp; Network Consulting
                    </p>
                  </div>
                </div>

                {/* Flip Back Footer */}
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-techBlue pt-1">
                  <RotateCw size={11} />
                  <span>Click card to flip front</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LanyardCard;
