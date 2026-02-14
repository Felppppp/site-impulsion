"use client";

import { useEffect, useState } from "react";
import { type UTMParams } from "@/types/tracking";
import { parseUTMFromURL, persistUTM, getAllUTM } from "@/lib/tracking/utm";

interface UseUTMResult {
    firstTouch: UTMParams;
    lastTouch: UTMParams;
    raw: UTMParams; // From current URL
}

export function useUTM(): UseUTMResult {
    const [params, setParams] = useState<UseUTMResult>({
        firstTouch: {},
        lastTouch: {},
        raw: {},
    });

    useEffect(() => {
        // 1. Parse current URL
        const currentParams = parseUTMFromURL(window.location.search);

        // 2. Persist
        persistUTM(currentParams);

        // 3. Update state from storage
        const stored = getAllUTM();
        setParams({
            firstTouch: stored.firstTouch,
            lastTouch: stored.lastTouch,
            raw: currentParams,
        });
    }, []);

    return params;
}
