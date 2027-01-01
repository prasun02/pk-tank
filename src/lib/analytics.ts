"use client";

export type ConversionEventName =
  | "service_page_visit"
  | "case_study_engagement"
  | "inquiry_submitted"
  | "cv_download"
  | "recruiter_cta_click"
  | "referral_inquiry_submitted";

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string> }
    ) => void;
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string>
    ) => void;
  }
}

/**
 * Privacy-conscious conversion event dispatcher.
 * Only forwards events if Plausible or Google Analytics has been explicitly
 * configured via environment variables and loaded on the page.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  props?: Record<string, string>
): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.plausible === "function") {
      window.plausible(eventName, props ? { props } : undefined);
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, props);
    }
  } catch {
    // Analytics must never interrupt user interactions
  }
}
