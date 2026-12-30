import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { isLocale } from "./locales";

export default getRequestConfig(async () => {
  const saved = (await cookies()).get("locale")?.value;
  const locale = isLocale(saved) ? saved : "hi-Latn";
  return { locale, messages: (await import(`../../messages/${locale}.json`)).default };
});
