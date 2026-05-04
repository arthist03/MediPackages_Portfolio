import { PageTransition } from "@/components/PageTransition";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
      <PageTransition className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-4xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="relative p-8 sm:p-10 bg-linear-to-br from-oceanic/10 to-electric/10 border-b border-slate-200">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,128,255,0.2),transparent_50%)]" />
                <div className="relative z-10">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-oceanic bg-white/80 rounded-full px-3 py-1 mb-4">
                    Android Beta Program
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
                    Join Android Open Testing
                  </h1>
                  <p className="text-slate-600 max-w-xl">
                    No form is required. Open the tester link below, tap Become
                    a tester, and you will be in open testing.
                  </p>
                </div>
              </div>

              <div className="p-8 sm:p-10 space-y-8">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                  <p>
                    Open the link, tap Become a tester, and Google Play will
                    show the open testing page like your reference image.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-3 items-start bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                    <span className="w-6 h-6 rounded-full bg-oceanic/10 text-oceanic text-xs font-bold flex items-center justify-center mt-0.5">
                      1
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Go to the tester link below.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                    <span className="w-6 h-6 rounded-full bg-oceanic/10 text-oceanic text-xs font-bold flex items-center justify-center mt-0.5">
                      2
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Tap <strong>Become a tester</strong> and join open
                      testing.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                    <span className="w-6 h-6 rounded-full bg-oceanic/10 text-oceanic text-xs font-bold flex items-center justify-center mt-0.5">
                      3
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Install or update MediPackages from Google Play.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                    <span className="w-6 h-6 rounded-full bg-oceanic/10 text-oceanic text-xs font-bold flex items-center justify-center mt-0.5">
                      4
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Please make sure you use the app after joining so testing
                      is verified.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <motion.a
                    href={ANDROID_TESTING_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 380, damping: 18 }}
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-oceanic via-sky-500 to-electric px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-oceanic/25 ring-1 ring-white/20 transition-shadow hover:shadow-2xl hover:shadow-oceanic/30"
                  >
                    <span className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="relative z-10">Open tester link</span>
                    <motion.span
                      className="relative z-10"
                      initial={false}
                      animate={{ x: 0 }}
                      whileHover={{ x: 4 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 20,
                      }}
                    >
                      <ArrowRight size={16} />
                    </motion.span>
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
