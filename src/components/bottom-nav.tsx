"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Store, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", key: "customer", icon: Home },
  { href: "/seller", key: "myShop", icon: Store },
  { href: "/login", key: "account", icon: User },
] as const;

export function BottomNav() {
  const path = usePathname();
  const t = useTranslations();
  return (
    <nav className="fixed inset-x-0 bottom-0 flex border-t border-green/15 bg-white pb-[env(safe-area-inset-bottom)]">
      {items.map(({ href, key, icon: Icon }) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
          className={cn("flex flex-1 flex-col items-center py-2 text-sm", path === href ? "font-bold text-green" : "text-ink/60")}>
          <Icon aria-hidden /> {t(key)}
        </Link>
      ))}
    </nav>
  );
}
