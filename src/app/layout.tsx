import type { Metadata, Viewport } from "next";
import { Caveat, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion-provider";
import { profile } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name}, full stack developer`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.headline} ${profile.intro}`,
  openGraph: {
    title: `${profile.name}, full stack developer`,
    description: profile.headline,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1637f0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${caveat.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-dvh p-2 sm:p-4">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-electric px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          {/* The white card every page sits in */}
          <div className="flex min-h-[calc(100dvh-1rem)] flex-col overflow-clip rounded-[22px] bg-ink sm:min-h-[calc(100dvh-2rem)] sm:rounded-[32px]">
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
