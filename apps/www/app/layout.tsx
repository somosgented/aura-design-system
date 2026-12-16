import "@/app/globals.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import { Gabarito } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DocsI18nProvider } from "@/components/layout/contexts/i18n";
import Nprogress from "@/components/Nprogress";
import { RegisterServiceWorker } from "@/components/pwa/RegisterServiceWorker";
import { AuraThemeProvider } from "@/components/theme/AuraThemeProvider";
import { ThemeBootScript } from "@/components/theme/ThemeBootScript";
import { AURA_THEME_BOOT_SCRIPT } from "@/lib/aura-theme-boot";
import {
  siteDescription,
  siteName,
  siteOgImage,
  siteUrl,
} from "@/utils/site";

const gabarito = Gabarito({
  subsets: ["latin"],
  variable: "--font-gabarito",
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
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1012" },
  ],
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={gabarito.variable} suppressHydrationWarning>
      <head>
        <ThemeBootScript html={AURA_THEME_BOOT_SCRIPT} />
      </head>
      <body className="font-sans flex flex-col min-h-screen">
        <RootProvider
          search={{ enabled: false }}
          theme={{ disableTransitionOnChange: false }}
        >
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
