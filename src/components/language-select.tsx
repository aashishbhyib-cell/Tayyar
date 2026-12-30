"use client";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { locales } from "@/i18n/locales";
import { supabase } from "@/lib/supabase";

export function LanguageSelect() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations();

  async function change(value: string) {
    document.cookie = `locale=${value}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
    const db = supabase();
    const { data } = await db.auth.getUser();
    if (data.user) await db.from("profiles").update({ locale: value }).eq("id", data.user.id);
  }

  return (
    <select aria-label={t("language")} value={locale} onChange={(e) => change(e.target.value)}
      className="min-h-11 rounded-lg border border-green/30 bg-white px-2 text-ink">
      {Object.entries(locales).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
    </select>
  );
}
