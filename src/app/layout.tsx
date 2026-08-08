import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { siteConfig } from "@/config/site-config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a0b",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.business.url),
  title: {
    default: `${siteConfig.business.fullName} — ${siteConfig.business.tagline}`,
    template: `%s — ${siteConfig.business.name}`,
  },
  description: siteConfig.business.description,
  keywords: [
    "lavagem de carro no condomínio",
    "lava rápido condomínio",
    "lavagem automotiva a domicílio",
    "estética automotiva",
    "lavagem de carro por assinatura",
  ],
  openGraph: {
    title: `${siteConfig.business.fullName} — ${siteConfig.business.tagline}`,
    description: siteConfig.business.description,
    url: siteConfig.business.url,
    siteName: siteConfig.business.fullName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.business.fullName} — ${siteConfig.business.tagline}`,
    description: siteConfig.business.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-mist text-ink font-sans">{children}</body>
    </html>
  );
}
