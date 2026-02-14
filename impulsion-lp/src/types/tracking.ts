export interface UTMParams {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    gclid?: string;
    fbclid?: string;
}

export type ScrollDepthMilestone = 25 | 50 | 75 | 100;

export interface TrackEventPayload {
    event: string;
    category: string;
    label?: string;
    value?: number;
    metadata?: Record<string, unknown>;
}

export interface PixelConfig {
    gtmId: string;
    metaPixelId: string;
    ga4Id: string;
    debug: boolean;
}
