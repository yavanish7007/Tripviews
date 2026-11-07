import type { Metadata, Viewport } from "next";
import SiteShell from "./site-shell";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/cormorant-garamond";
import "lenis/dist/lenis.css";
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" data-visual-experiment="premium">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var r=document.documentElement;var t=null;try{t=localStorage.getItem("tripviews-theme")}catch(e){}var s=t==="light"||t==="dark"?t:"dark";r.setAttribute("data-theme",s);r.setAttribute("data-theme-source",t==="light"||t==="dark"?"user":"default");document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=s==="dark"?"#090a0c":"#f3f5f0"})})()`,
          }}
        />
      </head>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
