import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { PageTransition } from "@/components/providers/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/loading/LoadingScreen";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Muhammad Awais Tanveer | SEO, Outreach & Monetization Expert",
  description:
    "Muhammad Awais Tanveer helps brands, publishers, websites, and apps grow through SEO strategy, outreach, link building, guest posting, and monetization systems.",
  keywords: [
    "SEO expert", "outreach manager", "link building services", "guest posting services",
    "web monetization", "app monetization", "SEO strategy", "publisher growth",
    "Growth Roar SEO department", "Muhammad Awais Tanveer",
  ],
  authors: [{ name: "Muhammad Awais Tanveer" }],
  openGraph: {
    title: "Muhammad Awais Tanveer | SEO, Outreach & Monetization Expert",
    description: "I help brands, publishers, and digital businesses rank higher, earn powerful backlinks, and turn organic traffic into real revenue.",
    type: "website",
    url: "https://awais.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Awais Tanveer | SEO, Outreach & Monetization Expert",
    description: "I help brands, publishers, and digital businesses rank higher, earn powerful backlinks, and turn organic traffic into real revenue.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#050810] text-[#f9fafb] antialiased overflow-x-hidden">
        <LenisProvider>
          <CustomCursor />
          <LoadingScreen />
          <ScrollProgress />
          <Navbar />
          <main>
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
