import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, ShieldCheck, X } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if consent has already been given/saved
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      // Premium delayed entrance after 1.2s to prevent initial load congestion
      const timer = setTimeout(() => {
        setVisible(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem("cookie_consent", "all");
    } catch (e) {
      console.warn("localStorage is not available to set cookie consent:", e);
    }
    setVisible(false);
  };

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem("cookie_consent", "essential");
    } catch (e) {
      console.warn("localStorage is not available to set cookie consent:", e);
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 left-6 md:left-auto md:max-w-md z-[999] p-5 sm:p-6 glass-panel rounded-3xl border border-white/80 shadow-[0_20px_50px_rgba(0,82,212,0.2)] flex flex-col gap-4 text-left"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-oceanic/10 text-oceanic flex items-center justify-center shrink-0">
                <Cookie className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base tracking-tight">
                  We respect your privacy
                </h4>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-wider">
                  GDPR & CCPA Compliant
                </span>
              </div>
            </div>
            <button
              onClick={handleAcceptEssential}
              className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 shrink-0 cursor-pointer"
              aria-label="Close and accept essential cookies only"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Description */}
          <p className="text-slate-600 text-xs font-medium leading-relaxed">
            We use cookies to analyze site traffic, optimize load speeds, and support critical platform functionalities like Ayushman Bharat/MAA Yojana pre-auth validations. Read our{" "}
            <a
              href="https://arthist03.github.io/medipackages-legal/privacy-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-oceanic hover:underline font-bold inline-flex items-center gap-0.5"
            >
              Privacy Policy
            </a>{" "}
            for details.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-2 mt-2 sm:mt-1">
            <button
              onClick={handleAcceptEssential}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 active:scale-95 transition-all cursor-pointer text-center"
            >
              Essential Only
            </button>
            <button
              onClick={handleAcceptAll}
              className="flex-grow-[2] px-4 py-2.5 rounded-xl bg-linear-to-r from-oceanic to-electric text-white text-xs font-bold hover:shadow-lg hover:shadow-oceanic/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Accept All Cookies</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
