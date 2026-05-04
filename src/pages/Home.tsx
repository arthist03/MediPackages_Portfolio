import { motion } from "motion/react";
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Zap,
  Activity,
  Camera,
  WifiOff,
} from "lucide-react";
import { MagnetButton } from "@/components/MagnetButton";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <SEO
        title="Medical Package Finder"
        description="MediPackages helps hospitals and clinicians find PMJAY & MAA Yojana medical packages quickly using AI — surgical packages, package validation, and offline support."
        keywords="medi, medical packages, surgical packages, PMJAY, MAA Yojana, Maa Yojana, healthcare packages, hospital billing"
      />
      <PageTransition className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-24 lg:mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-oceanic/10 text-oceanic font-medium text-sm mb-8 border border-oceanic/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-oceanic opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-oceanic"></span>
                </span>
                Made for India's Healthcare 🇮🇳
              </div>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6 text-slate-900">
                Medical Package Finder, <br />
                <span className="text-gradient">powered by AI.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed">
                Navigate complex PMJAY & MAA Yojana medical packages with ease.
                Our platform uses AI to match patients with the right care
                packages and validate rules instantly.
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-oceanic/80 mb-6">
                Developed by AIIMS Jodhpur
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <MagnetButton
                  variant="primary"
                  className="flex items-center gap-2"
                  onClick={() => navigate("/get-started")}
                >
                  Try Our App <ArrowRight size={18} />
                </MagnetButton>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-oceanic" size={20} /> PMJAY
                  Compliant
                </div>
                <div className="flex items-center gap-2">
                  <WifiOff className="text-electric" size={20} /> Offline Mode
                  Ready
                </div>
              </div>
            </motion.div>

            {/* 3D iPhone Mockup (CSS/HTML representation) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
              className="relative perspective-1000 mx-auto w-full max-w-75 sm:max-w-85"
            >
              {/* Glow effect behind phone */}
              <div className="absolute inset-0 bg-linear-to-tr from-oceanic to-electric blur-[80px] opacity-30 rounded-full"></div>

              {/* Phone Frame */}
              <div className="relative z-10 bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-8 border-slate-800 transform rotate-[-4deg] sm:rotate-[-5deg] hover:rotate-0 transition-transform duration-700 ease-out">
                {/* Screen */}
                <div className="bg-slate-50 rounded-[2.25rem] overflow-hidden h-140 sm:h-170 relative flex flex-col">
                  {/* Notch */}
                  <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 rounded-b-3xl w-40 mx-auto z-20"></div>

                  {/* App Content */}
                  <div className="flex-1 bg-slate-50 pt-12 px-6 pb-6 flex flex-col gap-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-slate-500 font-medium">
                          Good morning,
                        </p>
                        <h3 className="font-display font-bold text-xl">
                          Dr. MediPackages
                        </h3>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-oceanic to-electric p-0.5">
                        <div className="w-full h-full bg-white rounded-full border-2 border-white overflow-hidden">
                          <img
                            src="https://picsum.photos/seed/doctor/100/100"
                            alt="Profile"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Search Bar */}
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-3">
                      <Search className="text-slate-400" size={20} />
                      <span className="text-slate-400 text-sm">
                        Search MAA packages...
                      </span>
                    </div>

                    {/* Cards */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-800">
                        AI Recommendations
                      </h4>

                      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-oceanic/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                          <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-oceanic/10 rounded-xl text-oceanic">
                              <Activity size={20} />
                            </div>
                            <span className="text-xs font-bold text-oceanic bg-oceanic/10 px-2 py-1 rounded-md">
                              Surgical
                            </span>
                          </div>
                          <h5 className="font-bold text-slate-900 mb-1">
                            Robotic CABG
                          </h5>
                          <p className="text-xs text-slate-500 mb-4">
                            Coronary Artery Bypass Grafting
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="font-display font-bold text-lg">
                              ₹1,50,000
                            </span>
                            <button className="text-xs font-semibold text-white bg-slate-900 px-4 py-2 rounded-full">
                              Select
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-electric/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                          <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-electric/10 rounded-xl text-electric">
                              <ShieldCheck size={20} />
                            </div>
                            <span className="text-xs font-bold text-electric bg-electric/10 px-2 py-1 rounded-md">
                              Auto-Suggest
                            </span>
                          </div>
                          <h5 className="font-bold text-slate-900 mb-1">
                            Cardiac Implant
                          </h5>
                          <p className="text-xs text-slate-500 mb-4">
                            Required for selected procedure
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="font-display font-bold text-lg">
                              ₹45,000
                            </span>
                            <button className="text-xs font-semibold text-white bg-slate-900 px-4 py-2 rounded-full">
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
                className="absolute -right-12 top-32 glass-panel p-4 rounded-2xl z-20 hidden xl:flex items-center gap-3 shadow-xl"
              >
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Verified</p>
                  <p className="text-[10px] text-slate-500">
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
                className="absolute -left-16 bottom-40 glass-panel p-4 rounded-2xl z-20 hidden xl:flex items-center gap-3 shadow-xl"
              >
                <div className="w-10 h-10 rounded-full bg-oceanic/10 flex items-center justify-center text-oceanic">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">AI Match</p>
                  <p className="text-[10px] text-slate-500">Found in 0.2s</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Floating Feature Showcase */}
        <section className="bg-slate-900 py-20 sm:py-24 lg:py-32 relative overflow-hidden">
          {/* Background Gradients */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-oceanic rounded-full mix-blend-multiply filter blur-[128px] opacity-40"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-electric rounded-full mix-blend-multiply filter blur-[128px] opacity-40"></div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-14 sm:mb-20">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">
                Everything you need to scale.
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Built for modern healthcare providers who demand speed,
                accuracy, and beautiful design.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Smart Search",
                  desc: "MediPackages LLM-powered search understands medical jargon and finds the exact package instantly.",
                  icon: Search,
                },
                {
                  title: "Business Rules Engine",
                  desc: "Automatic enforcement of PMJAY package combination rules. Never book invalid combinations again.",
                  icon: ShieldCheck,
                },
                {
                  title: "OCR Extraction",
                  desc: "Snap a photo of medical documents. AI extracts patient info and matches packages instantly.",
                  icon: Camera,
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="glass-panel-dark p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-oceanic/20 to-electric/20 flex items-center justify-center mb-6 border border-white/10 group-hover:border-electric/50 transition-colors">
                    <feature.icon className="text-electric" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>
    </>
  );
}
