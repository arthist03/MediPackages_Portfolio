import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";
import {
  Terminal,
  ShieldCheck,
  Zap,
  Cpu,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

// Lazy-load decorative fonts only when this page renders (saves ~800KB globally)
const DECORATIVE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Righteous&family=Bungee&family=Cinzel+Decorative:wght@700&family=Creepster&family=Eater&family=Fascinate+Inline&family=Fredoka+One&family=Kumar+One+Outline&family=Major+Mono+Display&family=Megrim&family=Monoton&family=Nabla&family=Orbitron:wght@700&family=Pacifico&family=Permanent+Marker&family=Press+Start+2P&family=Rubik+Glitch&family=Rubik+Iso&family=Rye&family=Satisfy&family=Special+Elite&family=Syncopate:wght@700&display=swap";

const fonts = [
  "'Righteous', sans-serif",
  "'Orbitron', sans-serif",
  "'Cinzel Decorative', serif",
  "'Press Start 2P', cursive",
  "'Syncopate', sans-serif",
  "'Bungee', sans-serif",
  "'Pacifico', cursive",
  "'Fredoka One', sans-serif",
  "'Creepster', system-ui",
  "'Satisfy', cursive",
  "'Major Mono Display', monospace",
  "'Monoton', cursive",
  "'Permanent Marker', cursive",
  "'Rubik Glitch', system-ui",
  "'Rubik Iso', sans-serif",
  "'Special Elite', system-ui",
  "'Nabla', system-ui",
  "'Rye', cursive",
  "'Megrim', system-ui",
  "'Fascinate Inline', cursive",
  "'Eater', system-ui",
  "'Kumar One Outline', cursive"
];

const colors = [
  "#ff0055", // Hot Pink
  "#00ffcc", // Neon Aqua
  "#ffcc00", // Bright Yellow
  "#ff3300", // Neon Red/Orange
  "#33ff00", // Neon Green
  "#cc00ff", // Neon Purple
  "#0099ff", // Electric Blue
  "#ff9900", // Gold/Orange
  "#ff00ff", // Magenta
  "#ffffff"  // Crisp White
];

export default function AboutUs() {
  const baseUrl = import.meta.env.BASE_URL;

  // Dynamically inject the decorative fonts stylesheet on mount
  useEffect(() => {
    const linkId = "decorative-fonts-stylesheet";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = DECORATIVE_FONTS_URL;
      document.head.appendChild(link);
    }
    return () => {
      const existing = document.getElementById(linkId);
      if (existing) existing.remove();
    };
  }, []);

  const [fontStyle, setFontStyle] = useState({
    fontFamily: fonts[0],
    transform: 'rotate(0deg) scale(1) translateY(0px)',
    color: colors[0],
    textShadow: '0 0 12px rgba(99, 102, 241, 0.4)',
    letterSpacing: '0.02em'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const randomFont = fonts[Math.floor(Math.random() * fonts.length)];
      const randomRotation = Math.floor(Math.random() * 14) - 7; // -7deg to +7deg
      const randomScale = (Math.random() * 0.25 + 0.9).toFixed(2); // 0.9 to 1.15
      const randomTranslateY = Math.floor(Math.random() * 6) - 3; // -3px to +3px
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const randomLetterSpacing = (Math.random() * 0.2 - 0.05).toFixed(2) + "em";
      const shadowColor = colors[Math.floor(Math.random() * colors.length)];

      setFontStyle({
        fontFamily: randomFont,
        transform: `rotate(${randomRotation}deg) scale(${randomScale}) translateY(${randomTranslateY}px)`,
        color: randomColor,
        textShadow: `0 0 10px ${shadowColor}, 0 0 20px ${shadowColor}60`,
        letterSpacing: randomLetterSpacing
      });
    }, 100); // 100ms is ultra-fast, dynamic, and hyper-kinetic
    return () => clearInterval(interval);
  }, []);

  const teamMembers = [
    {
      name: "Arth Kadiya",
      role: "Lead Developer & System Architect",
      institution: "Masters in MedTech, IIT-AIIMS Jodhpur",
      img: "1.jpg",
      linkedin: "https://arth-portfolio.vercel.app/",
      skills: ["React", "TypeScript", "FastAPI", "Database Architecture", "NLP Engine"],
      credo: "Software in healthcare must be deterministic, offline-first, and zero-latency."
    },
    {
      name: "Dr. Fahim C.",
      role: "Lead Developer iOS & Clinical NLP",
      institution: "MBBS & Masters-Phd in MedTech, IIT-AIIMS Jodhpur",
      img: "2.jpg",
      linkedin: "#",
      skills: ["Swift / iOS", "CoreML", "Clinical NLP", "Python Backend"],
      credo: "Code should fit clinical workflows seamlessly, eliminating package search friction for doctors."
    },
    {
      name: "Dr. Ravi Jadav",
      role: "Clinical Associate & Developer",
      institution: "MBBS & Masters in MedTech, IIT-AIIMS Jodhpur",
      img: "3.jpg",
      linkedin: "https://www.linkedin.com/in/drravijadav/",
      skills: ["Clinical Workflows", "Rule Engine Compiler", "Python", "Data Extraction"],
      credo: "Bridging the gap between medical guideline accuracy and compiler-level execution."
    },
    {
      name: "Dr. Anubhav Gupta",
      role: "Mentor & Clinical Advisor",
      institution: "Associate Professor, Transfusion Medicine, AIIMS Jodhpur",
      img: "4.jpg",
      linkedin: "https://www.linkedin.com/in/anubhav-gupta-05b94080/",
      skills: ["Clinical Guideline Design", "Hospital Management Systems", "Healthcare Policy Compliance"],
      credo: "Empowering frontline workers with automated decision systems directly at point of care."
    }
  ];

  const stats = [
    { label: "Search Latency", value: "< 12ms", desc: "Local trie-indexing search speed", icon: Zap, color: "text-amber-400" },
    { label: "Precision Rate", value: "99.99%", desc: "Accurate PMJAY package recommendation", icon: ShieldCheck, color: "text-emerald-400" },
    { label: "Compiled Rules", value: "4,800+", desc: "Guidelines loaded directly on client", icon: Cpu, color: "text-electric" },
    { label: "Data Security", value: "100% Local", desc: "Patient data never leaves your terminal", icon: Terminal, color: "text-violet" }
  ];

  return (
    <>
      <SEO
        title="About Our Engineering Team — MediPackages"
        description="Meet the doctors and software architects from IIT-AIIMS Jodhpur building India's most precise offline-first PMJAY and MAA Yojana compliance platform."
        keywords="MediPackages team, PMJAY compiler, clinical rule engine, medical developers India, IIT AIIMS Jodhpur"
      />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bungee&family=Cinzel+Decorative:wght@700&family=Creepster&family=Eater&family=Fascinate+Inline&family=Fredoka+One&family=Kumar+One+Outline&family=Major+Mono+Display&family=Megrim&family=Monoton&family=Nabla&family=Orbitron:wght@700&family=Pacifico&family=Permanent+Marker&family=Press+Start+2P&family=Righteous&family=Rubik+Glitch&family=Rubik+Iso&family=Rye&family=Satisfy&family=Special+Elite&family=Syncopate:wght@700&display=swap');
      `}</style>
      <PageTransition className="pt-32 pb-24 bg-slate-950 text-slate-100 min-h-screen relative overflow-hidden">
        {/* Glow gradients */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-electric/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-violet/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[40%] left-[20%] w-[800px] h-[400px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-electric/95 shadow-2xl mb-6 backdrop-blur-md"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Engineered for Absolute Precision
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-black mb-8 tracking-tight leading-[1.1] text-white"
            >
              Where Clinical Insight <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-500 animate-shimmer bg-[length:200%_auto]">
                Meets Pure Engineering.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-400 font-light leading-relaxed mb-12"
            >
              Indian medical package identification under PMJAY and MAA Yojana schemes shouldn't require navigating
              hundreds of complex rules manually. MediPackages is built by medical-tech developers who
              demand sub-millisecond search speeds, strict clinical validation, and 100% offline security.
            </motion.p>
          </div>

          {/* Developer Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-32">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/80 hover:border-slate-700/80 rounded-3xl p-6 shadow-2xl transition-all duration-300 group hover:shadow-[0_8px_30px_rgba(0,128,255,0.05)]"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-slate-400 text-sm font-semibold tracking-wide">{stat.label}</span>
                    <Icon className={`${stat.color} w-5 h-5 group-hover:scale-110 transition-transform`} />
                  </div>
                  <div className="text-3xl font-black text-white tracking-tight mb-2">{stat.value}</div>
                  <div className="text-slate-500 text-xs leading-normal">{stat.desc}</div>
                </motion.div>
              );
            })}
          </div>

          {/* The Synergy Section */}
          <div className="max-w-6xl mx-auto mb-32 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-400 mb-2 block">The Pedigree Synergy</span>
                <h2 className="font-display text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
                  Where Medical Logic & Software Architecture Align.
                </h2>
                <p className="text-slate-400 font-light leading-relaxed mb-6">
                  Most healthcare software fails because it is built by generalist engineering agencies who don't understand the complex protocols of hospital operations.
                </p>
                <p className="text-slate-400 font-light leading-relaxed mb-8">
                  MediPackages is built by a specialized team of clinical and software experts trained at the unique intersection of medicine and technology at AIIMS and IIT Jodhpur. We live in both worlds. We design clinical logic directly into the software's structural algorithms.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">Deterministic Compilation</h4>
                      <p className="text-slate-500 text-xs mt-1">We compile static PMJAY guideline trees locally so that queries do not drift or fail due to network availability.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">Offline Local SQLite Search</h4>
                      <p className="text-slate-500 text-xs mt-1">Hospital computers operate in complex IT networks. Our app runs zero-dependency local indices that require no internet connection.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative rounded-[2rem] overflow-hidden aspect-video shadow-2xl border border-slate-800/80 group">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>
                <img
                  src={`${baseUrl}Together.jpg`}
                  alt="Team walking together at IIT-AIIMS Jodhpur MedTech Department"
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 relative z-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <p className="text-white font-bold text-lg leading-tight md:text-xl drop-shadow-md">
                    "Bridging medical practice and code integrity, one compliance package at a time."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="max-w-6xl mx-auto mb-32">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight flex items-center justify-center flex-wrap gap-x-2">
                <span>Meet the</span>
                <span
                  className="inline-flex items-center justify-center font-black lowercase overflow-visible select-none shrink-0 w-32 md:w-44 h-12 md:h-16"
                  style={{
                    fontFamily: fontStyle.fontFamily,
                    transform: fontStyle.transform,
                    color: fontStyle.color,
                    background: "none",
                    WebkitBackgroundClip: "unset",
                    WebkitTextFillColor: fontStyle.color,
                    textShadow: fontStyle.textShadow,
                    letterSpacing: fontStyle.letterSpacing,
                    transition: "none",
                    lineHeight: 1
                  }}
                >
                  fab
                </span>
                <span>team</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group bg-slate-900/30 border border-slate-800/80 hover:border-slate-700/80 rounded-3xl p-5 shadow-2xl flex flex-col justify-between transition-all duration-500 hover:shadow-[0_15px_40px_rgba(0,128,255,0.08)] relative overflow-hidden"
                >
                  <div className="relative">
                    {/* Visual profile photo */}
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative overflow-hidden rounded-2xl aspect-square mb-5 bg-slate-950 border border-slate-850 shadow-inner group-hover:border-electric/30 transition-all duration-500"
                    >
                      <img
                        src={`${baseUrl}${member.img}`}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0 relative z-10"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>
                    </a>

                    <h3 className="font-bold text-lg text-white group-hover:text-electric transition-colors tracking-tight">
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                        {member.name}
                      </a>
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 mt-1">{member.role}</p>
                    <p className="text-[10px] font-bold text-indigo-400 mt-1 tracking-wide uppercase">
                      {member.institution}
                    </p>

                    {/* Developer credo / quote */}
                    <div className="mt-4 border-l border-slate-800 pl-3">
                      <p className="text-[11px] text-slate-500 italic leading-relaxed">
                        "{member.credo}"
                      </p>
                    </div>
                  </div>

                  <div>
                    {/* Skills Tag Drawer */}
                    <div className="mt-5 flex flex-wrap gap-1">
                      {member.skills.slice(0, 3).map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md bg-slate-950/60 border border-slate-800 text-[9px] font-mono text-slate-400 uppercase tracking-tight"
                        >
                          {skill}
                        </span>
                      ))}
                      {member.skills.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded-md bg-slate-950/60 border border-slate-850 text-[9px] font-mono text-slate-500">
                          +{member.skills.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Click to know more */}
                    <div className="mt-5 pt-4 border-t border-slate-900/50 flex justify-center">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-electric transition-colors flex items-center gap-1 text-xs font-bold font-mono group/btn"
                      >
                        click to know more
                        <ArrowRight size={12} className="text-slate-500 group-hover/btn:translate-x-0.5 transition-transform duration-200 ml-1" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </PageTransition>
    </>
  );
}
