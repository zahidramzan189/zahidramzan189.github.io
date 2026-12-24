import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import { site } from "@/config/site";

const title = `${site.name} | ${site.role}`;
const images = [{ url: "/images/og.jpg", width: 1200, height: 630, alt: title }];

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title, description: site.description, images },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0d3f4a" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: title,
  description: site.description,
  url: site.url,
  image: `${site.url}${site.portrait}`,
  email: site.email,
  telephone: site.phone,
  areaServed: "Worldwide",
  founder: { "@type": "Person", name: site.name, sameAs: [site.linkedin] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
