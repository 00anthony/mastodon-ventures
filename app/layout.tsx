import type { Metadata } from "next";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource/libre-baskerville/700.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mastodon Ventures | Restaurant M&A Advisory",
  description:
    "Mastodon Ventures is a strategic advisory firm specializing in restaurant acquisitions and recapitalizations between $20M and $400M in enterprise value.",
  keywords: [
    "restaurant M&A",
    "restaurant acquisitions",
    "restaurant advisory",
    "sell-side advisory",
    "hospitality investment banking",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
