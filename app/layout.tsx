import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { UmamiAnalytics } from "@/components/umami-analytics";
import { UmamiEventTracker } from "@/components/umami-event-tracker";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://humanvalueexchange.com"),
  title: {
    default: "Human Value Exchange",
    template: "%s | Human Value Exchange"
  },
  description: "A practical scorecard for building freedom, capacity, and human flourishing across the Five Types of Wealth.",
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteFooter />
        <UmamiAnalytics />
        <UmamiEventTracker />
      </body>
    </html>
  );
}
