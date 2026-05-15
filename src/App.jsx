import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Briefcase, GraduationCap, Code, Layers, Server, PenTool, Database, Mail, Activity } from 'lucide-react';

// --- DATA PORTFOLIO ---
const projectGalleryData = [
  { id: 1, title: "Wjar Web Jaringan", category: "E-Learning System", stack: ["Laravel", "Blade", "MySQL"], desc: "Media pembelajaran interaktif untuk siswa/siswi SMKS Al-Amien Kota Kediri. Deployed untuk digitalisasi kurikulum." },
  { id: 2, title: "E-Perpus TF-IDF", category: "Digital Library AI", stack: ["Laravel", "TF-IDF Algorithm", "AI"], desc: "Sistem perpustakaan digital di SMK Semen Kota Kediri dengan recommendation engine berbasis Text Mining TF-IDF." },
  { id: 3, title: "Sistem Monitoring Magang", category: "Operational App", stack: ["FilamentPHP", "Laravel", "SAW"], desc: "Aplikasi presensi modern terintegrasi SAW serta sistem real-time monitoring kegiatan magang siswa SMKS Al-Amien." },
  { id: 4, title: "Interactive Learning Assets", category: "Digital Assets", stack: ["iSpring", "UI/UX Engineering", "Prompting"], desc: "Pengembangan sistem digital dan aset pembelajaran interaktif di Yayasan Nahdlatut Tholab, Lampung." }
];

const workExperienceData = [
  { role: "Web Developer & School IT Support", company: "Yayasan Nahdlatut Tholab", year: "2026 - Present", desc: "Developing dan maintaining website sekolah. Digitalizing operational system dan Vice-Head of Infrastructure." },
  { role: "IT Network Manager & MikroTik Engineer", company: "Ponpes & Education Inst.", year: "2021 - 2025", desc: "Designing dan implementing network architecture (MikroTik). Memimpin internet team untuk reliable connectivity." },
  { role: "IT Infrastructure & Hardware Tech.", company: "Self-Employed / Freelance", year: "2020 - 2021", desc: "Mengelola hardware, instalasi, dan troubleshooting sistem komputer (PC/Laptop repair)." },
  { role: "Network Technician", company: "Residential & Office ISP", year: "2019 - 2020", desc: "Installation, configuration, dan maintenance untuk residential/office internet connection." }
];

// --- COMPONENT 1: Background Animasi Jaringan Node (Particle) ---
const NetworkParticles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let mouse = { x: undefined, y: undefined };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      // Jumlah node disesuaikan ukuran layar (responsif)
      const numParticles = Math.floor((window.innerWidth * window.innerHeight) / 12000); 
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 1.5, // Kecepatan gerak X
          vy: (Math.random() - 0.5) * 1.5, // Kecepatan gerak Y
          radius: Math.random() * 1.5 + 1
        });
      }
    };

    window.addEventListener('mousemove', (e) => { mouse.x = e.x; mouse.y = e.y; });
    window.addEventListener('mouseout', () => { mouse.x = undefined; mouse.y = undefined; });
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.x += p.vx; p.y += p.vy;

        // Pantulan jika kena ujung layar
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Gambar Titik Node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(6, 182, 212, 0.6)'; // techBlue
        ctx.fill();

        // Hubungkan Garis Antar Node
        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${1 - dist / 120})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Hubungkan Garis dengan Mouse
        if (mouse.x && mouse.y) {
          let dx = p.x - mouse.x;
          let dy = p.y - mouse.y;
          let dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${1 - dist / 150})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 opacity-60 pointer-events-none" />;
};

