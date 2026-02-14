import Cookies from "js-cookie";
import { type UTMParams } from "@/types/tracking";

const UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "fbclid",
] as const;

const FIRST_TOUCH_COOKIE = "utm_first";
const LAST_TOUCH_STORAGE = "utm_last";

export const parseUTMFromURL = (queryString?: string | URLSearchParams): UTMParams => {
    if (typeof window === "undefined" && !queryString) return {};

    const search = queryString || window.location.search;
    const searchParams = typeof search === "string" ? new URLSearchParams(search) : search;
    const params: UTMParams = {};
    let hasUTM = false;

    UTM_KEYS.forEach((key) => {
        const value = searchParams.get(key);
        if (value) {
            params[key] = value;
            hasUTM = true;
        }
    });

    return hasUTM ? params : {};
};

export const persistUTM = (params: UTMParams): void => {
    if (Object.keys(params).length === 0) return;

    // First Touch - Cookie (7 days)
    if (!Cookies.get(FIRST_TOUCH_COOKIE)) {
        Cookies.set(FIRST_TOUCH_COOKIE, JSON.stringify(params), { expires: 7, path: "/" });
    }

    // Last Touch - Session
    if (typeof window !== "undefined") {
        sessionStorage.setItem(LAST_TOUCH_STORAGE, JSON.stringify(params));
    }
};

export const getFirstTouchUTM = (): UTMParams => {
    const cookie = Cookies.get(FIRST_TOUCH_COOKIE);
    if (!cookie) return {};
    try {
        return JSON.parse(cookie);
    } catch {
        return {};
    }
};

export const getLastTouchUTM = (): UTMParams => {
    if (typeof window === "undefined") return {};
    const storage = sessionStorage.getItem(LAST_TOUCH_STORAGE);
    if (!storage) return {};
    try {
        return JSON.parse(storage);
    } catch {
        return {};
    }
};

export const getAllUTM = (): { firstTouch: UTMParams; lastTouch: UTMParams } => {
    return {
        firstTouch: getFirstTouchUTM(),
        lastTouch: getLastTouchUTM(),
    };
};
