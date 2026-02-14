import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { trackingConfig } from "@/config/tracking";
import { siteConfig } from "@/config/site";
import { initGTM } from "@/lib/tracking/gtm";
import { initMetaPixel } from "@/lib/tracking/meta-pixel";
import { TrackingProvider } from "@/providers/TrackingProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${fontBody.variable}`}>
      <body className="antialiased min-h-screen bg-bg-0 font-body text-text-1 selection:bg-primary selection:text-black">
        {trackingConfig.gtmId && (
          <Script
            id="gtm-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: initGTM(trackingConfig.gtmId),
            }}
          />
        )}
        {trackingConfig.metaPixelId && (
          <Script
            id="meta-pixel-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: initMetaPixel(trackingConfig.metaPixelId),
            }}
          />
        )}

        <TrackingProvider>
          {children}
        </TrackingProvider>
      </body>
    </html>
  );
}
