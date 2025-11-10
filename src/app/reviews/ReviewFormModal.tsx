"use client";

import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import StarRating from "./StarRating";
import type { Review, ReviewStats } from "@/lib/reviews";

type ReviewFormValues = {
  name: string;
  company: string;
  email: string;
  message: string;
  rating: number;
};

const INITIAL_STATE: ReviewFormValues = {
  name: "",
  company: "",
  email: "",
  message: "",
  rating: 5,
};

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess: (payload: { item: Review; stats: ReviewStats }) => void;
};

export default function ReviewFormModal({
  open,
  onClose,
  onSuccess,
}: Props) {
  const [values, setValues] = useState<ReviewFormValues>(INITIAL_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setValues(INITIAL_STATE);
      setErrors({});
      setServerError("");
    }
  }, [open]);

  if (!open) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!values.name.trim()) nextErrors.name = "الاسم مطلوب";
    if (!values.message.trim()) nextErrors.message = "نحتاج رسالتك لتقييم التجربة";
    if (values.email && !/^[\w-.]+@[\w-]+\.[a-z]{2,}$/i.test(values.email)) {
      nextErrors.email = "البريد غير صالح";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const locale =
    typeof document !== "undefined" &&
    document.documentElement?.lang === "en"
      ? "en"
      : "ar";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setServerError("");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error ?? "request_failed");
      }

      const data = (await response.json()) as {
        item: Review;
        stats: ReviewStats;
      };

      onSuccess(data);
      setValues(INITIAL_STATE);
      onClose();
    } catch (error) {
      console.error("[ReviewFormModal]", error);
      setServerError("حدث خطأ غير متوقع، حاول مرة أخرى.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
      aria-label="نموذج إضافة تقييم"
    >
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-[var(--background)]/95 p-8 shadow-2xl">
        <button
          type="button"
          aria-label="إغلاق"
          className="absolute left-6 top-6 rounded-full border border-white/10 p-2 text-white/70 hover:text-white"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mb-8 space-y-3 text-right">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
            أضف تقييمك
          </p>
          <h3 className="text-3xl font-black text-white">
            كيف ساعدناك على النمو؟
          </h3>
          <p className="text-white/70">
            شارك قصتك مع الشركاء المحتملين. نعرض فقط التقييمات الحقيقية بعد
            مراجعة سريعة.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2 text-sm text-white/70">
              الاسم الكامل *
              <input
                type="text"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--brand-primary)] focus:outline-none"
                value={values.name}
                onChange={(event) =>
                  setValues((prev) => ({ ...prev, name: event.target.value }))
                }
              />
              {errors.name && (
                <span className="text-sm text-red-400">{errors.name}</span>
              )}
            </label>
            <label className="space-y-2 text-sm text-white/70">
              الشركة
              <input
                type="text"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--brand-primary)] focus:outline-none"
                value={values.company}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    company: event.target.value,
                  }))
                }
              />
            </label>
            <label className="space-y-2 text-sm text-white/70">
              البريد الإلكتروني
              <input
                type="email"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--brand-primary)] focus:outline-none"
                value={values.email}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    email: event.target.value,
                  }))
                }
              />
              {errors.email && (
                <span className="text-sm text-red-400">{errors.email}</span>
              )}
            </label>
            <div className="space-y-2">
              <span className="text-sm text-white/70">التقييم</span>
              <StarRating
                value={values.rating}
                onChange={(rating) =>
                  setValues((prev) => ({ ...prev, rating }))
                }
                allowHalf
                size="lg"
              />
            </div>
          </div>

          <label className="space-y-2 text-sm text-white/70">
            رسالتك *
            <textarea
              className="min-h-[140px] w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--brand-primary)] focus:outline-none"
              value={values.message}
              onChange={(event) =>
                setValues((prev) => ({
                  ...prev,
                  message: event.target.value,
                }))
              }
            />
            {errors.message && (
              <span className="text-sm text-red-400">{errors.message}</span>
            )}
          </label>

          {serverError && (
            <div className="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">
              {serverError}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/50">
              لن نعرض بريدك الإلكتروني، نستخدمه فقط للتأكيد.
            </p>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="ghost"
                className="rounded-full border border-white/15 px-6 py-3 text-white/80 hover:bg-white/10"
                onClick={onClose}
                disabled={submitting}
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                className="rounded-full bg-[var(--brand-primary)] px-8 py-3 text-[var(--brand-dark)] hover:bg-[var(--brand-accent)]"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري الإرسال
                  </>
                ) : (
                  "حفظ التقييم"
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
