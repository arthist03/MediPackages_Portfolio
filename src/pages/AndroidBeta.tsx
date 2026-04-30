import { PageTransition } from "@/components/PageTransition";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const ANDROID_TESTING_LINK =
  "https://play.google.com/apps/testing/in.medi.packages";

const steps = [
  "Go to the testing link below.",
  "Tap Become a tester to join the open testing program.",
  "Once you see the open testing screen, install or update the app.",
  "Use the app after installation and share feedback if needed.",
];

export default function AndroidBeta() {
  return (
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
                  We removed the signup form for Android. Use the Play testing
                  link below, become a tester, and then install the app from the
                  open testing program.
                </p>
              </div>
            </div>

            <div className="p-8 sm:p-10 space-y-8">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                <p>
                  Tap the tester link, choose Become a tester, and you’ll land
                  in the open testing flow shown in your reference.
                </p>
              </div>

              <div className="space-y-3">
                {steps.map((step, index) => (
                  <div
                    key={step}
                    className="flex gap-3 items-start bg-slate-50 border border-slate-200 rounded-xl px-4 py-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-oceanic/10 text-oceanic text-xs font-bold flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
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
                  <span className="absolute -left-8 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 blur-xl transition-all duration-500 group-hover:left-2 group-hover:scale-125" />
                  <span className="relative z-10">Open tester link</span>
                  <motion.span
                    className="relative z-10"
                    initial={false}
                    animate={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                </motion.a>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-slate-700">
                <p className="font-semibold text-slate-900 mb-2">Important</p>
                <p>
                  Please make sure you install and use the app after joining
                  open testing so the beta is actually verified on your device.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
