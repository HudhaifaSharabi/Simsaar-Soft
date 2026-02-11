import type { Metadata } from "next";

import { EventLanding } from "@/components/event/EventLanding";

import { locales } from "@/lib/i18n";

const title = "عرض تأسيس متجر إلكتروني بـ 590 ريال | سمسار";
const description =
  "نؤسس متجرك بالكامل، نختار المنتج المربح، ونشرف عليك 30 يوم. خصم محدود لـ 10 مقاعد قبل انتهاء العداد.";

export const metadata: Metadata = {
  title,
  description,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function EventPage() {
  return <EventLanding />;
}
