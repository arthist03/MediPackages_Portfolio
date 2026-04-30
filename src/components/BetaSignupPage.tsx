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
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8rem] top-8 h-64 w-64 rounded-full bg-oceanic/10 blur-3xl" />
        <div className="absolute right-[-6rem] top-24 h-72 w-72 rounded-full bg-electric/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl"
        >
          <Link
            to="/get-started"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-oceanic"
          >
            <ArrowLeft size={16} />
            Back to Platforms
          </Link>

          <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/90 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl">
            <div className="relative border-b border-slate-200/70 bg-linear-to-br from-oceanic/12 via-white to-electric/12 p-8 sm:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,128,255,0.18),transparent_55%)]" />
              <div className="relative z-10">
                <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-oceanic shadow-sm">
                  {config.platformName} Beta Program
                </p>
                <h1 className="mb-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {config.title}
                </h1>
                <p className="max-w-xl text-slate-600">{config.subtitle}</p>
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
                    <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700 shadow-sm">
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
                          className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 shadow-sm"
                        >
                          <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-oceanic/10 text-xs font-bold text-oceanic">
                            {idx + 1}
                          </span>
                          <div className="text-sm leading-relaxed text-slate-700">
                            <p className="mb-1 font-semibold text-slate-800">
                              {step.title}
                            </p>
                            <p>
                              {step.description}{" "}
                              {step.linkHref && step.linkText && (
                                <a
                                  href={step.linkHref}
                                  target="_blank"
                                  rel="noopener"
                                  className="font-semibold text-oceanic underline underline-offset-2"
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
                        className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-oceanic via-sky-500 to-electric px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-oceanic/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-oceanic/30"
                      >
                        {config.primaryActionLabel}
                      </a>
                      <Link
                        to="/get-started"
                        className="inline-flex items-center justify-center rounded-full border-2 border-oceanic px-6 py-3 text-sm font-semibold text-oceanic transition-colors hover:bg-oceanic/5"
                      >
                        Back to Platforms
                      </Link>
                    </div>

                    <div className="mt-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-sm text-slate-700 shadow-sm">
                      <p className="mb-2 font-semibold text-slate-900">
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
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-3.5 pl-11 pr-4 text-slate-800 shadow-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-oceanic focus:bg-white focus:ring-4 focus:ring-oceanic/10"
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
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-3.5 pl-11 pr-4 text-slate-800 shadow-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-oceanic focus:bg-white focus:ring-4 focus:ring-oceanic/10"
                          placeholder={config.emailPlaceholder}
                          required
                        />
                      </div>
                      {errors.email && (
                        <p className="text-xs text-red-600">{errors.email}</p>
                      )}
                      <p className="flex items-center gap-2 text-xs text-slate-500">
                        <Info size={14} className="text-electric" />
                        {config.hint}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-oceanic/20 bg-oceanic/5 p-4 text-xs leading-relaxed text-slate-600">
                      {config.privacyText}
                    </div>

                    {formState === "error" && (
                      <p className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
                        Unable to submit right now. Please check your connection
                        and try again.
                      </p>
                    )}

                    <MagnetButton
                      type="submit"
                      variant="primary"
                      disabled={formState === "submitting"}
                      className="flex w-full items-center justify-center gap-2 py-3.5"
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
    </div>
  );
}
