import type { Metadata } from "next";

import { EventLanding } from "@/components/event/EventLanding";

const title = "عرض تأسيس متجر إلكتروني بـ 590 ريال | سمسار";
const description =
  "نؤسس متجرك بالكامل، نختار المنتج المربح، ونشرف عليك 30 يوم. خصم محدود لـ 10 مقاعد قبل انتهاء العداد.";

export const metadata: Metadata = {
  title,
  description,
};

export default function EventPage() {
  return <EventLanding />;
}
