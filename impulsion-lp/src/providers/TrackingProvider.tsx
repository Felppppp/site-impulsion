"use client";

import { useEffect, type ReactNode } from "react";
import { useUTM } from "@/hooks/useUTM";
import { useScrollDepth } from "@/hooks/useScrollDepth";
import { trackPageView } from "@/lib/tracking/analytics";

interface TrackingProviderProps {
    children: ReactNode;
}

export function TrackingProvider({ children }: TrackingProviderProps) {
    // 1. Capture/Persist UTMs
    useUTM();

    // 2. Track Scroll Depth
    useScrollDepth();

    // 3. Track Page View on Mount
    useEffect(() => {
        trackPageView();
    }, []);

    return <>{children}</>;
}
