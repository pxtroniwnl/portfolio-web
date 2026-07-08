import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, IBM_Plex_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/language-context";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pxtroniwnl.github.io/portfolio-web"),
  title: "Alejandro Patrón — AI Startups & Data Engineering",
  description:
    "I build AI-powered startups on top of solid data engineering. From Cartagena, Colombia — turning messy, real-world data into products people actually use.",
  openGraph: {
    title: "Alejandro Patrón — AI Startups & Data Engineering",
    description:
      "I build AI-powered startups on top of solid data engineering. Building Bequo from Cartagena, shipping to the world.",
    url: "https://pxtroniwnl.github.io/portfolio-web",
    siteName: "Alejandro Patrón",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${figtree.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
