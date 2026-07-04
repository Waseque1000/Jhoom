import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["latin", "bengali"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "বাংলাদেশে জুম চাষ গবেষণা",
  description:
    "পরিবেশ, অর্থনীতি, সমাজ, সংস্কৃতি ও টেকসই উন্নয়নের উপর পূর্ণাঙ্গ গবেষণাভিত্ত্বিক ওয়েবসাইট",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
    other: [
      { rel: "icon", url: "/icon-light-32x32.png", sizes: "32x32" },
      { rel: "icon", url: "/icon-dark-32x32.png", sizes: "32x32" },
    ],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <head />
      <body className={`${notoSansBengali.className} antialiased bg-slate-100`}>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
