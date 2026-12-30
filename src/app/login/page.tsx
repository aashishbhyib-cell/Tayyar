"use client";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase().auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const action = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const form = new FormData(e.currentTarget);
    const creds = { email: String(form.get("email")), password: String(form.get("password")) };
    setBusy(true);
    setError(false);
    const db = supabase();
    const { data, error } = action === "signup"
      ? await db.auth.signUp({ ...creds, options: { data: { locale } } })
      : await db.auth.signInWithPassword(creds);
    setBusy(false);
    if (error || !data.session) return setError(true);
    const { data: profile } = await db.from("profiles").select("locale").eq("id", data.session.user.id).single();
    if (profile) document.cookie = `locale=${profile.locale}; path=/; max-age=31536000; samesite=lax`;
    setEmail(data.session.user.email ?? null);
    router.refresh();
  }

  async function logout() {
    const { error } = await supabase().auth.signOut();
    if (error) return setError(true);
    setEmail(null);
  }

  const field = "min-h-12 w-full rounded-xl border border-green/30 bg-white px-3";
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <h1 className="text-3xl font-extrabold text-green">{t("account")}</h1>
      {email ? (
        <>
          <p className="break-all">{email}</p>
          <Button onClick={logout}>{t("logout")}</Button>
        </>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <label className="block">{t("email")}<input name="email" type="email" required autoComplete="email" className={field} /></label>
          <label className="block">{t("password")}<input name="password" type="password" required minLength={8} autoComplete="current-password" className={field} /></label>
          <Button value="login" disabled={busy} className="w-full">{t("login")}</Button>
          <Button value="signup" variant="outline" disabled={busy} className="w-full">{t("signup")}</Button>
        </form>
      )}
      {error && <p role="alert" className="font-semibold text-red-700">{t("authError")}</p>}
    </div>
  );
}
