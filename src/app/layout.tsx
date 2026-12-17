import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { CursorProvider } from "@/components/cursor/CursorProvider";
import { IntroLoader } from "@/components/shared/IntroLoader";
import { Toaster } from "@/components/ui/Toaster";
import { publicEnv } from "@/lib/env";
import { BRAND } from "@/lib/seo/site";
import { withBasePath } from "@/lib/utils/base-path";
import "@/styles/globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: { default: `${BRAND.shortName} - ${BRAND.tagline}`, template: `%s · ${BRAND.shortName}` },
  applicationName: BRAND.shortName,
  icons: { icon: withBasePath("/brand/qtonz-mark.svg") },
  // Indexing is switched on at public launch (SEO stage).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      {/* Browser extensions (ColorZilla adds cz-shortcut-listen) write attributes onto <body>
          before React loads; this keeps that from being reported as a hydration mismatch. */}
      <body className="bg-ink font-sans text-bone antialiased" suppressHydrationWarning>
        <IntroLoader />
        <CursorProvider>{children}</CursorProvider>
        <Toaster />
      </body>
    </html>
  );
}
