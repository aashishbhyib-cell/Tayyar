import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations();
  return (
    <>
      <h1 className="text-4xl font-extrabold leading-tight text-green">{t("headline")}</h1>
      <ol className="mt-6 rounded-2xl bg-green p-5 text-white">
        {(["step1", "step2", "step3"] as const).map((k, i) => (
          <li key={k} className="flex gap-3 border-b-2 border-dashed border-white/30 py-3 last:border-0">
            <b className="text-marigold">{i + 1}</b> {t(k)}
          </li>
        ))}
      </ol>
      <p className="mt-6 rounded-2xl bg-white p-6 text-center">{t("noShops")}</p>
    </>
  );
}
