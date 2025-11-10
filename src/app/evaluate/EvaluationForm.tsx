"use client";

import { useEffect, useMemo, useRef, useState, type HTMLAttributes } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ResultThanks from "./ResultThanks";

type EvaluationFormProps = HTMLAttributes<HTMLDivElement>;

type FormState = {
  email: string;
  phone: string;
  website: string;
  social: string;
  businessType: string;
  hasPlatform: string;
  marketingBudget: string;
  hasMarketingOwner: string;
  hasOpsSystem: string;
  tracksFinance: string;
  objectives: string;
  readiness: number;
  consent: boolean;
  honeypot: string;
};

type ErrorState = Partial<Record<keyof FormState | "contact", string>>;

const INITIAL_STATE: FormState = {
  email: "",
  phone: "",
  website: "",
  social: "",
  businessType: "",
  hasPlatform: "",
  marketingBudget: "",
  hasMarketingOwner: "",
  hasOpsSystem: "",
  tracksFinance: "",
  objectives: "",
  readiness: 3,
  consent: false,
  honeypot: "",
};

const BUSINESS_TYPES = [
  { value: "salon", label: "صالون" },
  { value: "restaurant", label: "مطعم" },
  { value: "ecommerce", label: "متجر إلكتروني" },
  { value: "clinic", label: "عيادة" },
  { value: "other", label: "أخرى" },
];

const YES_NO = [
  { value: "yes", label: "نعم" },
  { value: "no", label: "لا" },
];

const BUDGETS = [
  { value: "low", label: "أقل من 500$" },
  { value: "medium", label: "500$ - 2000$" },
  { value: "high", label: "أكثر من 2000$" },
];

const MIN_FORM_MS = 5000;
const HISTORY_KEY = "simsaar-eval-history";
const LIMIT_PER_WINDOW = 2;
const WINDOW_MS = 10 * 60 * 1000;

