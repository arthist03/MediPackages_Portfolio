import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, Smartphone, TabletSmartphone } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";

const cards = [
  {
    title: "Web App",
    description:
      "Open MediPackages instantly in browser. No install required, works on desktop and mobile.",
    cta: "Open Web App",
    to: `${import.meta.env.BASE_URL}app/index.html`,
    icon: Globe,
    style: "from-sky-400/20 to-sky-100",
    external: true,
  },
  {
    title: "Android Beta",
    description:
      "Join our Google Play closed beta and get early access to new package search features.",
    cta: "Join Android Beta",
    to: "/get-started/android",
    icon: Smartphone,
    style: "from-emerald-400/20 to-emerald-100",
  },
  {
    title: "iOS Beta",
    description:
      "Register your Apple ID email and receive your TestFlight invitation quickly.",
    cta: "Join iOS Beta",
    to: "/get-started/ios",
    icon: TabletSmartphone,
    style: "from-indigo-400/20 to-indigo-100",
  },

];

export default function GetStarted() {
  return (
    <>
      <SEO
        title="Get Started — MediPackages"
        description="Get started with MediPackages — join Android or iOS beta, or open the web app for PMJAY & MAA Yojana package search and validation."
        keywords="Get started MediPackages, Android beta, iOS beta, web app, PMJAY"
      />
      <PageTransition className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-oceanic/10 text-oceanic text-sm font-semibold border border-oceanic/20 mb-5"
            >
              Choose Your Platform
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-4"
            >
              Start with <span className="text-gradient">MediPackages</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 text-lg"
            >
              Pick your preferred platform. Each option is optimized for speed,
              simple onboarding, and smooth healthcare workflows.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {cards.map((card, idx) => {
              const CardIcon = card.icon;
              const className =
                "group rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 h-full flex flex-col";

              const content = (
                <>
                  <div
                    className={`w-14 h-14 rounded-2xl bg-linear-to-br ${card.style} border border-white/80 flex items-center justify-center mb-5`}
                  >
                    <CardIcon size={28} className="text-oceanic" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">
                    {card.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-7 flex-1">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-oceanic font-semibold text-sm group-hover:gap-3 transition-all">
                    {card.cta}
                    <ArrowRight size={16} />
                  </span>
                </>
              );

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.12 }}
                >
                  {card.external ? (
                    <a href={card.to} className={className}>
                      {content}
                    </a>
                  ) : (
                    <Link to={card.to} className={className}>
                      {content}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>
      </PageTransition>
    </>
  );
}