// --- COMPONENT 2: Network Status Dashboard ---
const NetworkDashboard = () => {
  const [ping, setPing] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * (24 - 10 + 1) + 10));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 100 }}
      className="fixed bottom-6 right-6 w-64 bg-[#0f172a]/80 backdrop-blur-lg border border-techBlue/30 rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.15)] z-50 overflow-hidden hidden md:block"
    >
      <div className="bg-techBlue/10 border-b border-techBlue/20 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity size={14} className="text-techBlue animate-pulse" />
          <span className="text-xs font-mono font-bold text-techBlue tracking-wider">SYS_STATUS</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[10px] font-mono text-slate-300">ONLINE</span>
        </div>
      </div>
      
      <div className="p-4 space-y-2 font-mono text-xs text-slate-400">
        <div className="flex justify-between items-center">
          <span>Active Node:</span>
          <span className="text-white bg-white/5 px-1.5 py-0.5 rounded border border-white/10">ID-LMPNG-TBB</span>
        </div>
        <div className="flex justify-between items-center border-t border-white/5 pt-2">
          <span>Uptime:</span>
          <span className="text-green-400">99.99%</span>
        </div>
        <div className="flex justify-between items-center border-t border-white/5 pt-2">
          <span>Latency (Ping):</span>
          <span className="text-techBlue">{ping} ms</span>
        </div>
        <div className="flex justify-between items-center border-t border-white/5 pt-2">
          <span>Packets Dropped:</span>
          <span className="text-white">0.00%</span>
        </div>
      </div>
    </motion.div>
  );
};

