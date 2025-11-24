"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

import { cn } from "@/lib/utils";

type SubmissionState = "idle" | "success" | "error";

export function BlogNewsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");
  const [locale] = useState<"en" | "ar">(
    typeof document !== "undefined" && document.documentElement.lang === "ar" ? "ar" : "en",
  );

  const copy =
    locale === "ar"
      ? {
          badge: "النشرة",
          title: "بريد واحد في الأسبوع. بدون ضجيج.",
          desc:
            "نرسل رسالة واحدة أسبوعياً تحتوي أفكاراً عملية وأمثلة حقيقية من التسويق والأنظمة والتدريب والتحول الرقمي.",
          note: "مصممة للقيادات. لا إعلانات أو رسائل ترويجية، فقط أفكار قابلة للتطبيق.",
          placeholder: "البريد الإلكتروني للعمل",
          cta: "احصل على النشرة",
          success: "شكراً لك — ستصلك رسالة مختصرة كل أسبوع.",
          error: "يرجى إدخال بريد إلكتروني صالح.",
          disclaimer:
            "بالاشتراك توافق على استلام رسالة أسبوعية واحدة تتضمن رؤى عملية. لا رسائل مزعجة.",
        }
      : {
          badge: "Newsletter",
          title: "One email a week. No noise.",
          desc:
            "We send one email a week with practical ideas and real examples from marketing, systems, training, and digital transformation.",
          note: "Built for decision makers. You will not receive promotions—only tactics you can apply or delegate.",
          placeholder: "Work email",
          cta: "Get the newsletter",
          success: "Thanks—expect one concise email each week with actionable ideas.",
          error: "Please enter a valid business email.",
          disclaimer:
            "By subscribing you agree to receive one operational insight email per week. No spam, ever.",
        };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[\w-.]+@[\w-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(trimmed)) {
      setState("error");
      setMessage(copy.error);
      return;
    }

    setState("success");
    setMessage(copy.success);
  };

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 p-8 text-white shadow-[0_25px_70px_rgba(0,0,0,0.35)]"
    >
      <div className="absolute inset-0 opacity-70">
        <div className="absolute left-[-10%] top-[-20%] h-48 w-48 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute right-[-8%] bottom-[-15%] h-52 w-52 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.08),transparent_30%)]" />
      </div>

      <div className="relative z-10 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">
            <Mail className="h-4 w-4" />
            {copy.badge}
          </p>
          <h3 className="text-3xl font-semibold leading-tight md:text-4xl">{copy.title}</h3>
          <p className="text-lg text-white/70">{copy.desc}</p>
          <p className="text-sm text-white/60">{copy.note}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner backdrop-blur"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder={copy.placeholder}
              className={cn(
                "w-full rounded-xl border px-4 py-3 text-base text-white shadow-sm outline-none transition",
                "bg-black/30 placeholder:text-white/50",
                "border-white/15 focus:border-emerald-200 focus:bg-black/40",
                state === "error" && "border-red-300 bg-red-500/10",
              )}
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-[var(--brand-dark)] font-semibold shadow-[0_12px_35px_rgba(52,211,153,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
            >
              {copy.cta}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          {message && (
            <p
              className={cn(
                "mt-3 text-sm",
                state === "success" ? "text-emerald-100" : "text-red-200",
              )}
            >
              {message}
            </p>
          )}
            <p className="mt-3 text-xs text-white/50">{copy.disclaimer}</p>
        </form>
      </div>
    </section>
  );
}
