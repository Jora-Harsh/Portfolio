import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { profile } from "@/content/profile";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

/*
 * Set NEXT_PUBLIC_SITE_URL in .env.local (and on Vercel) to the live URL so
 * Open Graph and canonical links point at the deployed site.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const siteName = `${profile.name} — Portfolio`;
const pageTitle = `${profile.name} — ${profile.role}`;
const description = `${profile.role} in ${profile.location}. ${profile.hero.line} Explore projects and get in touch.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: `%s — ${profile.name}`,
  },
  description,
  applicationName: siteName,
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName,
    title: pageTitle,
    description,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-dvh bg-background font-sans text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-small focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
