import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kestrel Ops — automation for small service businesses",
  description:
    "We connect your forms, sheets and inbox so every enquiry is logged and you get notified in seconds.",
  applicationName: "Kestrel Ops",
  authors: [{ name: "Kestrel Ops" }],
  keywords: [
    "n8n",
    "automation",
    "Google Sheets",
    "Gmail",
    "Slack",
    "lead capture",
    "small business",
  ],
};

export const viewport: Viewport = {
  themeColor: "#f3eee4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">{children}</body>
    </html>
  );
}
