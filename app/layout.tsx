import type { Metadata, Viewport } from "next";
import SiteShell from "./site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "TripViews — Find your next view",
  description:
    "Discover practical mountain destination guides, local places, and creator perspectives for your next trip.",
  applicationName: "TripViews",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f5f0",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
