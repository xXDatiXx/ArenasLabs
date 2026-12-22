import type { Metadata, Viewport } from "next";
import { asset, SITE_URL } from "@/lib/site";
import "./globals.css";

const TITLE = "ArenasLabs: software a la medida para pymes en México";
const DESCRIPTION =
  "Desarrollo web, sistemas a la medida y paneles administrativos para empresas y negocios pequeños que buscan buena calidad a un precio razonable.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: { url: asset("/favicon.svg"), type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    siteName: "ArenasLabs",
    title: TITLE,
    description: "Sitios web, sistemas y paneles administrativos para empresas y negocios pequeños, desde 2023.",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "ArenasLabs: software a la medida para pymes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "Sitios web, sistemas y paneles administrativos para empresas y negocios pequeños, desde 2023.",
    images: ["/share.jpg"],
  },
  other: { "site-kind": "software", "page-type": "software" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f2f7f4",
};

// The hero's entrance and the moments' guard run before the first paint (references/motion.md).
const BOOT =
  "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);";

const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/ui/stat/fragment.css",
  "/assets/ui/checklist/fragment.css",
  "/assets/diagrams/diagram.css",
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es-MX"
      data-type="software"
      data-radius="soft"
      data-ground="sage"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap"
        />
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={asset(href)} precedence="kit" />
        ))}
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script src={asset("/assets/backgrounds/backgrounds.js")} />
        <link rel="modulepreload" href={asset("/assets/moments/moments.js")} />
        <link rel="modulepreload" href={asset("/assets/moments/lib.js")} />
        <link rel="modulepreload" href={asset("/assets/moments/line-carries-colour/moment.js")} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
