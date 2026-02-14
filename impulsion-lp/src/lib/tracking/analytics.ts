import { pushToDataLayer } from "@/lib/tracking/gtm";
import { trackMetaCustomEvent } from "@/lib/tracking/meta-pixel";
import { getAllUTM } from "@/lib/tracking/utm";
import { trackingConfig } from "@/config/tracking";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { type TrackEventPayload } from "@/types/tracking";

export const trackEvent = ({
    event,
    category,
    label,
    value,
    metadata,
}: TrackEventPayload): void => {
    const utms = getAllUTM();
    const enhancedMetadata = {
        ...metadata,
        ...utms.firstTouch,
        last_touch: utms.lastTouch,
    };

    const payload = {
        event,
        category,
        label,
        value,
        metadata: enhancedMetadata,
    };

    // 1. GTM
    pushToDataLayer(payload);

    // 2. Meta Pixel
    trackMetaCustomEvent(event, enhancedMetadata);

    // 3. Debug
    if (trackingConfig.debug) {
        console.group(`[Analytics] ${event}`);
        console.log("Payload:", payload);
        console.log("UTMs:", utms);
        console.groupEnd();
    }
};

export const trackPageView = (pageData?: Record<string, unknown>): void => {
    trackEvent({
        event: TRACKING_EVENTS.PAGE_VIEW,
        category: "navigation",
        metadata: {
            url: typeof window !== "undefined" ? window.location.href : "",
            referrer: typeof window !== "undefined" ? document.referrer : "",
            timestamp: new Date().toISOString(),
            ...pageData,
        },
    });
};
