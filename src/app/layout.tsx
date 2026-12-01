import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";

const description = `${site.name}: ${site.shortTitle}. ${site.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.shortTitle}`,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  keywords: [
    "Vyom Pant",
    "backend engineer",
    "distributed systems",
    "software engineer",
    "Java",
    "Kotlin",
    "Spring Boot",
    "fintech",
    "AI engineering",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.shortTitle}`,
    description: site.headline,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.headline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.shortTitle}`,
    description: site.headline,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0f13" },
    { media: "(prefers-color-scheme: light)", color: "#f4f5f7" },
  ],
};

// Runs before paint so the saved theme is applied without a flash. Dark is the default.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
