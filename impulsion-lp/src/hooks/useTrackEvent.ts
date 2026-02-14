"use client";

import { useCallback } from "react";
import { trackEvent } from "@/lib/tracking/analytics";
import { type TrackEventPayload } from "@/types/tracking";

export function useTrackEvent() {
    const track = useCallback((payload: TrackEventPayload) => {
        trackEvent(payload);
    }, []);

    return track;
}
