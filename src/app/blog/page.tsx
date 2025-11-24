import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { defaultLocale, locales, normalizeLocale } from "@/lib/i18n";

const pickLocaleFromHeaders = async () => {
  const headerList = await headers();
  const acceptLanguage = headerList.get("accept-language") ?? "";
  const preferred = acceptLanguage.split(",")[0]?.trim().slice(0, 2) ?? defaultLocale;
  const normalized = normalizeLocale(preferred);
  return locales.includes(normalized) ? normalized : defaultLocale;
};

export default async function BlogRootRedirect() {
  const locale = await pickLocaleFromHeaders();
  redirect(`/${locale}/blog`);
}
