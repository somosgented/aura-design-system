import "@/app/globals.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import { Gabarito, Geist, Geist_Mono } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DocsI18nProvider } from "@/components/layout/contexts/i18n";
import Nprogress from "@/components/Nprogress";
import { RegisterServiceWorker } from "@/components/pwa/RegisterServiceWorker";
import { SgdThemeSync } from "@/components/sgd/SgdThemeSync";
import { AuraThemeProvider } from "@/components/theme/AuraThemeProvider";
import { ThemeBootScript } from "@/components/theme/ThemeBootScript";
import { AURA_THEME_BOOT_SCRIPT } from "@/lib/aura-theme-boot";
import { SSR_DEFAULT_PHASE, themeForPhase } from "@/utils/sgd-phase";
import {
  siteDescription,
  siteName,
  siteOgImage,
  siteUrl,
} from "@/utils/site";

const gabarito = Gabarito({
  subsets: ["latin"],
  variable: "--font-gabarito",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  description: siteDescription,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    siteName,
    images: [siteOgImage],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfd" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1012" },
  ],
};

export default function Layout({ children }: LayoutProps<"/">) {
  const defaultPhase = SSR_DEFAULT_PHASE;
  const defaultTheme = themeForPhase(defaultPhase);

  return (
    <html
      lang="en"
      data-phase={defaultPhase}
      data-theme={defaultTheme}
      className={`${gabarito.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeBootScript html={AURA_THEME_BOOT_SCRIPT} />
      </head>
      <body className="flex min-h-screen flex-col bg-gray-1 font-sans text-gray-12">
        <RootProvider
          search={{ enabled: false }}
          theme={{ disableTransitionOnChange: false }}
        >
          <SgdThemeSync />
          <AuraThemeProvider>
            <Nprogress />
            <DocsI18nProvider>{children}</DocsI18nProvider>
          </AuraThemeProvider>
        </RootProvider>
        <RegisterServiceWorker />
        <Analytics />
      </body>
    </html>
  );
}
