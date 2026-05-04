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
      <PageTransition className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-6xl font-bold mb-6 text-slate-900 tracking-tight"
            >
              Powerful features for <br />
              <span className="text-gradient">PMJAY & MAA Yojana.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600"
            >
              Discover how MediPackages streamlines your workflow with
              AI-powered tools designed specifically for medical billing,
              package validation, and PMJAY compliance.
            </motion.p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[320px]">
            {/* Feature 1: Large */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-oceanic/10 to-electric/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-oceanic/10 text-oceanic flex items-center justify-center mb-6">
                  <Search size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  AI Smart Search
                </h3>
                <p className="text-slate-600 max-w-md mb-8">
                  Powered by MediPackages LLM, our search engine understands
                  complex medical terminology, abbreviations, and symptoms to
                  find the exact MAA YOJANA & PMJAY package you need in seconds.
                </p>

                {/* Mock UI Element */}
                <div className="mt-auto bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center gap-3">
                  <Search className="text-slate-400" size={20} />
                  <div className="flex-1">
                    <div className="h-2 w-24 bg-slate-200 rounded mb-2"></div>
                    <div className="h-2 w-48 bg-slate-200 rounded"></div>
                  </div>
                  <div className="px-3 py-1 bg-oceanic/10 text-oceanic text-xs font-bold rounded-md">
                    Found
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
              className="bg-slate-900 rounded-3xl p-8 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/network/400/400')] opacity-10 mix-blend-overlay group-hover:opacity-20 transition-opacity duration-500"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center mb-6 backdrop-blur-sm">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Business Rules Engine
                </h3>
                <p className="text-slate-400 text-sm">
                  Automatic enforcement of PMJAY combination rules. Blocks
                  invalid combinations (e.g., Surgical + ₹0 Medical) and ensures
                  100% compliance.
                </p>
              </div>
            </motion.div>

            {/* Feature 3: Small */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-electric/10 rounded-3xl p-8 border border-electric/20 relative overflow-hidden group"
            >
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-white text-electric shadow-sm flex items-center justify-center mb-6">
                  <Activity size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Implant Auto-Suggest
                </h3>
                <p className="text-slate-600 text-sm">
                  Intelligent matching automatically suggests the correct
                  implant packages based on the selected surgical procedures. No
                  more missed implants!
                </p>
              </div>
            </motion.div>

            {/* Feature 4: Large */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden group"
            >
              <div className="relative z-10 h-full flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mb-6">
                    <Camera size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    OCR Extraction & Offline Mode
                  </h3>
                  <p className="text-slate-600 mb-6">
                    Snap a photo of medical documents to instantly extract
                    patient info and match packages. Plus, our local SQLite
                    database ensures you can search packages even without an
                    internet connection.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Photo to Package AI",
                      "Works Anywhere",
                      "FastAPI Backend Sync",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm font-medium text-slate-700"
                      >
                        <Zap size={16} className="text-electric" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full md:w-1/2 h-full min-h-50 bg-slate-50 rounded-2xl border border-slate-100 p-4 relative">
                  {/* Abstract Data Viz */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-4 border-oceanic/20 border-t-oceanic animate-spin"></div>
                    <div
                      className="absolute w-24 h-24 rounded-full border-4 border-electric/20 border-b-electric animate-spin"
                      style={{
                        animationDirection: "reverse",
                        animationDuration: "2s",
                      }}
                    ></div>
                    <WifiOff className="absolute text-slate-400" size={24} />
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
