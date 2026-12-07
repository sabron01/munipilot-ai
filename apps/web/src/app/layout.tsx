import type { Metadata } from "next";
import "./styles.css";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Pilotage des investissements — Tataouine",
  description: "Suivi des projets d’investissement de la Commune de Tataouine",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale =
    (await cookies()).get("pm_locale")?.value === "ar" ? "ar" : "fr";
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}
