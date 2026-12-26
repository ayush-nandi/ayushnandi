import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayush Nandi | CSE and AI/ML Portfolio",
  description:
    "Portfolio of Ayush Nandi, a CSE undergraduate at IEM Kolkata focused on AI/ML, product development, and problem solving.",
  authors: [{ name: "Ayush Nandi" }],
  keywords: [
    "Ayush Nandi",
    "portfolio",
    "AI",
    "ML",
    "Python",
    "CSE",
    "IEM Kolkata",
  ],
  openGraph: {
    title: "Ayush Nandi | CSE and AI/ML Portfolio",
    description:
      "CSE undergraduate at IEM Kolkata focused on AI/ML, web products, and hackathon projects.",
    url: "https://ayushnandi.dev",
    siteName: "Ayush Nandi",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070e0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="noise">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
