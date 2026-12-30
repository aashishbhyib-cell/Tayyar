import { ClipboardList, PackagePlus, Store } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const tiles = [{ key: "newOrders", icon: ClipboardList }, { key: "addProduct", icon: PackagePlus }, { key: "shopDetails", icon: Store }] as const;

export default function SellerPage() {
  const t = useTranslations();
  return (
    <>
      <h1 className="text-3xl font-extrabold text-green">{t("myShop")}</h1>
      <p className="mt-1">{t("soon")}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {tiles.map(({ key, icon: Icon }) => (
          <Button key={key} variant="outline" disabled className="min-h-24 flex-col text-xl">
            <Icon aria-hidden /> {t(key)}
          </Button>
        ))}
      </div>
    </>
  );
}
