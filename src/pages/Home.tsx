import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Zap,
  Activity,
  Camera,
  WifiOff,
  Sparkles,
  Newspaper,
} from "lucide-react";
import { MagnetButton } from "@/components/MagnetButton";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";
import { useNavigate } from "react-router-dom";

let hasSyncedInSession = false;

export default function Home() {
  const navigate = useNavigate();

  const [isExpanded, setIsExpanded] = useState(true);
  const [showPaperAnimation, setShowPaperAnimation] = useState(!hasSyncedInSession);
  const [showShockwave, setShowShockwave] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing Feed...");

  useEffect(() => {
    const interval = setInterval(() => {
      setIsExpanded((prev) => !prev);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showPaperAnimation) {
      hasSyncedInSession = true;
      // Progress bar simulation (reaches 100% in 2.5s)
      const progressInterval = setInterval(() => {
        setAnimationProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 2;
        });
      }, 50);

      // Scifi status logs updates
      const statusTimer1 = setTimeout(() => setStatusText("Fetching RSS Feeds..."), 400);
      const statusTimer2 = setTimeout(() => setStatusText("AI News Classification..."), 1000);
      const statusTimer3 = setTimeout(() => setStatusText("Docking News to Widget..."), 1600);
      const statusTimer4 = setTimeout(() => setStatusText("Sync Complete!"), 2200);

      const timer = setTimeout(() => {
        setShowPaperAnimation(false);
        setShowShockwave(true);
        setShowTooltip(true);
        setTimeout(() => setShowShockwave(false), 800);
        setTimeout(() => setShowTooltip(false), 6000);
      }, 2500);

      return () => {
        clearInterval(progressInterval);
        clearTimeout(statusTimer1);
        clearTimeout(statusTimer2);
        clearTimeout(statusTimer3);
        clearTimeout(statusTimer4);
        clearTimeout(timer);
      };
    }
  }, [showPaperAnimation]);

  const handleNewsClick = () => {
    navigate("/newsletters");
  };

  const handleSkipAnimation = () => {
    setShowPaperAnimation(false);
    setShowShockwave(true);
    setShowTooltip(true);
    setTimeout(() => setShowShockwave(false), 800);
    setTimeout(() => setShowTooltip(false), 6000);
  };

  return (
    <>
      <SEO
        title="Medical Package Finder"
        description="MediPackages helps hospitals and clinicians find PMJAY & MAA Yojana medical packages quickly using AI — surgical packages, package validation, and offline support."
        keywords="medi, medical packages, surgical packages, PMJAY, MAA Yojana, Maa Yojana, healthcare packages, package matching"
      />
      <PageTransition className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 mesh-bg relative overflow-hidden">
        
        {/* Floating background orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-oceanic/10 rounded-full blur-[100px] animate-blob" />
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-electric/10 rounded-full blur-[80px] animate-blob" style={{ animationDelay: '2s' }} />

        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-24 lg:mb-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/60 backdrop-blur-md text-slate-800 font-bold text-sm mb-8 border border-white/80 shadow-sm shadow-oceanic/5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                Made for India's Healthcare 🇮🇳
              </div>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-8 text-slate-900">
                Medical Packages, <br />
                <span className="text-gradient">powered by AI.</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed font-medium">
                Navigate complex PMJAY & MAA Yojana medical packages with ease.
                Our platform uses advanced LLMs to match patients with the right care
                packages and validate rules instantly.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 mb-8 bg-slate-100/50 w-fit px-4 py-2 rounded-lg border border-slate-200/50">
                <ShieldCheck className="w-4 h-4 text-oceanic" /> Developed by AIIMS Jodhpur
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <MagnetButton
                  variant="primary"
                  className="flex items-center gap-2 px-8 py-4 text-lg shadow-[0_8px_20px_rgba(0,82,212,0.3)] hover:shadow-[0_12px_30px_rgba(0,82,212,0.4)] transition-shadow"
                  onClick={() => navigate("/get-started")}
                >
                  Try Our App <ArrowRight size={20} />
                </MagnetButton>
              </div>

              <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 text-sm text-slate-500 font-bold">
                <div className="flex items-center gap-2.5 bg-white/50 px-4 py-2 rounded-xl border border-white/60 shadow-sm">
                  <div className="p-1.5 bg-emerald-100 rounded-lg"><ShieldCheck className="text-emerald-600" size={18} /></div> PMJAY
                  Compliant
                </div>
                <div className="flex items-center gap-2.5 bg-white/50 px-4 py-2 rounded-xl border border-white/60 shadow-sm">
                  <div className="p-1.5 bg-amber-100 rounded-lg"><WifiOff className="text-amber-600" size={18} /></div> Offline Mode
                  Ready
                </div>
              </div>
            </motion.div>

            {/* 3D Premium Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
              className="relative perspective-1000 mx-auto w-full max-w-[320px] sm:max-w-[380px]"
            >
              {/* Glow effect behind phone */}
              <div className="absolute inset-0 bg-gradient-to-tr from-oceanic via-electric to-indigo-500 blur-[80px] opacity-40 rounded-full animate-pulse-slow"></div>

              {/* Phone Frame */}
              <div className="relative z-10 bg-slate-900 rounded-[3.5rem] p-3 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-[6px] border-slate-800 transform rotate-[-4deg] sm:rotate-[-5deg] hover:rotate-0 transition-transform duration-700 ease-out">
                {/* Side buttons */}
                <div className="absolute top-32 -left-[10px] w-1.5 h-12 bg-slate-800 rounded-l-md"></div>
                <div className="absolute top-48 -left-[10px] w-1.5 h-12 bg-slate-800 rounded-l-md"></div>
                <div className="absolute top-36 -right-[10px] w-1.5 h-20 bg-slate-800 rounded-r-md"></div>
                
                {/* Screen */}
                <div className="bg-slate-50 rounded-[2.5rem] overflow-hidden h-[600px] sm:h-[700px] relative flex flex-col border border-slate-700/50">
                  {/* Dynamic Island Notch */}
                  <div className="absolute top-3 inset-x-0 h-7 bg-black rounded-full w-32 mx-auto z-20 flex items-center justify-between px-3 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                    <div className="w-2 h-2 rounded-full bg-emerald-500/50 blur-[1px]"></div>
                  </div>

                  {/* App Content */}
                  <div className="flex-1 bg-slate-50 pt-16 px-6 pb-6 flex flex-col gap-6 overflow-hidden">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">
                          Good morning,
                        </p>
                        <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight">
                          Dr. Medipackages
                        </h3>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-oceanic to-electric p-0.5 shadow-lg shadow-oceanic/20">
                        <div className="w-full h-full bg-white rounded-full border-2 border-white overflow-hidden">
                          <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4"
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Search Bar */}
                    <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex items-center gap-3">
                      <Sparkles className="text-electric animate-pulse" size={20} />
                      <span className="text-slate-400 text-sm font-medium">
                        Search PMJAY packages...
                      </span>
                    </div>

                    {/* Cards */}
                    <div className="space-y-4">
                      <h4 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                        AI Matches <span className="bg-oceanic/10 text-oceanic text-[10px] px-2 py-0.5 rounded-full">New</span>
                      </h4>

                      <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.08)] border border-slate-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-oceanic/5 rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                          <div className="flex justify-between items-start mb-5">
                            <div className="w-10 h-10 bg-oceanic/10 rounded-xl text-oceanic flex items-center justify-center">
                              <Activity size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-xs font-bold text-oceanic bg-oceanic/10 border border-oceanic/20 px-2.5 py-1 rounded-lg">
                              Surgical
                            </span>
                          </div>
                          <h5 className="font-extrabold text-slate-900 text-lg mb-1 tracking-tight">
                            Robotic CABG
                          </h5>
                          <p className="text-xs text-slate-500 mb-5 font-medium">
                            Coronary Artery Bypass Grafting
                          </p>
                          <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                            <span className="font-display font-extrabold text-xl text-slate-900">
                              ₹1,50,000
                            </span>
                            <button className="text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 px-5 py-2.5 rounded-xl shadow-md transition-colors">
                              Select
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.08)] border border-slate-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                          <div className="flex justify-between items-start mb-5">
                            <div className="w-10 h-10 bg-emerald-100 rounded-xl text-emerald-600 flex items-center justify-center">
                              <ShieldCheck size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg">
                              Required
                            </span>
                          </div>
                          <h5 className="font-extrabold text-slate-900 text-lg mb-1 tracking-tight">
                            Cardiac Implant
                          </h5>
                          <p className="text-xs text-slate-500 mb-5 font-medium">
                            Mandatory for selected procedure
                          </p>
                          <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                            <span className="font-display font-extrabold text-xl text-slate-900">
                              ₹45,000
                            </span>
                            <button className="text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition-colors">
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -right-16 top-40 glass-panel p-4 rounded-2xl z-20 hidden xl:flex items-center gap-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border-white/80"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 border border-emerald-200/50">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">Verified Rule</p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Insurance Approved
                  </p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -left-20 bottom-48 glass-panel p-4 rounded-2xl z-20 hidden xl:flex items-center gap-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border-white/80"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-oceanic to-electric flex items-center justify-center text-white shadow-lg shadow-oceanic/30">
                  <Zap size={24} className="fill-amber-300 text-amber-300" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">AI Match</p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Found in 0.2s</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Floating Feature Showcase */}
        <section className="bg-slate-950 py-24 sm:py-32 relative overflow-hidden rounded-t-[3rem] mt-20">
          {/* Background Gradients */}
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-oceanic rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-electric rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16 sm:mb-24">
              <span className="text-oceanic font-bold tracking-widest uppercase text-sm mb-4 block">Premium Features</span>
              <h2 className="font-display text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">scale.</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl font-medium">
                Built for modern healthcare providers who demand speed,
                accuracy, and beautiful design.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "AI Smart Search",
                  desc: "MediPackages LLM-powered search understands complex medical jargon and finds the exact surgical package instantly.",
                  icon: Search,
                  color: "from-blue-500 to-cyan-500",
                  bg: "bg-blue-500/10 text-blue-400"
                },
                {
                  title: "Rules Engine",
                  desc: "Automatic enforcement of PMJAY & MAA package combination rules. Never book invalid combinations again.",
                  icon: ShieldCheck,
                  color: "from-emerald-500 to-teal-500",
                  bg: "bg-emerald-500/10 text-emerald-400"
                },
                {
                  title: "OCR Extraction",
                  desc: "Snap a photo of medical documents. Our AI extracts patient info and matches packages instantly without typing.",
                  icon: Camera,
                  color: "from-amber-500 to-orange-500",
                  bg: "bg-amber-500/10 text-amber-400"
                },
                {
                  title: "Healthcare News",
                  desc: "Swipe through premium, exclusive healthcare news & PMJAY updates tailored just for you.",
                  icon: Newspaper,
                  color: "from-purple-500 to-pink-500",
                  bg: "bg-purple-500/10 text-purple-400",
                  link: "/newsletters"
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: idx * 0.2, type: "spring", bounce: 0.2 }}
                  className="glass-panel-dark p-8 md:p-10 rounded-[2.5rem] group hover:-translate-y-3 transition-transform duration-500 border border-white/5 hover:border-white/20 relative overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500`} />
                  
                  {feature.link ? (
                    <div 
                      onClick={() => navigate(feature.link!)}
                      className="cursor-pointer h-full flex flex-col"
                    >
                      <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform duration-500 shadow-lg relative`}>
                        <feature.icon size={32} strokeWidth={2} />
                        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse shadow-lg shadow-red-500/50">NEW</div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed font-medium flex-1">
                        {feature.desc}
                      </p>
                      <div className="mt-8 pt-4 border-t border-white/5">
                        <button className="flex items-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] group-hover:scale-105 transition-all duration-300 w-full justify-center relative overflow-hidden">
                          <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
                          <span className="relative z-10 flex items-center gap-2">Tap to Read <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                        <feature.icon size={32} strokeWidth={2} />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed font-medium">
                        {feature.desc}
                      </p>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>

      {/* Floating Logo and Refresh animation */}
      <AnimatePresence>
        {showPaperAnimation && (
          <>
            {/* Clickable background dismiss backdrop blur */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{
                opacity: [0, 1, 1, 1, 0, 0],
                backdropFilter: ["blur(0px)", "blur(8px)", "blur(8px)", "blur(8px)", "blur(0px)", "blur(0px)"]
              }}
              transition={{
                duration: 2.5,
                times: [0, 0.2, 0.3, 0.7, 0.9, 1],
                ease: "easeInOut"
              }}
              className="fixed inset-0 bg-slate-950/65 z-[9990] pointer-events-auto"
              onClick={handleSkipAnimation}
            />

            <div className="fixed inset-0 m-auto w-[300px] sm:w-[340px] h-[400px] sm:h-[440px] z-[9991] pointer-events-none flex items-center justify-center">
              {/* Hologram Card Wrapper */}
              <motion.div
                initial={{ scale: 0.2, opacity: 0, rotateX: 75, rotateY: -45 }}
                animate={{
                  scale: [0.2, 1.1, 1, 1, 0.1, 0],
                  opacity: [0, 1, 1, 1, 1, 1],
                  rotateX: [75, 15, 0, 0, 45, 90],
                  rotateY: [-45, -10, 0, 0, -45, -90],
                  rotateZ: [0, 5, -5, -5, 180, 360],
                  x: ["0vw", "0vw", "0vw", "0vw", "25vw", "42vw"],
                  y: ["0vh", "0vh", "0vh", "0vh", "25vh", "42vh"],
                }}
                transition={{
                  duration: 2.5,
                  times: [0, 0.2, 0.3, 0.7, 0.9, 1],
                  ease: [0.25, 1, 0.5, 1]
                }}
                className="w-full h-full bg-slate-950/90 backdrop-blur-3xl border border-purple-500/40 rounded-3xl p-6 flex flex-col justify-between shadow-[0_0_60px_rgba(168,85,247,0.3)] relative overflow-hidden pointer-events-auto"
              >
                {/* Scanline Sweep Animation */}
                <motion.div
                  animate={{ y: ["-10%", "280%"] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80 blur-[2px] z-20"
                />
                
                {/* Grid background overlay inside the card */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(147,51,234,0.03)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />

                {/* Glowing internal nodes */}
                <div className="absolute -top-12 -left-12 w-28 h-28 bg-purple-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-12 -right-12 w-28 h-28 bg-cyan-500/10 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col gap-4">
                  {/* Header Section */}
                  <div className="flex items-center justify-between pb-2.5 border-b border-purple-500/20">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-purple-400 animate-pulse" />
                      <span className="text-[10px] uppercase font-black tracking-widest text-purple-400">AI Health News Sync</span>
                    </div>
                    <span className="text-[8px] text-cyan-400 font-bold bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">Active</span>
                  </div>

                  {/* Syncing Info & Progress */}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-white tracking-wide">Updating news index...</h4>
                      <p className="text-[10px] text-slate-400 leading-normal font-medium">
                        Fetching latest healthcare publications, AIIMS research, and PMJAY announcements.
                      </p>
                    </div>

                    {/* Progress Loader Bar */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-cyan-400 tracking-wider animate-pulse">{statusText}</span>
                        <span className="text-purple-400 font-bold">{animationProgress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-full transition-all duration-75"
                          style={{ width: `${animationProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Why animation description */}
                  <div className="bg-purple-950/35 border border-purple-500/10 rounded-xl p-3 space-y-1 mt-2">
                    <div className="flex items-center gap-1.5 text-[8px] font-extrabold text-purple-300 uppercase tracking-widest">
                      <Newspaper size={11} className="text-purple-400" />
                      <span>Holographic Docking</span>
                    </div>
                    <p className="text-[9px] text-purple-200/80 leading-relaxed font-medium">
                      The card collapses & fades to visually dock the newly compiled health article feed directly into the floating widget below.
                    </p>
                  </div>
                </div>

                {/* Footer and Skip button */}
                <div className="relative z-10 pt-3 border-t border-white/5 space-y-2.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSkipAnimation();
                    }}
                    className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.98] border border-white/10 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md pointer-events-auto"
                  >
                    <span>Skip Sync</span>
                    <ArrowRight size={14} />
                  </button>
                  <div className="flex justify-between items-center text-[7px] text-white/30 tracking-widest uppercase font-bold px-1">
                    <span>System Status: OK</span>
                    <div className="flex gap-1">
                      <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping" />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Glowing Particle Trails flying behind the paper to the FAB */}
              <AnimatePresence>
                {showPaperAnimation && (
                  <>
                    {/* Particle 1 */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                      animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 0.8, 0],
                        x: [0, 15, 30, 42],
                        y: [0, 15, 30, 42],
                      }}
                      transition={{ delay: 1.8, duration: 0.5, ease: "easeOut" }}
                      className="absolute w-2 h-2 rounded-full bg-purple-400 blur-[1px] shadow-[0_0_10px_#bf5af2]"
                    />
                    {/* Particle 2 */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                      animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 0.8, 0],
                        x: [0, 10, 25, 42],
                        y: [0, 20, 35, 42],
                      }}
                      transition={{ delay: 1.9, duration: 0.5, ease: "easeOut" }}
                      className="absolute w-2 h-2 rounded-full bg-cyan-400 blur-[1px] shadow-[0_0_10px_#0a84ff]"
                    />
                  </>
                )}
              </AnimatePresence>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Settle shockwave ring */}
      <AnimatePresence>
        {showShockwave && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0.8, borderWidth: "4px" }}
            animate={{ scale: 2.5, opacity: 0, borderWidth: "1px" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="fixed bottom-6 right-6 w-[52px] h-[52px] rounded-full border border-purple-400 pointer-events-none z-[998]"
            style={{
              boxShadow: "0 0 20px rgba(168,85,247,0.4)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Interactive, bouncing tooltip above the FAB */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              y: [0, -6, 0], 
              scale: 1 
            }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{
              y: {
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut"
              },
              duration: 0.3
            }}
            className="fixed bottom-24 right-6 z-[9999] bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-sans text-xs py-3 px-4 rounded-2xl shadow-[0_10px_25px_-5px_rgba(168,85,247,0.5)] border border-purple-400/40 flex items-center gap-3 max-w-[280px] cursor-pointer select-none pointer-events-auto"
            onClick={handleNewsClick}
          >
            <Sparkles size={14} className="text-amber-300 animate-pulse flex-shrink-0" />
            <div className="flex flex-col gap-0.5">
              <span className="font-extrabold tracking-wider uppercase text-[10px] text-purple-200">Latest News Synced!</span>
              <span className="text-slate-100 text-[11px] leading-normal font-medium">Tap to read exclusive health & PMJAY updates.</span>
            </div>
            {/* Triangular pointer decoration */}
            <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-indigo-600 rotate-45 border-r border-b border-purple-400/40" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleNewsClick}
        layout
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          y: {
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }
        }}
        className={`fixed bottom-6 right-6 z-[999] bg-slate-950/95 text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)] border border-purple-500/30 hover:border-purple-400 active:scale-95 cursor-pointer overflow-hidden ${
          isExpanded ? "px-5 h-[52px] gap-2.5" : "w-[52px] h-[52px] p-0"
        }`}
        style={{
          transition: "background-color 0.3s, border-color 0.3s, box-shadow 0.3s"
        }}
      >
        <div className="relative flex items-center justify-center flex-shrink-0">
          {/* High-tech orbit rings */}
          {!isExpanded && (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                className="absolute w-8 h-8 rounded-full border border-dashed border-purple-500/40 pointer-events-none"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                className="absolute w-9 h-9 rounded-full border border-dotted border-cyan-500/40 pointer-events-none"
              />
            </>
          )}
          <Newspaper size={18} className="text-purple-400 relative z-10 animate-pulse" />
        </div>
        <AnimatePresence>
          {isExpanded && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.3 }}
              className="whitespace-nowrap text-xs font-black uppercase tracking-widest text-purple-200"
            >
              Latest News
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
