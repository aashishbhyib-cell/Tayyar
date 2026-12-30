"use client";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { locales } from "@/i18n/locales";

export function LanguageSelect() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations();
  return (
    <select
      aria-label={t("language")}
      value={locale}
      onChange={(e) => {
        document.cookie = `locale=${e.target.value}; path=/; max-age=31536000; samesite=lax`;
        router.refresh();
      }}
      className="min-h-11 rounded-lg border border-green/30 bg-white px-2 text-ink"
    >
      {Object.entries(locales).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
    </select>
  );
}
