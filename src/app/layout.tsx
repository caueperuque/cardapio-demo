import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { SheetGuard } from "@/components/sheet-guard";
import { ThemeProvider } from "@/components/theme-provider";
import { restaurant } from "@/data/restaurant";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = `${restaurant.name} · Cardápio`;
const description = `${restaurant.kind} em ${restaurant.city}. ${restaurant.tagline} Veja o cardápio e peça pelo WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { type: "website", locale: "pt_BR", siteName: restaurant.name, title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const brandVars = {
  "--brand-light": restaurant.brand.light,
  "--brand-dark": restaurant.brand.dark,
  "--brand-on-light": restaurant.brand.onLight,
  "--brand-on-dark": restaurant.brand.onDark,
} as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: o next-themes aplica a classe do tema antes da hidratação.
    <html lang="pt-BR" style={brandVars} suppressHydrationWarning>
      <body>
        <SheetGuard />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
