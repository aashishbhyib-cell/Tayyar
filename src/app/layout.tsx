import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { BottomNav } from "@/components/bottom-nav";
import { LanguageSelect } from "@/components/language-select";
import "./globals.css";

export const metadata: Metadata = { title: "TAYYAR", description: "Your Neighbourhood. Your Shops. One Marketplace." };

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={await getLocale()}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;800&family=Mukta+Mahee:wght@400;600;800&display=swap" />
      </head>
      <body>
        <NextIntlClientProvider>
          <header className="flex items-center justify-between bg-white px-4 py-3">
            <strong className="text-2xl font-extrabold text-green">TAYYAR</strong>
            <LanguageSelect />
          </header>
          <main className="mx-auto max-w-3xl px-4 pt-6 pb-28">{children}</main>
          <BottomNav />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