export default function EvaluationForm({
  className,
  ...props
}: EvaluationFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const formStartRef = useRef<number>(Date.now());
  const historyRef = useRef<number[]>([]);
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<ErrorState>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), MIN_FORM_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!containerRef.current || submitted) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-question]",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.07,
          scrollTrigger: {
            trigger: "#evaluation-form",
            start: "top 85%",
          },
        }
      );
      gsap.utils.toArray("[data-section]").forEach((section) => {
        const el = section as HTMLElement;
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, [submitted]);

  const sectionsCompleted = useMemo(() => {
    let completed = 0;
    if (values.email.trim() || values.phone.trim()) completed += 1;
    if (values.businessType && values.hasPlatform) completed += 1;
    if (values.marketingBudget && values.hasMarketingOwner) completed += 1;
    if (values.hasOpsSystem && values.tracksFinance) completed += 1;
    if (values.objectives.trim() && values.readiness >= 1) completed += 1;
    if (values.consent) completed += 1;
    return completed;
  }, [values]);

  const progress = useMemo(() => {
    const totalSections = 6;
    return Math.min(
      100,
      Math.round((sectionsCompleted / totalSections) * 100)
    );
  }, [sectionsCompleted]);

  useEffect(() => {
    if (!progressRef.current) return;
    gsap.to(progressRef.current, {
      width: `${progress}%`,
      duration: 0.4,
      ease: "power2.out",
    });
  }, [progress]);

  const handleChange = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined, contact: undefined }));
  };

  const validate = () => {
    const nextErrors: ErrorState = {};
    if (!values.email.trim() && !values.phone.trim()) {
      nextErrors.contact = "أدخل بريدًا إلكترونيًا أو رقم هاتف للتواصل.";
    }
    if (!values.businessType) nextErrors.businessType = "اختر نوع النشاط.";
    if (!values.hasPlatform) nextErrors.hasPlatform = "اختر الإجابة.";
    if (!values.marketingBudget)
      nextErrors.marketingBudget = "اختر الميزانية الشهرية.";
    if (!values.hasMarketingOwner)
      nextErrors.hasMarketingOwner = "اختر الإجابة.";
    if (!values.hasOpsSystem) nextErrors.hasOpsSystem = "اختر الإجابة.";
    if (!values.tracksFinance) nextErrors.tracksFinance = "اختر الإجابة.";
    if (!values.objectives.trim())
      nextErrors.objectives = "اذكر أهم 2-3 أهداف ترغب بتحقيقها.";
    if (!values.consent)
      nextErrors.consent = "يجب الموافقة على التواصل قبل الإرسال.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const isRateLimited = () => {
    if (typeof window === "undefined") return false;
    try {
      const now = Date.now();
      const history: number[] = JSON.parse(
        window.localStorage.getItem(HISTORY_KEY) ?? "[]"
      );
      const recent = history.filter((ts) => now - ts < WINDOW_MS);
      historyRef.current = recent;
      if (recent.length >= LIMIT_PER_WINDOW) {
        setServerError(
          "حاولت الإرسال أكثر من مرة في فترة قصيرة. الرجاء المحاولة لاحقًا."
        );
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    if (!minTimePassed) {
      setServerError("الرجاء الانتظار بضع ثوانٍ قبل الإرسال.");
      return;
    }
    if (!validate()) {
      return;
    }
    if (isRateLimited()) {
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        email: values.email.trim(),
        phone: values.phone.trim(),
        website: values.website.trim(),
        social: values.social.trim(),
        businessType: values.businessType,
        hasPlatform: values.hasPlatform,
        marketingBudget: values.marketingBudget,
        hasMarketingOwner: values.hasMarketingOwner,
        hasOpsSystem: values.hasOpsSystem,
        tracksFinance: values.tracksFinance,
        objectives: values.objectives.trim(),
        readiness: values.readiness,
        consent: values.consent,
        honeypot: values.honeypot,
        submittedAt: new Date().toISOString(),
        clientUA:
          typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
        durationMs: Date.now() - formStartRef.current,
      };

      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error ?? "request_failed");
      }

      if (typeof window !== "undefined") {
        try {
          const now = Date.now();
          const history = historyRef.current ?? [];
          history.push(now);
          window.localStorage.setItem(
            HISTORY_KEY,
            JSON.stringify(history)
          );
        } catch {
          // ignore persisting errors
        }
      }

      setSubmitted(true);
      setValues(INITIAL_STATE);
    } catch (error) {
      console.error("[EvaluationForm]", error);
      setServerError("تعذر إرسال التقييم حاليًا، حاول مرة أخرى بعد قليل.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        ref={containerRef}
        id="evaluation-form"
        className={cn(
          "relative mx-auto mt-16 max-w-4xl rounded-[32px] border border-white/10 bg-white/[0.08] p-8 text-white shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl",
          className
        )}
        {...props}
      >
        <ResultThanks />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      id="evaluation-form"
      className={cn(
        "relative mx-auto mt-16 max-w-5xl rounded-[32px] border border-white/10 bg-white/[0.08] p-8 text-white shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl",
        className
      )}
      {...props}
    >
      <div className="mb-10 space-y-3">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <span
            ref={progressRef}
            className="block h-full w-0 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-glow)]"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between text-sm text-white/70">
          <p>نسبة التقدم التقريبية: {progress}%</p>
          <p>المراجعة تتم يدويًا من قبل الفريق.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <input
          type="text"
          name="company_website_2"
          value={values.honeypot}
          onChange={(event) => handleChange("honeypot", event.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <Section
          index="01"
          title="معلومات التواصل"
          description="نحتاج وسيلة تواصل واحدة على الأقل."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <FieldWrapper
              id="field-email"
              label="البريد الإلكتروني"
              error={errors.contact}
            >
              <input
                type="email"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-[var(--brand-primary)] focus:outline-none"
                placeholder="name@company.com"
                value={values.email}
                onChange={(event) => handleChange("email", event.target.value)}
                data-question
              />
            </FieldWrapper>
            <FieldWrapper
              id="field-phone"
              label="رقم الهاتف"
              error={errors.contact}
            >
              <input
                type="tel"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-[var(--brand-primary)] focus:outline-none"
                placeholder="+966 ..."
                value={values.phone}
                onChange={(event) => handleChange("phone", event.target.value)}
                data-question
              />
            </FieldWrapper>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <FieldWrapper
              id="field-website"
              label="موقع إلكتروني (اختياري)"
            >
              <input
                type="url"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-[var(--brand-primary)] focus:outline-none"
                placeholder="https://example.com"
                value={values.website}
                onChange={(event) => handleChange("website", event.target.value)}
                data-question
              />
            </FieldWrapper>
            <FieldWrapper
              id="field-social"
              label="رابط صفحة سوشال (اختياري)"
            >
              <input
                type="url"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-[var(--brand-primary)] focus:outline-none"
                placeholder="https://instagram.com/brand"
                value={values.social}
                onChange={(event) => handleChange("social", event.target.value)}
                data-question
              />
            </FieldWrapper>
          </div>
        </Section>

        <Section
          index="02"
          title="عن النشاط/المشروع"
          description="نُحدد نوع النشاط وجاهزية البنية الرقمية."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <FieldWrapper
              id="field-business"
              label="نوع النشاط"
              error={errors.businessType}
            >
              <select
                value={values.businessType}
                onChange={(event) =>
                  handleChange("businessType", event.target.value)
                }
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-white focus:border-[var(--brand-primary)] focus:outline-none"
                data-question
              >
                <option value="">اختر نوع النشاط</option>
                {BUSINESS_TYPES.map((option) => (
                  <option key={option.value} value={option.value} className="text-black">
                    {option.label}
                  </option>
                ))}
              </select>
            </FieldWrapper>
            <FieldWrapper
              id="field-platform"
              label="هل لديك موقع أو تطبيق حالي؟"
              error={errors.hasPlatform}
            >
              <OptionGroup
                options={YES_NO}
                value={values.hasPlatform}
                onChange={(value) => handleChange("hasPlatform", value)}
              />
            </FieldWrapper>
          </div>
        </Section>

        <Section
          index="03"
          title="التسويق والمبيعات"
          description="نحتاج صورة واضحة عن الاستثمار التسويقي الحالي."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <FieldWrapper
              id="field-budget"
              label="الميزانية الشهرية التسويقية"
              error={errors.marketingBudget}
            >
              <OptionGroup
                options={BUDGETS}
                value={values.marketingBudget}
                onChange={(value) => handleChange("marketingBudget", value)}
              />
            </FieldWrapper>
            <FieldWrapper
              id="field-marketing"
              label="هل يوجد مسؤول/فريق تسويق؟"
              error={errors.hasMarketingOwner}
            >
              <OptionGroup
                options={YES_NO}
                value={values.hasMarketingOwner}
                onChange={(value) => handleChange("hasMarketingOwner", value)}
              />
            </FieldWrapper>
          </div>
        </Section>

        <Section
          index="04"
          title="العمليات الداخلية"
          description="نعرف مدى جاهزية الأنظمة الحالية لتحمل النمو."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <FieldWrapper
              id="field-ops"
              label="نظام لإدارة العملاء/المواعيد/المخزون"
              error={errors.hasOpsSystem}
            >
              <OptionGroup
                options={YES_NO}
                value={values.hasOpsSystem}
                onChange={(value) => handleChange("hasOpsSystem", value)}
              />
            </FieldWrapper>
            <FieldWrapper
              id="field-finance"
              label="تتبع الإيرادات والمصاريف؟"
              error={errors.tracksFinance}
            >
              <OptionGroup
                options={YES_NO}
                value={values.tracksFinance}
                onChange={(value) => handleChange("tracksFinance", value)}
              />
            </FieldWrapper>
          </div>
        </Section>

        <Section
          index="05"
          title="الأهداف والالتزام"
          description="أخبرنا بوضوح بما تريد تحقيقه واستعدادك للتغيير."
        >
          <FieldWrapper
            id="field-objectives"
            label="ما أهم 2–3 أهداف خلال 6 أشهر؟"
            error={errors.objectives}
          >
            <textarea
              className="min-h-[140px] w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-[var(--brand-primary)] focus:outline-none"
              placeholder="مثلاً: رفع المبيعات 30%، أتمتة الحجز، تحسين معدل الاحتفاظ..."
              value={values.objectives}
              onChange={(event) => handleChange("objectives", event.target.value)}
              data-question
            />
          </FieldWrapper>
          <FieldWrapper
            id="field-readiness"
            label="مدى استعدادك لتغيير أسلوب العمل"
          >
            <div className="space-y-3" data-question>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                className="w-full accent-[var(--brand-primary)]"
                value={values.readiness}
                onChange={(event) =>
                  handleChange("readiness", Number(event.target.value))
                }
              />
              <div className="flex justify-between text-xs text-white/60">
                {[1, 2, 3, 4, 5].map((mark) => (
                  <span key={mark}>{mark}</span>
                ))}
              </div>
              <p className="text-sm text-white/80">
                مستوى الاستعداد الحالي:
                <span className="mx-1 font-semibold text-[var(--brand-primary)]">
                  {values.readiness}/5
                </span>
              </p>
            </div>
          </FieldWrapper>
          <div className="flex items-center gap-3" data-question>
            <input
              id="field-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => handleChange("consent", event.target.checked)}
              className="h-5 w-5 rounded border border-white/30 bg-transparent text-[var(--brand-primary)] focus:ring-[var(--brand-primary)]"
            />
            <label htmlFor="field-consent" className="text-sm text-white/80">
              أوافق على أن يتواصل معي فريق Simsaar Soft خلال 24–48 ساعة لإبلاغي
              بالخطوات التالية.
            </label>
          </div>
          {errors.consent && (
            <p className="text-sm text-red-300">{errors.consent}</p>
          )}
        </Section>

        {serverError && (
          <div className="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">
            {serverError}
          </div>
        )}

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/60">
            بمجرد الإرسال سيصل تقييمك إلى فريقنا، ولا نعرض أي درجات هنا.
          </p>
          <Button
            type="submit"
            disabled={submitting || !minTimePassed}
            className="rounded-full px-10 py-6 text-base font-semibold shadow-[0_20px_40px_rgba(193,161,106,0.25)] bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)] disabled:opacity-60"
          >
            {submitting ? "جاري الإرسال..." : "إرسال التقييم"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Section({
  index,
  title,
  description,
  children,
}: {
  index: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section
      data-section
      className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-[var(--brand-primary)]">
          {index} — {title}
        </p>
        <p className="text-white/70">{description}</p>
      </div>
      {children}
    </section>
  );
}

function FieldWrapper({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="flex flex-col gap-3 text-sm text-white/80" data-question>
      <span className="text-base font-medium text-white">{label}</span>
      <div>{children}</div>
      {error && <span className="text-xs text-red-300">{error}</span>}
    </div>
  );
}

function OptionGroup({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3" data-question>
      {options.map((option) => (
        <button
          type="button"
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "flex-1 min-w-[120px] rounded-2xl border px-4 py-3 text-sm transition",
            value === option.value
              ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/20 text-white"
              : "border-white/10 bg-black/30 text-white/70 hover:border-white/30"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
