export const trackingConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "", // GTM-XXXXXXX
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "", // 0000000000
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "", // G-XXXXXXXXXX
  debug: process.env.NODE_ENV === "development",
} as const;
