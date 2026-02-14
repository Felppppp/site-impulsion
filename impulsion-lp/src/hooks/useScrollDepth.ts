"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/tracking/analytics";
import { TRACKING_EVENTS } from "@/lib/tracking/events";

const MILESTONES = [25, 50, 75, 100] as const;

export function useScrollDepth() {
    const trackedRef = useRef<Set<number>>(new Set());

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            if (documentHeight === windowHeight) return;

            const percentage = Math.round(
                (scrollTop / (documentHeight - windowHeight)) * 100
            );

            MILESTONES.forEach((milestone) => {
                if (percentage >= milestone && !trackedRef.current.has(milestone)) {
                    trackedRef.current.add(milestone);
                    trackEvent({
                        event: TRACKING_EVENTS.SCROLL_DEPTH,
                        category: "engagement",
                        value: milestone,
                        label: `${milestone}%`,
                        metadata: {
                            percentage,
                        },
                    });
                }
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        // Initial check in case user lands scrolled down
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
}