// --- COMPONENT 3: Interactive Bouncy Lanyard Card ---
const LanyardCard = () => {
  const constraintsRef = useRef(null);

  return (
    // Memperkecil tinggi area drag agar tidak terlalu memakan space bawah
    <div className="relative w-full h-[480px] flex items-start justify-center pt-2" ref={constraintsRef}>
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.4}
        whileDrag={{ cursor: "grabbing", scale: 1.05, rotate: 5 }}
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ rotate: { repeat: Infinity, duration: 5, ease: "easeInOut" }, type: "spring", stiffness: 200, damping: 15 }}
        style={{ transformOrigin: "top center" }}
        className="flex flex-col items-center cursor-grab relative z-10"
      >
        {/* Tali Lanyard */}
        <div className="w-44 h-24 -mb-2 z-0 relative">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" preserveAspectRatio="none">
            <path d="M 0,0 C 30,60 45,90 50,100 C 55,90 70,60 100,0" fill="none" stroke="#06b6d4" strokeWidth="2.5" />
            <path d="M 0,0 C 30,60 45,90 50,100 C 55,90 70,60 100,0" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.6" />
          </svg>
        </div>

        {/* Jepitan Lanyard */}
        <div className="w-10 h-10 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 rounded-t-lg z-10 flex flex-col items-center border border-slate-600 shadow-md">
          <div className="w-3 h-3 rounded-full bg-slate-800 mt-1 shadow-inner"></div>
          <div className="w-6 h-4 border-2 border-slate-200 rounded-md mt-1 opacity-80"></div>
        </div>

        {/* Kartu ID */}
        <div className="relative w-[260px] bg-[#151f32] rounded-xl flex flex-col items-center p-1.5 shadow-2xl shadow-cyan-900/30 border border-white/10 overflow-hidden group">
           <div className="w-full bg-[#0f172a] rounded-t-lg py-2.5 flex items-center justify-between px-4 border-b border-techBlue/30 relative">
              <div className="absolute inset-0 bg-techBlue/5"></div>
              <Terminal size={14} className="text-techBlue z-10" />
              <span className="text-techBlue font-bold tracking-widest text-[10px] z-10">STAFF_ID</span>
              <Code size={14} className="text-techBlue z-10" />
           </div>
           
           <div className="w-full px-4 mt-4 relative">
              <div className="relative w-full aspect-[4/5] bg-slate-800 rounded-lg overflow-hidden border border-techBlue/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                {/* INGAT: Ganti '/saya.jpg' dengan foto asli Anda di folder public */}
                <img 
                  src="/saya.png" 
                  alt="M. Ansori Mubarok" 
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition duration-700"
                />
                <motion.div 
                  animate={{ top: ['-20%', '120%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 right-0 h-0.5 bg-techBlue shadow-[0_0_15px_#06b6d4] z-20 opacity-80"
                ></motion.div>
              </div>
           </div>

           <div className="w-full text-center mt-4 mb-2 px-2">
             <h2 className="text-[20px] font-black text-white tracking-tight leading-none group-hover:text-techBlue transition-colors">M.Ansori.M</h2>
             <p className="text-[10px] font-mono text-slate-400 mt-1 uppercase tracking-wide">Web Developer & Net Eng</p>
             <div className="mt-2 bg-techBlue/10 mx-6 py-1 rounded border border-techBlue/20">
                <p className="text-[10px] font-mono text-techBlue tracking-wider">NET-934-DEV</p>
             </div>
           </div>

           <div className="absolute bottom-3 right-3 w-6 h-6 rounded-full bg-gradient-to-tr from-techBlue to-purple-500 opacity-30 blur-[1px] animate-pulse"></div>
        </div>
      </motion.div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 150 } } };

  return (
    <div className="min-h-screen bg-darkBg text-slate-300 font-sans selection:bg-techBlue selection:text-white relative overflow-hidden">
      
      {/* 1. ANIMASI JARINGAN NODE */}
      <NetworkParticles />
      
      {/* 2. BACKGROUND GRID (di belakang partikel) */}
      <div className="fixed inset-0 z-0 opacity-15 pointer-events-none bg-[linear-gradient(to_right,#06b6d4_1px,transparent_1px),linear-gradient(to_bottom,#06b6d4_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* 3. WIDGET RADAR DASHBOARD */}
      <NetworkDashboard />

      {/* NAVBAR */}
      <nav className="fixed w-full z-50 bg-darkBg/90 backdrop-blur-md border-b border-techBlue/20 p-5 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
        <div className="max-w-7xl mx-auto flex justify-between items-center relative z-10">
          <span className="text-xl font-bold tracking-wider text-white flex items-center gap-2">
            <Terminal className="text-techBlue" size={24} />
            <span className="font-mono">M.Ansori.M</span>
          </span>
          <div className="hidden md:flex space-x-6 text-sm font-mono font-medium">
            {['About', 'Experience', 'Stack', 'Projects'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-techBlue transition-all">{`>_${item}`}</a>
            ))}
          </div>
          <a href="mailto:ansoritubaba@gmail.com" className="flex items-center gap-2 bg-techBlue/10 hover:bg-techBlue/20 text-techBlue font-mono px-4 py-2 rounded-lg text-sm border border-techBlue/20">
            <Mail size={16}/> Initialize_Contact()
          </a>
        </div>
      </nav>

      {/* REVISI: pt-32 diubah menjadi pt-24 agar tidak terlalu turun bawah */}
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-20 relative z-10">
        
        {/* REVISI: py-16 diubah menjadi pt-6 pb-16 agar area hero lebih naik merapat ke navbar */}
        <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 pt-6 pb-16 md:pt-10" id="about">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex-1 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-darkCard/80 backdrop-blur-sm px-4 py-1 rounded-full border border-techBlue/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-techBlue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-techBlue"></span>
              </span>
              <span className="text-xs font-mono text-techBlue tracking-widest uppercase">System Online</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight font-mono">
              Initialize M. Ansori<span className="animate-pulse text-techBlue">_</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl text-techBlue font-medium">
              Web Developer | Network Engineer | IT Infrastructure
            </h2>
            
            <p className="text-lg leading-relaxed max-w-xl text-slate-400">
              Computer Engineering graduate dengan expertise di development (Laravel stack) dan robust network architecture (MikroTik deployment). Berpengalaman memimpin IT Team untuk scalable solution, troubleshooting, serta digital transformation di bidang pendidikan.
            </p>
            
            <div className="pt-2 flex flex-wrap gap-3 text-sm text-techBlue/80 font-mono">
              <span className="bg-darkCard border border-white/5 px-3 py-1 rounded">@ansoritubaba</span>
              <span className="bg-darkCard border border-white/5 px-3 py-1 rounded flex items-center gap-1"><Activity size={12}/> Node: TBB, Lampung</span>
              <span className="bg-darkCard border border-white/5 px-3 py-1 rounded">Dev Stack: #Laravel #React</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex justify-center items-center">
            <LanyardCard />
          </motion.div>
        </section>

        <section className="py-20 border-t border-white/5" id="experience">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-mono font-bold text-white mb-8 flex items-center space-x-3">
                <Briefcase className="text-techBlue" size={24} />
                <span>$ Work_Experience</span>
              </h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:h-full before:w-px before:bg-gradient-to-b before:from-techBlue before:to-transparent">
                {workExperienceData.map((job, index) => (
                  <div key={index} className="relative pl-8 group">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-sm bg-darkBg border-2 border-techBlue group-hover:bg-techBlue transition-all duration-300"></div>
                    <h3 className="text-xl font-bold text-white group-hover:text-techBlue">{job.role}</h3>
                    <p className="text-techBlue font-mono text-sm mb-2 opacity-80">@{job.company} [{job.year}]</p>
                    <p className="text-slate-400 text-sm border-l border-white/10 pl-4 py-1">{job.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-mono font-bold text-white mb-8 flex items-center space-x-3">
                <GraduationCap className="text-techBlue" size={24} />
                <span>$ Education_Log</span>
              </h2>
              <div className="space-y-6">
                <div className="bg-darkCard p-6 rounded-xl border border-white/5 hover:border-techBlue/30 transition group">
                  <h3 className="text-xl font-bold text-white group-hover:text-techBlue">Universitas Islam Kadiri</h3>
                  <p className="text-techBlue mb-2">Computer Engineering (Web Developer specialization)</p>
                  <p className="text-slate-400 text-sm">Focus di security system design, automation, Decision Support System (DSS), dan Laravel-based application development.</p>
                  <div className="mt-4 font-mono text-slate-500 text-xs">2011 - 2015</div>
                </div>
                <div className="bg-darkCard p-6 rounded-xl border border-white/5 hover:border-techBlue/30 transition group">
                  <h3 className="text-xl font-bold text-white group-hover:text-techBlue">SMKS Al-Amien Kota Kediri</h3>
                  <p className="text-techBlue mb-2">Technical Computer & Network</p>
                  <p className="text-slate-400 text-sm">Lulusan berpengalaman di network management, MikroTik engineering, dan IT technical support.</p>
                  <div className="mt-4 font-mono text-slate-500 text-xs">2019 - 2021</div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="py-20 border-t border-white/5" id="stack">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-mono font-bold text-white mb-10 text-center">
              # Technical_Arsenal (Mix: IT-Mix)
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-sm">
              {[
                {icon: Code, title: "Dev_Development", stack: "PHP, Laravel, JS, React.js, MySQL, Blade, Filament, PWA"},
                {icon: Server, title: "Net_Engineering", stack: "MikroTik, TCP/IP, Linux Server, Infrastructure Management, Troubleshooting"},
                {icon: PenTool, title: "Eng_Design", stack: "UI/UX Engineering, Canva, Corel Draw, CapCut Pro (Video Editing)"},
                {icon: Database, title: "Gen_AITools", stack: "AI Prompting, iSpring Free, Interactive Assets Management"}
              ].map(stack => (
                <div key={stack.title} className="bg-darkCard/50 backdrop-blur-md p-6 rounded-lg border border-white/5 text-center hover:-translate-y-2 hover:border-techBlue transition-all">
                  <stack.icon className="text-techBlue mx-auto mb-4" size={32} />
                  <h3 className="font-bold text-white mb-2">{stack.title}</h3>
                  <p className="text-slate-400">{stack.stack}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-20 border-t border-white/5" id="projects">
          <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h2 className="text-3xl font-mono font-bold text-white mb-10 flex items-center space-x-3">
              <Layers className="text-techBlue" size={28} />
              <span>/Gallery_Modules</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projectGalleryData.map((project) => (
                <motion.div 
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-darkCard/40 backdrop-blur-sm p-6 rounded-2xl border border-white/5 hover:border-techBlue/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-300 group"
                >
                  <h3 className="text-xl font-bold text-white group-hover:text-techBlue transition-colors font-mono">{`> ${project.title}`}</h3>
                  <p className="text-xs text-techBlue font-mono mb-3">{project.category}</p>
                  
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto font-mono text-xs">
                    {project.stack.map(tag => (
                      <span key={tag} className="text-techBlue bg-darkBg border border-techBlue/30 px-2 py-1 rounded-sm shadow-[0_0_5px_rgba(6,182,212,0.2)]">{tag}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

      </main>
    </div>
  );
}

export default App;