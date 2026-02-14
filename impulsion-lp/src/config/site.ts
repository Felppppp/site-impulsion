export const siteConfig = {
    name: "Site Name",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    description: "Site description",
    ogImage: "https://ui.shadcn.com/og.jpg",
} as const;

export type SiteConfig = typeof siteConfig;
