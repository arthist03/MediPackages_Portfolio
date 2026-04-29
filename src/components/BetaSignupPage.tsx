import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import emailjs from "@emailjs/browser";
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  LoaderCircle,
  Mail,
  User,
} from "lucide-react";
import { MagnetButton } from "@/components/MagnetButton";

const DEFAULT_GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxKHDkSBZtA0IDcQTxSww2aDUxQQPR9NO0Djh1STPZYcKecKLykqJm6qvIsBhDaoEM/exec";

type SuccessStep = {
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
};

type SuccessInfo = {
  title: string;
  lines: string[];
};

export type BetaSignupConfig = {
  platformName: string;
  title: string;
  subtitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  hint: string;
  privacyText: string;
  successHeader: string;
  successSubtitle: string;
  steps: SuccessStep[];
  primaryActionLabel: string;
  primaryActionHref: string;
  infoBlock: SuccessInfo;
  autoJoinHref?: string;
};

type FormState = "idle" | "submitting" | "success" | "error";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendToGoogleSheet(payload: {
  name: string;
  email: string;
  platform: string;
}) {
  const googleScriptUrl =
    import.meta.env.VITE_BETA_GOOGLE_SCRIPT_URL || DEFAULT_GOOGLE_SCRIPT_URL;

  const timestamp = new Date().toISOString();
  const params = new URLSearchParams({
    Timestamp: timestamp,
    Name: payload.name,
    Email: payload.email,
    Platform: payload.platform,
    timestamp,
    name: payload.name,
    email: payload.email,
    platform: payload.platform,
  });

  await fetch(`${googleScriptUrl}?${params.toString()}`, {
    method: "GET",
    mode: "no-cors",
  });
}

export function BetaSignupPage({ config }: { config: BetaSignupConfig }) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "" });

  const appBase = useMemo(() => import.meta.env.BASE_URL, []);

  const validate = () => {
    const nextErrors = { name: "", email: "" };

    if (!name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!isValidEmail(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    setErrors(nextErrors);
    return !nextErrors.name && !nextErrors.email;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    if (config.autoJoinHref) {
      const popup = window.open(
        config.autoJoinHref,
        "_blank",
        "noopener,noreferrer",
      );
      if (!popup) {
        console.warn("Auto-open blocked by browser popup settings.");
      }
    }

    setFormState("submitting");

    try {
      await sendToGoogleSheet({
        name: name.trim(),
        email: email.trim(),
        platform: config.platformName,
      });

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      const templateId =
        import.meta.env.VITE_EMAILJS_BETA_TEMPLATE_ID ||
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

      if (serviceId && publicKey && templateId) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            platform: config.platformName,
            from_name: name.trim(),
            first_name: name.trim().split(" ")[0],
            email: email.trim(),
            reply_to: email.trim(),
            message: `${config.platformName} beta signup request`,
          },
          publicKey,
        );
      }

      setFormState("success");
      setName("");
      setEmail("");
      setErrors({ name: "", email: "" });
    } catch (error) {
      console.error("Beta signup failed:", error);
      setFormState("error");
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <Link
          to="/get-started"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-oceanic transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Platforms
        </Link>

        <div className="bg-white rounded-4xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="relative p-8 sm:p-10 bg-linear-to-br from-oceanic/10 to-electric/10 border-b border-slate-200">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,128,255,0.2),transparent_50%)]" />
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-oceanic bg-white/80 rounded-full px-3 py-1 mb-4">
                {config.platformName} Beta Program
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
                {config.title}
              </h1>
              <p className="text-slate-600 max-w-xl">{config.subtitle}</p>
            </div>
          </div>

          <div className="p-8 sm:p-10">
            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                    <CheckCircle2 size={20} />
                    <p className="font-semibold">{config.successHeader}</p>
                  </div>
                  <p className="text-slate-600">{config.successSubtitle}</p>

                  <div className="space-y-3">
                    {config.steps.map((step, idx) => (
                      <motion.div
                        key={step.title}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className="flex gap-3 items-start bg-slate-50 border border-slate-200 rounded-xl px-4 py-3"
                      >
                        <span className="w-6 h-6 rounded-full bg-oceanic/10 text-oceanic text-xs font-bold flex items-center justify-center mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="text-sm text-slate-700 leading-relaxed">
                          <p className="font-semibold text-slate-800 mb-1">
                            {step.title}
                          </p>
                          <p>
                            {step.description}{" "}
                            {step.linkHref && step.linkText && (
                              <a
                                href={step.linkHref}
                                target="_blank"
                                rel="noopener"
                                className="text-oceanic font-medium underline underline-offset-2"
                              >
                                {step.linkText}
                              </a>
                            )}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={config.primaryActionHref}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-linear-to-r from-oceanic to-electric text-white text-sm font-semibold hover:opacity-95 transition-opacity"
                    >
                      {config.primaryActionLabel}
                    </a>
                    <Link
                      to="/get-started"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-oceanic text-oceanic text-sm font-semibold hover:bg-oceanic/5 transition-colors"
                    >
                      Back to Platforms
                    </Link>
                  </div>

                  <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-slate-700">
                    <p className="font-semibold text-slate-900 mb-2">
                      {config.infoBlock.title}
                    </p>
                    <ul className="space-y-1.5">
                      {config.infoBlock.lines.map((line) => (
                        <li key={line} className="leading-relaxed">
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <label
                      htmlFor="beta-name"
                      className="text-sm font-medium text-slate-700"
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="beta-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: "" }));
                          }
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-oceanic focus:ring-2 focus:ring-oceanic/20 outline-none pl-11 pr-4 py-3 text-slate-800 transition-all"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    {errors.name && (
                      <p className="text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="beta-email"
                      className="text-sm font-medium text-slate-700"
                    >
                      {config.emailLabel}
                    </label>
                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="beta-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: "" }));
                          }
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-oceanic focus:ring-2 focus:ring-oceanic/20 outline-none pl-11 pr-4 py-3 text-slate-800 transition-all"
                        placeholder={config.emailPlaceholder}
                        required
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-600">{errors.email}</p>
                    )}
                    <p className="text-xs text-slate-500 flex items-center gap-2">
                      <Info size={14} className="text-electric" />
                      {config.hint}
                    </p>
                  </div>

                  <div className="rounded-xl border border-oceanic/20 bg-oceanic/5 p-4 text-xs text-slate-600">
                    {config.privacyText}
                  </div>

                  {formState === "error" && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                      Unable to submit right now. Please check your connection
                      and try again.
                    </p>
                  )}

                  <MagnetButton
                    type="submit"
                    variant="primary"
                    disabled={formState === "submitting"}
                    className="w-full flex items-center justify-center gap-2 py-3"
                  >
                    {formState === "submitting" && (
                      <LoaderCircle size={17} className="animate-spin" />
                    )}
                    {formState === "submitting"
                      ? "Submitting..."
                      : `Register for ${config.platformName} Beta`}
                  </MagnetButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
