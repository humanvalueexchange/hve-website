"use client";

import Script from "next/script";

export function UmamiAnalytics() {
  const scriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

  if (!scriptUrl || !websiteId) {
    return null;
  }

  return (
    <Script
      data-website-id={websiteId}
      src={scriptUrl}
      strategy="afterInteractive"
    />
  );
}
