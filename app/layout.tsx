import type { Metadata } from "next";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { MotionEnhancer } from "../components/motion-enhancer";
import { sitePath } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CineGlam Media | 360° Brand & Marketing Partner",
    template: "%s | CineGlam Media",
  },
  description:
    "CineGlam Media is a 360° marketing agency for branding, creative production, digital growth and influencer marketing.",
  icons: {
    icon: sitePath("/favicon.svg"),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MotionEnhancer />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
