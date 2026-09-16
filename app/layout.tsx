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
  title: "বাংলাদেশে জুম চাষ গবেষণা | Jhum Cultivation & Environmental Impact Research",
  description:
    "পার্বত্য চট্টগ্রামে জুম চাষের পরিবেশগত প্রভাব, বন উজাড়, ভূমি ক্ষয়, জীববৈচিত্র্যের ক্ষতি এবং টেকসই বিকল্প কৃষি নিয়ে একটি সম্পূর্ণ গবেষণাভিত্তিক থিসিস ওয়েবসাইট। Research on shifting cultivation in Bangladesh's Chittagong Hill Tracts.",
  keywords: [
    "জুম চাষ", "Jhum cultivation", "shifting cultivation", "পার্বত্য চট্টগ্রাম",
    "Chittagong Hill Tracts", "বন উজাড়", "deforestation", "ভূমি ক্ষয়", "soil erosion",
    "জীববৈচিত্র্য", "biodiversity", "টেকসই কৃষি", "sustainable agriculture",
    "রাঙ্গামাটি", "খাগড়াছড়ি", "বান্দরবান", "Bangladesh environment", "thesis",
  ],
  authors: [{ name: "Waseque Arafat", url: "https://github.com/Waseque1000" }],
  creator: "Waseque Arafat",
  publisher: "Department of Sociology, Dhaka College",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: "en_US",
    title: "বাংলাদেশে জুম চাষ গবেষণা | Jhum Cultivation Research",
    description:
      "পার্বত্য চট্টগ্রামে জুম চাষের পরিবেশগত প্রভাব ও টেকসই বিকল্প নিয়ে গবেষণা। Environmental impact of shifting cultivation in Bangladesh.",
    siteName: "Jhum Cultivation Research",
  },
  twitter: {
    card: "summary_large_image",
    title: "জুম চাষ ও পরিবেশ বিপর্যয় | Jhum & Environment",
    description:
      "বাংলাদেশের পার্বত্য অঞ্চলে জুম চাষের পরিবেশগত প্রভাব নিয়ে একটি সম্পূর্ণ গবেষণা।",
  },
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
