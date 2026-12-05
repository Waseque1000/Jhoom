import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "জুম চাষ ও পার্বত্য চট্টগ্রাম গবেষণা | Jhum & CHT Political Ecology Atlas",
  description:
    "পার্বত্য চট্টগ্রামে জুম চাষ, ভূমি অধিকার, রাজনৈতিক বাস্তুবিদ্যা এবং টেকসই বিকল্প কৃষি নিয়ে একটি মাঠপর্যায়ের সমাজতাত্ত্বিক থিসিস ও গবেষণা জ্ঞানভাণ্ডার। Sociological monograph and 17-chapter sourced knowledge base on Bangladesh's Chittagong Hill Tracts.",
  keywords: [
    "জুম চাষ",
    "Jhum cultivation",
    "shifting cultivation",
    "পার্বত্য চট্টগ্রাম",
    "Chittagong Hill Tracts",
    "political ecology",
    "ভূমি ক্ষয়",
    "soil erosion",
    "কাপ্তাই বাঁধ",
    "Kaptai Dam",
    "রাঙ্গামাটি",
    "খাগড়াছড়ি",
    "বান্দরবান",
    "Bangladesh sociology thesis",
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
    title: "জুম চাষ ও পার্বত্য চট্টগ্রাম গবেষণা | Jhum & CHT Monograph",
    description:
      "পার্বত্য চট্টগ্রামে স্থানান্তরিত কৃষি, কাপ্তাই বাঁধ ও রাজনৈতিক বাস্তুবিদ্যা নিয়ে মাঠপর্যায়ের সমাজতাত্ত্বিক গবেষণা ও ১৭ অধ্যায়ের জ্ঞানভাণ্ডার।",
    siteName: "Jhoom — CHT Field Monograph & Atlas",
  },
  twitter: {
    card: "summary_large_image",
    title: "জুম চাষ ও পার্বত্য চট্টগ্রাম গবেষণা | Jhoom CHT Monograph",
    description:
      "বাংলাদেশের পার্বত্য অঞ্চলে জুম চাষ, ভূমি অধিকার ও পরিবেশগত পরিবর্তন নিয়ে সমাজতাত্ত্বিক গবেষণা।",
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
  themeColor: "#0f291e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-emerald-800 selection:text-white">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
