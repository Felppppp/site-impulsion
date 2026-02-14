export const TRACKING_EVENTS = {
    PAGE_VIEW: "page_view",
    SCROLL_DEPTH: "scroll_depth",
    CTA_CLICK: "cta_click",
    FORM_START: "form_start",
    FORM_SUBMIT: "form_submit",
    FORM_ERROR: "form_error",
    VIDEO_PLAY: "video_play",
    VIDEO_PROGRESS: "video_progress",
    EXIT_INTENT: "exit_intent",
    SECTION_VIEW: "section_view",
} as const;

export type TrackingEvent = (typeof TRACKING_EVENTS)[keyof typeof TRACKING_EVENTS];
