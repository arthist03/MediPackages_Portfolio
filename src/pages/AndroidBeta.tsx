import { PageTransition } from "@/components/PageTransition";
import { ArrowRight, CheckCircle2, Smartphone, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import SEO from "@/lib/SEO";

const ANDROID_TESTING_LINK =
  "https://play.google.com/apps/testing/in.medi.packages";

export default function AndroidBeta() {
  return (
    <>
      <SEO
        title="Android Beta — MediPackages"
        description="Join MediPackages Android testing on Google Play to try PMJAY & MAA Yojana package search features before public release."
        keywords="MediPackages Android beta, PMJAY app, Maa Yojana app, join beta"
      />
      <PageTransition className="pt-32 pb-24 mesh-bg relative min-h-screen overflow-hidden">
        {/* Floating background orbs */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-oceanic/10 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '2s' }} />

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="glass-panel rounded-[3rem] border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden">
              <div className="relative p-10 sm:p-14 bg-gradient-to-br from-emerald-500/10 via-oceanic/5 to-white/50 border-b border-white/40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.15),transparent_50%)]" />
                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
                  <div className="w-24 h-24 rounded-3xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 shrink-0">
                    <Smartphone size={48} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100 rounded-full px-4 py-1.5 mb-5 border border-emerald-200">
                      <Sparkles className="w-3.5 h-3.5" /> Android Beta Program
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                      Join Android Open Testing
                    </h1>
                    <p className="text-slate-600 max-w-xl text-lg font-medium leading-relaxed">
                      No form is required. Open the tester link below, tap Become
                      a tester, and you will be in open testing immediately.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-10 sm:p-14 space-y-10 bg-white/50 backdrop-blur-sm">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900 flex items-start gap-4 shadow-sm">
                  <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-emerald-600" />
                  <p className="font-medium text-base">
                    Open the link, tap Become a tester, and Google Play will
                    show the open testing page immediately. You can then download the app.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    "Go to the tester link below.",
                    "Tap **Become a tester** and join open testing.",
                    "Install or update MediPackages from Google Play.",
                    "Please make sure you use the app after joining so testing is verified."
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-4 items-center bg-white border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] rounded-2xl p-5 hover:border-emerald-200 transition-colors group">
                      <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 text-sm font-extrabold flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        {idx + 1}
                      </span>
                      <p className="text-base text-slate-700 font-medium" dangerouslySetInnerHTML={{ __html: step.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900">$1</strong>') }} />
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                  <motion.a
                    href={ANDROID_TESTING_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 380, damping: 18 }}
                    className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-emerald-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-600/30 transition-shadow hover:shadow-xl hover:shadow-emerald-600/40"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    <span className="relative z-10 flex items-center gap-2">Open tester link <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></span>
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    </>
  );
}
