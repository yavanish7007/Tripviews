import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import SiteShell from "./site-shell";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/raleway";
import "@fontsource-variable/source-code-pro";
import "./globals.css";
import "./premium-visual-experiment.css";

export const metadata: Metadata = {
  title: "TripViews — Find your next view",
  description:
    "Discover practical mountain destination guides, local places, and creator perspectives for your next trip.",
  applicationName: "TripViews",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090a0c",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" data-visual-experiment="premium">
      <head>
      </head>
      <body><Script src="/theme-init.js" nonce={nonce} strategy="beforeInteractive" /><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
