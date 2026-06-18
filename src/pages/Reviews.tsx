import { motion } from "motion/react";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";
import { PlayCircle, Stethoscope, ShieldCheck, Cpu } from "lucide-react";

export default function Reviews() {
  return (
    <>
      <SEO
        title="AIIMS Jodhpur App Launch — MediPackages"
        description="Watch the official App Launch ceremony and testimonial video of the MediPackages platform from AIIMS Jodhpur."
        keywords="MediPackages app launch, AIIMS Jodhpur app launch, PMJAY search review, MAA Yojana validation"
      />
      <PageTransition className="pt-32 pb-24 mesh-bg relative min-h-screen overflow-hidden flex flex-col justify-center">
        {/* Floating background decorative orbs */}
        <div className="absolute top-[15%] left-[10%] w-[350px] h-[350px] bg-oceanic/10 rounded-full blur-[90px] animate-blob pointer-events-none" />
        <div className="absolute bottom-[15%] right-[10%] w-[450px] h-[450px] bg-electric/10 rounded-full blur-[100px] animate-blob pointer-events-none" style={{ animationDelay: "2s" }} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/60 backdrop-blur-md text-oceanic text-sm font-bold border border-white/80 mb-6 shadow-sm shadow-oceanic/5"
            >
              <PlayCircle className="w-4 h-4 text-oceanic animate-pulse" /> AIIMS Jodhpur App Launch
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight"
            >
              AIIMS Jodhpur <span className="text-gradient">App Launch</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 text-lg sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed"
            >
              Watch the official launch ceremony and presentation of the MediPackages platform from AIIMS Jodhpur.
            </motion.p>
          </div>

          {/* Premium Video Player Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.2 }}
            className="p-3 sm:p-4 bg-white/40 backdrop-blur-md border border-white/60 rounded-[2rem] shadow-[0_20px_50px_rgba(0,82,212,0.15)] overflow-hidden relative group hover:scale-[1.005] duration-300"
          >
            {/* Aspect ratio box for 16:9 responsive YouTube Embed */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black border border-slate-200/50">
              <iframe
                src="https://www.youtube.com/embed/RpWrbsn_PYc?autoplay=1&mute=1&loop=1&playlist=RpWrbsn_PYc&controls=1&rel=0&modestbranding=1"
                title="AIIMS Jodhpur App Launch"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full border-0"
              ></iframe>
            </div>
          </motion.div>

          {/* Key Platform Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            {[
              {
                icon: Stethoscope,
                title: "Clinical-Focused Design",
                desc: "Finely tuned to meet hospital workflows, helping clinicians locate relevant codes in seconds.",
                color: "text-sky-600 bg-sky-500/10"
              },
              {
                icon: ShieldCheck,
                title: "Compliance Safeguard",
                desc: "Protects surgical pre-authorizations against rule overlaps and potential claim denials.",
                color: "text-emerald-600 bg-emerald-500/10"
              },
              {
                icon: Cpu,
                title: "Smart Search Engine",
                desc: "Validates PMJAY & MAA Yojana guidelines dynamically to secure standard rates.",
                color: "text-indigo-600 bg-indigo-500/10"
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  className="bg-white/70 backdrop-blur-md border border-white/60 p-6 rounded-2xl shadow-sm flex flex-col gap-4 text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.color}`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-800 text-base mb-1.5">{feature.title}</h3>
                    <p className="text-slate-500 text-xs font-medium leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </PageTransition>
    </>
  );
}
