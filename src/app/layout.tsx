import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site } from "@/config/site";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/fx/Preloader";
import { Cursor } from "@/components/fx/Cursor";
import { WhatsAppFab } from "@/components/fx/WhatsAppFab";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { ScrollProgress } from "@/components/fx/ScrollProgress";
import { introInitScript } from "@/lib/intro";
import { DevChecklist } from "@/components/layout/DevChecklist";
import { themeInitScript } from "@/components/layout/ThemeToggle";
import { getNavItems, getSetupChecklist } from "@/lib/content";
import { CV_URL, getCvInfo } from "@/lib/cv";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: ["Zahid Ramzan", "Machine Learning Engineer", "AI Engineer", "ML Engineer", "MediNet", "ShelfScanner", "Credit Risk Engine", "Machine Learning", "Deep Learning", "NLP", "Python Developer", "Portfolio"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.title}`,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.title}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070d" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/portrait/portrait-profile.jpg`,
  sameAs: [site.links.github, site.links.linkedin, site.links.fiverr].filter(Boolean),
  email: `mailto:${site.links.email}`,
  telephone: site.links.phone,
  alumniOf: "The Islamia University of Bahawalpur",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const nav = getNavItems();
  const cv = await getCvInfo();
  const isDev = process.env.NODE_ENV !== "production";

  return (
    <html lang="en" data-intro="running" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
        <noscript><style>{".preloader-root{display:none}"}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body id="top" className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-bg-elev focus:px-4 focus:py-2 focus:text-fg">
          Skip to content
        </a>
        <Providers>
          <Preloader />
          <SmoothScroll />
          <ScrollProgress />
          <Cursor />
          <div className="grain" aria-hidden="true" />
          <Navbar items={nav} cvHref={cv.available ? CV_URL : undefined} />
          <main id="main">{children}</main>
          <Footer items={nav} />
          <WhatsAppFab />
          {isDev && <DevChecklist items={await getSetupChecklist()} />}
        </Providers>
      </body>
    </html>
  );
}
