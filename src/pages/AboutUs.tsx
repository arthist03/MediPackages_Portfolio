import { motion } from "motion/react";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";

export default function AboutUs() {
  // Use Vite's BASE_URL to handle GitHub Pages subfolders automatically
  const baseUrl = import.meta.env.BASE_URL;

  const teamMembers = [
    {
      name: "Arth Kadiya",
      role: "Lead Developer",
      institution: "Masters in MedTech, IIT-AIIMS Jodhpur",
      img: "1.jpg",
      linkedin: "https://arth-portfolio.vercel.app/",
    },
    {
      name: "Dr. Fahim C.",
      role: "Lead Developer iOS",
      institution: "MBBS & Masters-Phd in MedTech, IIT-AIIMS Jodhpur",
      img: "2.jpg",
      linkedin: "#",
    },
    {
      name: "Dr. Ravi Jadav",
      role: "Clinical Associate & Developer",
      institution: "MBBS & Masters in MedTech, IIT-AIIMS Jodhpur",
      img: "3.jpg",
      linkedin: "https://www.linkedin.com/in/drravijadav/",
    },
    {
      name: "Dr. Anubhav Gupta",
      role: "Mentor & Clinical Advisor",
      institution: "Associate Professor, Transfusion Medicine, AIIMS Jodhpur",
      img: "4.jpg",
      linkedin: "https://www.linkedin.com/in/anubhav-gupta-05b94080/",
    },
  ];

  return (
    <>
      <SEO
        title="About Us — MediPackages"
        description="MediPackages is built by clinicians and engineers to simplify PMJAY & MAA Yojana package selection and enforce compliance across hospitals in India."
        keywords="MediPackages team, PMJAY, Maa Yojana, medical software India"
      />
      <PageTransition className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 text-slate-900 tracking-tight">
                Our mission is to <br className="hidden md:block" />
                <span className="text-gradient">simplify healthcare.</span>
              </h1>
            </motion.div>

            <div className="prose prose-lg prose-slate mx-auto">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl text-slate-600 leading-relaxed mb-8"
              >
                Healthcare package management under PMJAY and MAA Yojana schemes
                in India, is complex. At MediPackages, we believe that finding
                the right care at the right price shouldn't require navigating
                endless rules and combinations manually.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="my-16 relative rounded-3xl overflow-hidden h-100"
              >
                <img
                  src={`${baseUrl}Together.jpg`}
                  alt="Team walking together"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent flex items-end p-8">
                  <p className="text-white font-medium text-lg max-w-2xl">
                    "Making healthcare accessible, one package at a time."
                  </p>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg text-slate-600 leading-relaxed"
              >
                We set out to build a platform that translates clinical needs
                into clear, actionable financial packages. Today, MediPackages
                helps hospital staff across India reduce errors & enforce MAA
                YOJANA & PMJAY rules automatically, and focus on what really
                matters: patient care.
              </motion.p>
            </div>
          </div>

          {/* Team Section */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Meet the Team
              </h2>
              <p className="text-slate-600">The experts behind the platform.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative overflow-hidden rounded-2xl aspect-3/4 mb-4 bg-slate-100"
                  >
                    <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMwMDUyRDQiLz48L3N2Zz4=')]"></div>

                    <img
                      src={`${baseUrl}${member.img}`}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale group-hover:grayscale-0 relative z-10 mix-blend-multiply"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-oceanic/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"></div>

                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none flex items-center justify-center">
                      <svg
                        className="w-24 h-24 text-white/30 animate-spin-slow"
                        viewBox="0 0 100 100"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M50 10 Q60 40 90 50 Q60 60 50 90 Q40 60 10 50 Q40 40 50 10 Z" />
                      </svg>
                    </div>
                  </a>
                  <h3 className="font-bold text-lg text-slate-900 hover:text-oceanic transition-colors">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {member.name}
                    </a>
                  </h3>
                  <p className="text-sm text-slate-500">{member.role}</p>
                  <p className="text-xs text-oceanic/80 mt-1">
                    {member.institution}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
