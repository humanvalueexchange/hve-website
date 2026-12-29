"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    umami?: {
      track: (eventName: string) => void;
    };
  }
}

export function UmamiEventTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a");
      if (!link) {
        return;
      }

      const href = link.href.toLowerCase();
      let eventName: "assessment_click" | "workshop_inquiry_click" | "support_contact_click" | null = null;

      if (href.includes("mailto:support@hveglobal.ca")) {
        eventName = "support_contact_click";
      } else if (href.includes("mailto:") && (
        href.includes("workshop")
        || href.includes("roadmap")
        || href.includes("accelerator")
        || href.includes("transformation")
        || href.includes("operating%20system")
      )) {
        eventName = "workshop_inquiry_click";
      } else if (href.includes("/work-with-us") || href.includes("assessment")) {
        eventName = "assessment_click";
      }

      if (eventName) {
        window.umami?.track(eventName);
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
