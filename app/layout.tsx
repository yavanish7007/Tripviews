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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=document.documentElement;var t=localStorage.getItem("tripviews-theme");var s=t==="dark"||t==="light"?t:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");r.setAttribute("data-theme",s);r.setAttribute("data-theme-source",t==="dark"||t==="light"?"user":"system");document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=s==="dark"?"#090a0c":"#f3f5f0"})}catch(e){var r=document.documentElement;var s=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";r.setAttribute("data-theme",s);r.setAttribute("data-theme-source","system")}})()`,
          }}
        />
      </head>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
