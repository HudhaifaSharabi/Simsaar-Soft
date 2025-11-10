import { z } from "zod";

const trimmedString = z.string().trim();
const phoneRegex = /^[+\d\s().-]{6,}$/;
const urlMessage = "الرابط غير صالح";

const optionalEmail = z
  .union([trimmedString.email("البريد الإلكتروني غير صالح"), z.literal("")])
  .transform((value) => (value === "" ? undefined : value));

const optionalPhone = z
  .union([
    trimmedString.regex(phoneRegex, "رقم الهاتف غير صالح"),
    z.literal(""),
  ])
  .transform((value) => (value === "" ? undefined : value));

const optionalUrl = z
  .union([trimmedString.url(urlMessage), z.literal("")])
  .transform((value) => (value === "" ? undefined : value));

export const evaluationSchema = z
  .object({
    email: optionalEmail.optional(),
    phone: optionalPhone.optional(),
    website: optionalUrl.optional(),
    social: optionalUrl.optional(),
    businessType: z.enum(["salon", "restaurant", "ecommerce", "clinic", "other"], {
      errorMap: () => ({ message: "اختيار نوع النشاط مطلوب" }),
    }),
    hasPlatform: z.enum(["yes", "no"]),
    marketingBudget: z.enum(["low", "medium", "high"]),
    hasMarketingOwner: z.enum(["yes", "no"]),
    hasOpsSystem: z.enum(["yes", "no"]),
    tracksFinance: z.enum(["yes", "no"]),
    objectives: trimmedString
      .min(10, "نحتاج وصفًا قصيرًا للأهداف")
      .max(400, "الرجاء الاختصار"),
    readiness: z.number().min(1).max(5),
    consent: z.literal(true, {
      errorMap: () => ({ message: "يجب الموافقة على التواصل" }),
    }),
    honeypot: z.string().optional(),
    submittedAt: trimmedString,
    clientUA: trimmedString,
    durationMs: z.number().int().nonnegative(),
  })
  .refine((data) => data.email || data.phone, {
    message: "نحتاج بريدًا إلكترونيًا أو رقم هاتف على الأقل",
    path: ["email"],
  })
  .refine((data) => !data.honeypot, {
    message: "تم اكتشاف نشاط مريب",
    path: ["honeypot"],
  });

export type EvaluationPayload = z.infer<typeof evaluationSchema>;

const MIN_DURATION_MS = 5000;

export function isSpam(payload: EvaluationPayload) {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return true;
  }
  if (payload.durationMs < MIN_DURATION_MS) {
    return true;
  }
  return false;
}
