import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hex & Sugar | Halloween Candy Boutique",
  description:
    "A neon Gen Z Halloween candy boutique delivering spellbinding treats and spooky-sweet vibes all October long.",
  openGraph: {
    title: "Hex & Sugar | Halloween Candy Boutique",
    description:
      "Glow up your treat stash with limited-edition Halloween sweets, neon bundles, and midnight drops crafted for Gen Z candy fiends.",
    url: "https://agentic-ab6ac97b.vercel.app",
    siteName: "Hex & Sugar",
    images: [
      {
        url: "https://agentic-ab6ac97b.vercel.app/og.png",
        width: 1200,
        height: 630,
        alt: "Hex & Sugar neon candy spread with Halloween vibes",
      },
    ],
  },
  metadataBase: new URL("https://agentic-ab6ac97b.vercel.app"),
  twitter: {
    card: "summary_large_image",
    title: "Hex & Sugar | Halloween Candy Boutique",
    description:
      "Summon limited-edition neon candy drops, midnight bundles, and spooky-sweet merch from Hex & Sugar.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-white`}
      >
        {children}
      </body>
    </html>
  );
}
