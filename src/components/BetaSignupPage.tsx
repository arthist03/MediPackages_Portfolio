import { useState, type FormEvent } from "react";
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
  Sparkles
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
    <div className="relative isolate min-h-[80vh] flex flex-col justify-center mesh-bg">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[10%] h-[500px] w-[500px] rounded-full bg-oceanic/10 blur-[120px] animate-blob" />
        <div className="absolute right-[-10%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-electric/10 blur-[100px] animate-blob" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.3 }}
          className="mx-auto max-w-3xl"
        >
          <Link
            to="/get-started"
            className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-oceanic bg-white/50 px-4 py-2 rounded-xl backdrop-blur-md border border-slate-200"
          >
            <ArrowLeft size={16} />
            Back to Platforms
          </Link>

          <div className="overflow-hidden rounded-[3rem] border border-white/80 bg-white/70 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-xl">
            <div className="relative border-b border-white/60 bg-gradient-to-br from-indigo-500/10 via-white/50 to-oceanic/10 p-10 sm:p-12">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,82,212,0.1),transparent_60%)]" />
              <div className="relative z-10">
                <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-700 shadow-sm border border-indigo-100">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> {config.platformName} Beta Program
                </p>
                <h1 className="mb-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-tight">
                  {config.title}
                </h1>
                <p className="max-w-xl text-slate-600 text-lg font-medium leading-relaxed">{config.subtitle}</p>
              </div>
            </div>

            <div className="p-10 sm:p-12">
              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-emerald-800 shadow-sm">
                      <div className="bg-white rounded-full p-1 shadow-sm">
                        <CheckCircle2 size={24} className="text-emerald-500" />
                      </div>
                      <p className="font-bold text-lg">{config.successHeader}</p>
                    </div>
                    <p className="text-slate-600 font-medium text-lg leading-relaxed">{config.successSubtitle}</p>

                    <div className="space-y-4">
                      {config.steps.map((step, idx) => (
                        <motion.div
                          key={step.title}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.08 }}
                          className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:border-indigo-100 transition-colors"
                        >
                          <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-sm font-extrabold text-indigo-600 shrink-0">
                            {idx + 1}
                          </span>
                          <div className="text-base leading-relaxed text-slate-600 font-medium">
                            <p className="mb-2 font-bold text-slate-900 text-lg">
                              {step.title}
                            </p>
                            <p>
                              {step.description}{" "}
                              {step.linkHref && step.linkText && (
                                <a
                                  href={step.linkHref}
                                  target="_blank"
                                  rel="noopener"
                                  className="font-bold text-indigo-600 underline underline-offset-4 hover:text-indigo-800 transition-colors"
                                >
                                  {step.linkText}
                                </a>
                              )}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
                      <a
                        href={config.primaryActionHref}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-600/40"
                      >
                        {config.primaryActionLabel}
                      </a>
                      <Link
                        to="/get-started"
                        className="inline-flex items-center justify-center rounded-2xl border-2 border-slate-200 bg-white px-8 py-4 text-base font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                      >
                        Back to Platforms
                      </Link>
                    </div>

                    <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 shadow-sm">
                      <p className="mb-3 font-bold text-lg flex items-center gap-2">
                        <Info size={18} /> {config.infoBlock.title}
                      </p>
                      <ul className="space-y-2">
                        {config.infoBlock.lines.map((line) => (
                          <li key={line} className="leading-relaxed font-medium">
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
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label
                        htmlFor="beta-name"
                        className="text-sm font-bold text-slate-700 uppercase tracking-wider"
                      >
                        Your Name
                      </label>
                      <div className="relative group">
                        <User
                          size={20}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-oceanic transition-colors"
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
                          className="w-full rounded-2xl border-2 border-slate-200 bg-white py-4 pl-12 pr-4 text-slate-900 font-medium shadow-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-oceanic focus:ring-4 focus:ring-oceanic/10"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      {errors.name && (
                        <p className="text-sm font-bold text-red-500 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="beta-email"
                        className="text-sm font-bold text-slate-700 uppercase tracking-wider"
                      >
                        {config.emailLabel}
                      </label>
                      <div className="relative group">
                        <Mail
                          size={20}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-oceanic transition-colors"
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
                          className="w-full rounded-2xl border-2 border-slate-200 bg-white py-4 pl-12 pr-4 text-slate-900 font-medium shadow-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-oceanic focus:ring-4 focus:ring-oceanic/10"
                          placeholder={config.emailPlaceholder}
                          required
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm font-bold text-red-500 mt-1">{errors.email}</p>
                      )}
                      <p className="flex items-start gap-2 text-sm text-slate-500 font-medium mt-2">
                        <Info size={16} className="text-oceanic shrink-0 mt-0.5" />
                        {config.hint}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 text-sm font-medium leading-relaxed text-indigo-900/70">
                      {config.privacyText}
                    </div>

                    {formState === "error" && (
                      <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
                        Unable to submit right now. Please check your connection
                        and try again.
                      </p>
                    )}

                    <MagnetButton
                      type="submit"
                      variant="primary"
                      disabled={formState === "submitting"}
                      className="flex w-full items-center justify-center gap-3 py-4 text-lg font-bold shadow-[0_8px_20px_rgba(0,82,212,0.3)] hover:shadow-[0_12px_30px_rgba(0,82,212,0.4)]"
                    >
                      {formState === "submitting" && (
                        <LoaderCircle size={20} className="animate-spin" />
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
    </div>
  );
}
