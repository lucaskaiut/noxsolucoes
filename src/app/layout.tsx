import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { AnalyticsTracker } from "@/components/analytics/analytics-tracker";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import { site } from "@/lib/site";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const title =
  "Nox Soluções em Tecnologia | Desenvolvimento de Software Sob Medida";
const description =
  "Software house em Curitiba. Desenvolvemos sistemas web (ERP, CRM, SaaS), aplicativos Android e iOS, integrações entre sistemas e agentes de IA sob medida para empresas de todo o Brasil.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "desenvolvimento de software",
    "software house",
    "sistemas web sob medida",
    "desenvolvimento de aplicativos",
    "plataforma SaaS",
    "ERP sob medida",
    "CRM sob medida",
    "inteligência artificial para empresas",
    "integração de APIs",
    "consultoria tecnológica",
    "Nox Soluções em Tecnologia",
    "Curitiba",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: "/images/og-nox.png",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      "/images/og-nox.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-body">
        <AnalyticsTracker />
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
