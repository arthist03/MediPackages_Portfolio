import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Send, Mail, MapPin, Phone } from "lucide-react";
import emailjs from "@emailjs/browser";
import { PageTransition } from "@/components/PageTransition";
import { MagnetButton } from "@/components/MagnetButton";
import SEO from "@/lib/SEO";

export default function ContactUs() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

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
      <PageTransition className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Contact Info (Left Side) */}
              <div className="lg:col-span-2 bg-slate-900 p-8 sm:p-10 lg:p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-oceanic rounded-full mix-blend-multiply filter blur-[80px] opacity-50 -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-electric rounded-full mix-blend-multiply filter blur-[80px] opacity-50 -ml-20 -mb-20"></div>

                <div className="relative z-10 h-full flex flex-col">
                  <h2 className="font-display text-3xl font-bold mb-2">
                    Get in touch
                  </h2>
                  <p className="text-slate-400 mb-12">
                    We'd love to hear from you. Our friendly team is always here
                    to chat.
                  </p>

                  <div className="space-y-8 mt-auto">
                    <div className="flex items-start gap-4">
                      <Mail className="text-electric mt-1" size={20} />
                      <div>
                        <h4 className="font-semibold mb-1">Chat to us</h4>
                        <p className="text-slate-400 text-sm mb-1">
                          Our friendly team is here to help.
                        </p>
                        <a
                          href="mailto:claimsure.packages@gmail.com"
                          className="text-white hover:text-electric transition-colors font-medium"
                        >
                          claimsure.packages@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <MapPin className="text-electric mt-1" size={20} />
                      <div>
                        <h4 className="font-semibold mb-1">Office</h4>
                        <p className="text-slate-400 text-sm mb-1">
                          Come say hello at our office HQ.
                        </p>
                        <p className="text-white font-medium">Update soon</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Phone className="text-electric mt-1" size={20} />
                      <div>
                        <h4 className="font-semibold mb-1">Phone</h4>
                        <p className="text-slate-400 text-sm mb-1">
                          Mon-Fri from 8am to 5pm.
                        </p>
                        <p className="text-white font-medium">Update soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form (Right Side) */}
              <div className="lg:col-span-3 p-6 sm:p-8 lg:p-12 relative">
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
                        <CheckCircle2 className="w-20 h-20 text-oceanic mb-6" />
                      </motion.div>
                      <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-slate-600 mb-8 max-w-sm">
                        Thanks for reaching out. One of our specialists will get
                        back to you within 24 hours.
                      </p>
                      <MagnetButton
                        variant="outline"
                        onClick={() => setFormState("idle")}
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
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label
                            htmlFor="firstName"
                            className="text-sm font-medium text-slate-700"
                          >
                            First name
                          </label>
                          <input
                            required
                            type="text"
                            id="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-oceanic focus:ring-2 focus:ring-oceanic/20 outline-none transition-all bg-slate-50 focus:bg-white"
                            placeholder="First name"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="lastName"
                            className="text-sm font-medium text-slate-700"
                          >
                            Last name
                          </label>
                          <input
                            required
                            type="text"
                            id="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-oceanic focus:ring-2 focus:ring-oceanic/20 outline-none transition-all bg-slate-50 focus:bg-white"
                            placeholder="Last name"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-slate-700"
                        >
                          Email
                        </label>
                        <input
                          required
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-oceanic focus:ring-2 focus:ring-oceanic/20 outline-none transition-all bg-slate-50 focus:bg-white"
                          placeholder="you@company.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="message"
                          className="text-sm font-medium text-slate-700"
                        >
                          Message
                        </label>
                        <textarea
                          required
                          id="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-oceanic focus:ring-2 focus:ring-oceanic/20 outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                          placeholder="How can we help?"
                        ></textarea>
                      </div>

                      <MagnetButton
                        type="submit"
                        variant="primary"
                        className="w-full flex justify-center items-center gap-2"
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
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          />
                        ) : (
                          <>
                            Send Message <Send size={18} />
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
