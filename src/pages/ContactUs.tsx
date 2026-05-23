import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Send, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import emailjs from "@emailjs/browser";
import { PageTransition } from "@/components/PageTransition";
import { MagnetButton } from "@/components/MagnetButton";
import SEO from "@/lib/SEO";

export default function ContactUs() {
  const [searchParams] = useSearchParams();
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const defaultMsg = searchParams.get("message");
    if (defaultMsg) {
      setFormData(prev => ({ ...prev, message: defaultMsg }));
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        console.warn("EmailJS credentials are not set. Simulating success.");
        setTimeout(() => setFormState("success"), 1500);
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          from_name: `${formData.firstName} ${formData.lastName}`,
          reply_to: formData.email,
          message: formData.message,
        },
        publicKey,
      );

      setFormState("success");
      setFormData({ firstName: "", lastName: "", email: "", message: "" });
    } catch (error) {
      console.error("Failed to send email:", error);
      setFormState("idle");
      alert("Failed to send message. Please try again later.");
    }
  };

  return (
    <>
      <SEO
        title="Contact — MediPackages"
        description="Contact MediPackages for partnership, support, and enterprise inquiries about PMJAY & MAA Yojana package validation and hospital integrations."
        keywords="Contact MediPackages, PMJAY support, Maa Yojana support"
      />
      <PageTransition className="pt-32 pb-24 mesh-bg relative overflow-hidden min-h-screen">
        {/* Floating background orbs */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-oceanic/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-electric/10 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '2s' }} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto glass-panel rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/80 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Contact Info (Left Side) */}
              <div className="lg:col-span-2 bg-slate-950 p-10 sm:p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-oceanic rounded-full mix-blend-screen filter blur-[120px] opacity-40 -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-electric rounded-full mix-blend-screen filter blur-[120px] opacity-30 -ml-32 -mb-32"></div>

                <div className="relative z-10 h-full flex flex-col">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white font-bold text-xs mb-8 border border-white/20 w-fit">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Let's Connect
                  </span>
                  <h2 className="font-display text-4xl font-extrabold mb-4 tracking-tight">
                    Get in touch
                  </h2>
                  <p className="text-slate-400 text-lg mb-16 font-medium leading-relaxed">
                    We'd love to hear from you. Our friendly team is always here
                    to chat and help you scale.
                  </p>

                  <div className="space-y-10 mt-auto">
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <Mail className="text-electric" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">Chat to us</h4>
                        <p className="text-slate-400 text-sm mb-2 font-medium">
                          Our friendly team is here to help.
                        </p>
                        <a
                          href="mailto:claimsure.packages@gmail.com"
                          className="text-white hover:text-electric transition-colors font-bold text-sm"
                        >
                          claimsure.packages@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <MapPin className="text-electric" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">Office</h4>
                        <p className="text-slate-400 text-sm mb-2 font-medium">
                          Come say hello at our office HQ.
                        </p>
                        <p className="text-white font-bold text-sm">Update soon</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <Phone className="text-electric" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">Phone</h4>
                        <p className="text-slate-400 text-sm mb-2 font-medium">
                          Mon-Fri from 8am to 5pm.
                        </p>
                        <p className="text-white font-bold text-sm">Update soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form (Right Side) */}
              <div className="lg:col-span-3 p-8 sm:p-12 relative bg-white/50 backdrop-blur-sm">
                <AnimatePresence mode="wait">
                  {formState === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="h-full flex flex-col items-center justify-center text-center py-20"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 20,
                          delay: 0.1,
                        }}
                      >
                        <div className="w-24 h-24 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-8 shadow-inner">
                          <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                        </div>
                      </motion.div>
                      <h3 className="font-display text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                        Message Sent!
                      </h3>
                      <p className="text-slate-600 text-lg mb-10 max-w-sm font-medium">
                        Thanks for reaching out. One of our specialists will get
                        back to you within 24 hours.
                      </p>
                      <MagnetButton
                        variant="outline"
                        onClick={() => setFormState("idle")}
                        className="font-bold border-2"
                      >
                        Send another message
                      </MagnetButton>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-8"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label
                            htmlFor="firstName"
                            className="text-sm font-bold text-slate-700 uppercase tracking-wider"
                          >
                            First name
                          </label>
                          <input
                            required
                            type="text"
                            id="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-oceanic focus:ring-4 focus:ring-oceanic/10 outline-none transition-all bg-white shadow-sm placeholder:text-slate-400 text-slate-900 font-medium"
                            placeholder="John"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="lastName"
                            className="text-sm font-bold text-slate-700 uppercase tracking-wider"
                          >
                            Last name
                          </label>
                          <input
                            required
                            type="text"
                            id="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-oceanic focus:ring-4 focus:ring-oceanic/10 outline-none transition-all bg-white shadow-sm placeholder:text-slate-400 text-slate-900 font-medium"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-bold text-slate-700 uppercase tracking-wider"
                        >
                          Email
                        </label>
                        <input
                          required
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-oceanic focus:ring-4 focus:ring-oceanic/10 outline-none transition-all bg-white shadow-sm placeholder:text-slate-400 text-slate-900 font-medium"
                          placeholder="you@company.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="message"
                          className="text-sm font-bold text-slate-700 uppercase tracking-wider"
                        >
                          Message
                        </label>
                        <textarea
                          required
                          id="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-oceanic focus:ring-4 focus:ring-oceanic/10 outline-none transition-all bg-white shadow-sm resize-none placeholder:text-slate-400 text-slate-900 font-medium"
                          placeholder="How can we help?"
                        ></textarea>
                      </div>

                      <MagnetButton
                        type="submit"
                        variant="primary"
                        className="w-full flex justify-center items-center gap-2 py-4 text-base font-bold shadow-[0_8px_20px_rgba(0,82,212,0.3)] hover:shadow-[0_12px_30px_rgba(0,82,212,0.4)]"
                        disabled={formState === "submitting"}
                      >
                        {formState === "submitting" ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              repeat: Infinity,
                              duration: 1,
                              ease: "linear",
                            }}
                            className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                          />
                        ) : (
                          <>
                            Send Message <Send size={20} />
                          </>
                        )}
                      </MagnetButton>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
