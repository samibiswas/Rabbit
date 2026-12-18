import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Hind_Siliguri, Manrope } from "next/font/google";
import { I18nProvider } from "@/lib/i18n/context";
import { ThemeProvider } from "@/lib/theme/context";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

// Display: Baloo Da 2 — heavy rounded bold Bangla headlines (Sami's reference style, proper conjuncts)
const balooDa = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-anek-bangla",
  display: "swap",
});

// Clean Latin companion for English words, prices and numbers
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rabbit-services.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rabbit Service — Complete Home & Property Solutions",
  description:
    "Home Maintenance & Property Solutions: repairs, routine maintenance, installations, renovation, cleaning, and technical works.",
  openGraph: {
    title: "Rabbit Service — Complete Home & Property Solutions",
    description:
      "Home Maintenance & Property Solutions: repairs, routine maintenance, installations, renovation, cleaning, and technical works.",
    type: "website",
    siteName: "Rabbit Service",
    locale: "bn_BD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${hindSiliguri.variable} ${balooDa.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#7a5ae0] selection:text-white">
        <ThemeProvider>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
