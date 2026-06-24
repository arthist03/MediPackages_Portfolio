import { motion } from "motion/react";
import {
  Search,
  Activity,
  ShieldCheck,
  Zap,
  Database,
  Lock,
  Camera,
  WifiOff,
  Sparkles,
  Layers,
  BrainCircuit,
  Bot,
  Check,
  Globe2
} from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";

export default function Features() {
  return (
    <>
      <SEO
        title="Features — MediPackages"
        description="Explore MediPackages features: AI Smart Search, PMJAY & MAA Yojana business rules enforcement, OCR extraction, and offline mode for hospitals."
        keywords="MediPackages features, PMJAY tools, MAA Yojana, medical package search, AI medical packages"
      />
      <PageTransition className="pt-32 pb-24 mesh-bg relative overflow-hidden min-h-screen">
        {/* Floating background orbs */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-oceanic/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute top-[40%] right-[-5%] w-[400px] h-[400px] bg-electric/10 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px] animate-blob" style={{ animationDelay: '4s' }} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24 max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/60 backdrop-blur-md text-slate-800 font-bold text-sm mb-6 border border-white/80 shadow-sm shadow-oceanic/5">
              <Sparkles className="w-4 h-4 text-amber-500" /> Platform Capabilities
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-7xl font-extrabold mb-8 text-slate-900 tracking-tight leading-[1.1]"
            >
              Powerful features for <br />
              <span className="text-gradient">PMJAY & MAA Yojana.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed"
            >
              Discover how MediPackages streamlines your workflow with
              AI-powered tools designed specifically for medical package matching,
              package validation, and seamless compliance.
            </motion.p>
          </div>

          {/* Premium Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Large */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 glass-panel rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-500 border border-white/80 shadow-[0_8px_30px_rgba(0,82,212,0.06)] hover:shadow-[0_20px_40px_rgba(0,82,212,0.12)]"
            >
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-oceanic/10 via-electric/5 to-transparent rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150 group-hover:rotate-45"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-oceanic to-electric text-white flex items-center justify-center mb-8 shadow-lg shadow-oceanic/20">
                  <BrainCircuit size={32} strokeWidth={2} />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  AI Smart Search Engine
                </h3>
                <p className="text-slate-600 text-lg max-w-lg mb-10 font-medium leading-relaxed">
                  Powered by advanced LLMs, our search engine understands
                  complex medical terminology, abbreviations, and symptoms to
                  find the exact MAA YOJANA & PMJAY package you need instantly.
                </p>

                {/* Mock UI Element */}
                <div className="mt-auto bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white/80 flex items-center gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] group-hover:border-oceanic/30 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <Search className="text-oceanic" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="h-2.5 w-32 bg-slate-200 rounded-full mb-3 group-hover:bg-oceanic/20 transition-colors"></div>
                    <div className="h-2.5 w-64 max-w-full bg-slate-200 rounded-full group-hover:bg-electric/20 transition-colors"></div>
                  </div>
                  <div className="px-4 py-2 bg-gradient-to-r from-oceanic to-electric text-white text-sm font-bold rounded-xl shadow-md hidden sm:block">
                    Found (0.1s)
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Feature 2: Small */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-900/40 opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6 backdrop-blur-md border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-4">
                  Rules Engine
                </h3>
                <p className="text-slate-300 font-medium leading-relaxed text-sm sm:text-base">
                  Automatic enforcement of PMJAY combination rules. Blocks
                  invalid combinations (e.g., Surgical + ₹0 Medical) and ensures
                  100% compliance.
                </p>
                <div className="mt-auto flex items-center gap-2 text-emerald-400 font-bold text-sm bg-emerald-500/10 w-fit px-4 py-2 rounded-xl border border-emerald-500/20">
                  <Check size={16} /> 100% Compliant
                </div>
              </div>
            </motion.div>

            {/* Feature 3: Small */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 border border-white/80 shadow-[0_8px_30px_rgba(0,82,212,0.06)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 group-hover:from-amber-500/10 group-hover:to-orange-500/10 transition-colors duration-500"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Layers size={28} />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-4">
                  Implant Auto-Suggest
                </h3>
                <p className="text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
                  Intelligent matching automatically suggests the correct
                  implant packages based on the selected surgical procedures. No
                  more missed revenue!
                </p>
              </div>
            </motion.div>

            {/* Feature 4: Coming Soon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="md:col-span-2 glass-panel rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500 border border-white/80 shadow-[0_8px_30px_rgba(0,82,212,0.06)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-blue-500/5 group-hover:from-sky-500/10 group-hover:to-blue-500/10 transition-colors duration-500"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 text-white shadow-lg shadow-sky-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Globe2 size={28} />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-xs mb-3 w-fit">
                  <Sparkles size={12} /> Coming Soon
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                  CGHS & State MAA Yojana
                </h3>
                <p className="text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
                  We are expanding! Soon you will be able to search and validate packages across CGHS and all state-specific MAA Yojana variants.
                </p>
              </div>
            </motion.div>

            {/* Feature 5: OCR Extraction & Offline Mode */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-3 glass-panel rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden group border border-white/80 shadow-[0_8px_30px_rgba(0,82,212,0.06)] hover:shadow-[0_20px_40px_rgba(0,82,212,0.12)] hover:scale-[1.01] transition-transform duration-500"
            >
              <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-violet-500/20">
                    <Camera size={32} />
                  </div>
                  <h3 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                    OCR Extraction & Offline Mode
                  </h3>
                  <p className="text-slate-600 text-base sm:text-lg mb-8 font-medium leading-relaxed">
                    Snap a photo of medical documents to instantly extract
                    patient info and match packages. Plus, our local SQLite
                    database ensures you can search packages even without internet.
                  </p>
                  <ul className="space-y-4">
                    {[
                      "Photo to Package AI Matching",
                      "Works Anywhere (No Internet)",
                      "Seamless Cloud Sync",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm sm:text-base font-bold text-slate-700 bg-white/60 px-4 py-3 rounded-xl border border-white/80 w-full sm:w-fit shadow-sm"
                      >
                        <Zap size={18} className="text-violet-500 fill-violet-500 shrink-0" /> 
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full h-full min-h-[250px] bg-slate-900 rounded-[2rem] border-[6px] border-slate-800 p-6 relative overflow-hidden shadow-2xl flex items-center justify-center mt-6 md:mt-0">
                  {/* Abstract Data Viz */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent"></div>
                  <div className="relative flex items-center justify-center w-full h-full">
                    <div className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-violet-500/30 border-t-violet-500 animate-spin" style={{ animationDuration: "3s" }}></div>
                    <div
                      className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-fuchsia-500/30 border-b-fuchsia-500 animate-spin"
                      style={{
                        animationDirection: "reverse",
                        animationDuration: "2s",
                      }}
                    ></div>
                    <WifiOff className="absolute text-slate-400" size={32} />
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2 text-white text-xs font-bold">
                    <Database size={14} className="text-violet-400" /> Local Sync
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
