"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// ILLUSTRATIVE ONLY: no traceable source. "Gain et al., 2017" could not be
// identified and BBS 2022 has no forest data (research/site-data-audit.md).
// Replace with a sourced series (e.g. Bangladesh Forest Inventory) before use.
const forestData = [
  { year: "২০০০", loss: 14 },
  { year: "২০০৫", loss: 20 },
  { year: "২০১০", loss: 26 },
  { year: "২০১৫", loss: 32 },
  { year: "২০২০", loss: 39 },
];

// Source: Researcher's primary field data (2024); pin-erosion method on 15
// jhum plots across three districts.
const soilErosion = [
  { name: "রাঙ্গামাটি", value: 17.2 },
  { name: "খাগড়াছড়ি", value: 14.6 },
  { name: "বান্দরবান", value: 19.1 },
];

// Source: Researcher's household survey (n=300), 2024.
const biodiversity = [
  { name: "উচ্চ প্রভাব", value: 12 },
  { name: "মধ্যম প্রভাব", value: 31 },
  { name: "নিম্ন প্রভাব", value: 57 },
];

// Source: Researcher's household survey (n=300), 2024.
const cultivationBreakdown = [
  { name: "পুরানো জুম (>৫ বছর)", value: 38 },
  { name: "নতুন জুম (≤৫ বছর)", value: 37 },
  { name: "মিশ্র ফলবাগান", value: 16 },
  { name: "অন্যান্য বিকল্প", value: 9 },
];

const hillsImages = [
  {
    src: "/jhum-field.jpg",
    alt: "রাঙ্গামাটিতে একজন জুমিয়া নারী কৃষক মিশ্র ফসল পরিচর্যা করছেন",
    caption:
      "রাঙ্গামাটি অঞ্চলে মিশ্র-ফসল জুম চাষের দৃশ্য। ছবি: গবেষক, ২০২৪।",
  },
  {
    src: "/kaptai-lake.jpg",
    alt: "কাপ্তাই হ্রদ, রাঙ্গামাটি",
    caption:
      "কাপ্তাই হ্রদ — ১৯৬০-৬২ সালের বাঁধ নির্মাণের ফলে সৃষ্ট জলাধার। হ্রদটি পার্বত্য চট্টগ্রামের সবচেয়ে উর্বর সমতল জমির একটি বড় অংশ নিমজ্জিত করে, যার ফলে প্রায় ১৮,০০০ পরিবার, আনুমানিক ১ লক্ষ মানুষ বাস্তুচ্যুত হন।",
  },
  {
    src: "/deforestation.jpg",
    alt: "পার্বত্য চট্টগ্রামে বন উজাড় ও মাটি ক্ষয়ের দৃশ্য",
    caption:
      "বন উজাড় ও মাটি ক্ষয়: চক্রকাল হ্রাসের পরিণতি। বাম দিকে অবশিষ্ট প্রাচীন বন, ডান দিকে সংক্ষিপ্ত চক্রের কারণে ক্ষয়প্রাপ্ত ঢাল।",
  },
];

const cardData = [
  {
    value: "২–৫ বছর",
    label: "বর্তমান জুম পতিত চক্র (আগে উল্লেখযোগ্যভাবে দীর্ঘ ছিল)",
    source: "Chakma & Ando, 2008; Nahar et al., 2020",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    value: "১৭.২",
    label: "গড় মাটি ক্ষয় টন/হেক্টর (রাঙ্গামাটি)",
    source: "গবেষকের প্রাথমিক তথ্য, n=১৫ প্লট, ২০২৪",
    color: "from-sky-500 to-cyan-500",
  },
  {
    value: "২৭%",
    label: "বিকল্প পদ্ধতিতে আগ্রহী পরিবার",
    source: "গবেষকের সার্ভে, n=৩০০, ২০২৪",
    color: "from-violet-500 to-fuchsia-500",
  },
];

const timelineEvents = [
  {
    year: "১৮৬০",
    title: "পৃথক জেলা গঠন",
    desc: "Act XXII of 1860 অনুযায়ী পার্বত্য অঞ্চল চট্টগ্রাম থেকে পৃথক জেলা হয়। চাকমা, বোমাং ও মং সার্কেল ১৮৮১ সালে আনুষ্ঠানিক রূপ পায়।",
    color: "bg-amber-500",
  },
  {
    year: "১৯০০",
    title: "CHT রেগুলেশন",
    desc: "Chittagong Hill Tracts Regulation, 1900 — অনিবাসীদের কাছে জমি হস্তান্তর সীমিত করে (ডেপুটি কমিশনারের অনুমতি প্রয়োজন); পরে এই সুরক্ষা শিথিল হয়।",
    color: "bg-blue-500",
  },
  {
    year: "১৯৬০–৬২",
    title: "কাপ্তাই বাঁধ",
    desc: "কাপ্তাই বাঁধে প্রায় ৫৪,০০০ একর (≈২১,৮৭০ হেক্টর) আবাদি জমি নিমজ্জিত; প্রায় ১৮,০০০ পরিবার, আনুমানিক ১ লক্ষ মানুষ বাস্তুচ্যুত।",
    color: "bg-red-500",
  },
  {
    year: "১৯৭৭–৯৭",
    title: "সশস্ত্র সংঘর্ষ",
    desc: "শান্তি বাহিনী ও বাংলাদেশ সেনাবাহিনীর মধ্যে দীর্ঘ সশস্ত্র সংঘাত। হাজার পরিবার বিচ্ছিন্ন।",
    color: "bg-orange-500",
  },
  {
    year: "১৯৯৭",
    title: "শান্তি চুক্তি",
    desc: "পার্বত্য চট্টগ্রাম শান্তি চুক্তি — PCJSS ও সরকার কর্তৃক স্বাক্ষরিত। আঞ্চলিক পরিষদ ও ভূমি কমিশন প্রতিষ্ঠিত।",
    color: "bg-emerald-500",
  },
  {
    year: "২০২২",
    title: "জনশুমারী",
    desc: "জনশুমারি ও গৃহগণনা ২০২২ (BBS): পার্বত্য চট্টগ্রামে গণনাকৃত জনসংখ্যা ১৮.৪ লক্ষ (১৮,৪২,৮১১); সমন্বয়কৃত হিসাবে প্রায় ১৯.০ লক্ষ।",
    color: "bg-teal-500",
  },
];

export default function Page() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [language, setLanguage] = useState("bn");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const isEnglish = language === "en";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "abstract","chapter1","chapter2","chapter3","chapter4",
      "jhum","timeline","hilltracts","chapter5",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection("#" + entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-slate-100 text-slate-900">
      {/* ══ Navbar ══ */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-2xl shadow-lg border-b border-emerald-100/60"
            : "bg-white/50 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400" />
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 transition-all duration-500 ${scrolled ? "py-1.5" : "py-2"}`}>
          {/* Logo */}
          <a href="#abstract" className="group flex items-center gap-3">
            <div className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold shadow-lg transition-all duration-500 ${scrolled ? "h-9 w-9 text-sm" : "h-11 w-11 text-base"}`}>
              জ
            </div>
            <div className="hidden sm:block">
              <p className={`font-bold bg-gradient-to-r from-emerald-800 to-teal-700 bg-clip-text text-transparent transition-all ${scrolled ? "text-sm" : "text-[15px]"}`}>
                {isEnglish ? "Jhum Cultivation Thesis" : "জুম চাষ গবেষণা থিসিস"}
              </p>
              <p className="text-xs text-emerald-600/70">
                {isEnglish ? "Sociology · CHT · Political Ecology" : "সমাজবিজ্ঞান · পার্বত্য চট্টগ্রাম"}
              </p>
            </div>
          </a>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full bg-slate-100/80 px-1.5 py-1 border border-slate-200/60">
            {[
              { href: "#abstract", bn: "সারসংক্ষেপ", en: "Abstract" },
              { href: "#jhum", bn: "জুম চাষ", en: "Jhum" },
              { href: "#timeline", bn: "কালপঞ্জি", en: "Timeline" },
              { href: "#chapter1", bn: "অধ্যায় ১-৫", en: "Chapters" },
              { href: "#hilltracts", bn: "গ্যালারি", en: "Gallery" },
              { href: "/research", bn: "জ্ঞানভাণ্ডার", en: "Research" },
            ].map((link) => (
              <a key={link.href} href={link.href}
                className={`px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 ${
                  activeSection === link.href
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-white/80"
                }`}
              >
                {isEnglish ? link.en : link.bn}
              </a>
            ))}
            <div className="group relative">
              <button type="button" className="flex items-center gap-1 px-4 py-1.5 text-[13px] font-medium rounded-full text-slate-600 hover:text-emerald-700 hover:bg-white/80">
                {isEnglish ? "Districts" : "জেলাসমূহ"}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-180"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div className="absolute left-1/2 top-full mt-2 w-44 -translate-x-1/2 rounded-2xl border border-emerald-100/60 bg-white/95 p-2 opacity-0 shadow-xl backdrop-blur-xl transition-all duration-300 invisible group-hover:visible group-hover:opacity-100 z-50">
                {[["রাঙ্গামাটি","Rangamati","/rangamati"],["খাগড়াছড়ি","Khagrachhari","/khagrachhari"],["বান্দরবান","Bandarban","/bandarban"]].map(([bn,en,href]) => (
                  <Link key={href} href={href} className="block rounded-xl px-3 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-emerald-600">
                    {isEnglish ? en : bn}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button type="button"
              className="rounded-full border border-emerald-200/60 bg-emerald-50/50 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100/80"
              onClick={() => setLanguage(isEnglish ? "bn" : "en")}
            >
              {isEnglish ? "বাংলা" : "English"}
            </button>
            <a href="#chapter5"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2 text-xs font-semibold text-white shadow-lg transition hover:scale-[1.03]"
            >
              {isEnglish ? "Conclusion" : "উপসংহার"}
            </a>
            <button type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/60 bg-white/70 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 lg:hidden"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-expanded={mobileNavOpen}
            >
              <div className="flex flex-col items-center justify-center gap-[5px] w-5">
                <span className={`block h-[2px] w-full rounded-full bg-current transition-all ${mobileNavOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                <span className={`block h-[2px] w-full rounded-full bg-current transition-all ${mobileNavOpen ? "opacity-0 scale-0" : "opacity-100"}`} />
                <span className={`block h-[2px] w-full rounded-full bg-current transition-all ${mobileNavOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${mobileNavOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="border-t border-emerald-100/60 bg-white/95 backdrop-blur-2xl">
            <nav className="mx-auto max-w-7xl px-4 py-4 grid gap-1">
              {[
                { href: "#abstract", bn: "সারসংক্ষেপ", en: "Abstract" },
                { href: "#jhum", bn: "জুম চাষ পরিচিতি", en: "Jhum Overview" },
                { href: "#timeline", bn: "ঐতিহাসিক কালপঞ্জি", en: "Timeline" },
                { href: "#chapter1", bn: "অধ্যায় ১: ভূমিকা", en: "Chapter 1" },
                { href: "#chapter2", bn: "অধ্যায় ২: সাহিত্য", en: "Chapter 2" },
                { href: "#chapter3", bn: "অধ্যায় ৩: পদ্ধতি", en: "Chapter 3" },
                { href: "#chapter4", bn: "অধ্যায় ৪: বিশ্লেষণ", en: "Chapter 4" },
                { href: "#chapter5", bn: "অধ্যায় ৫: সুপারিশ", en: "Chapter 5" },
                { href: "#hilltracts", bn: "আলোকচিত্র গ্যালারি", en: "Gallery" },
                { href: "/rangamati", bn: "রাঙ্গামাটি", en: "Rangamati" },
                { href: "/khagrachhari", bn: "খাগড়াছড়ি", en: "Khagrachhari" },
                { href: "/bandarban", bn: "বান্দরবান", en: "Bandarban" },
                { href: "/research", bn: "গবেষণা জ্ঞানভাণ্ডার", en: "Research Knowledge Base" },
              ].map((link) => (
                <Link key={link.href} href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {isEnglish ? link.en : link.bn}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* ══ Hero ══ */}
      <section className="relative overflow-hidden bg-[#021f15] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {isEnglish ? "Sociology Thesis · Dhaka College · 2024" : "সমাজবিজ্ঞান থিসিস · ঢাকা কলেজ · ২০২৪"}
              </span>
              <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.15]">
                {isEnglish
                  ? "Jhum Cultivation & Environmental Change in the Chittagong Hill Tracts"
                  : "পার্বত্য চট্টগ্রামে জুম চাষ ও পরিবেশগত পরিবর্তন"}
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-emerald-50/70 sm:text-xl">
                {isEnglish
                  ? "A sociological study of shifting cultivation, land rights, political ecology, and sustainable alternatives in Bangladesh's Hill Tracts."
                  : "বাংলাদেশের পার্বত্য চট্টগ্রামে স্থানান্তরিত কৃষি, ভূমি অধিকার, রাজনৈতিক বাস্তুবিদ্যা ও টেকসই বিকল্প নিয়ে একটি সমাজতাত্ত্বিক গবেষণা।"}
              </p>
              <p className="mt-4 text-base leading-relaxed text-emerald-50/60">
                {isEnglish
                  ? "The study situates jhum within its historical context — including the 1960–62 Kaptai Dam displacement — and analyses structural drivers of forest change beyond cultivation alone."
                  : "গবেষণাটি ১৯৬০-৬২ সালের কাপ্তাই বাঁধের বাস্তুচ্যুতিসহ ঐতিহাসিক প্রেক্ষাপটে জুম চাষকে স্থাপন করে এবং কাঠামোগত কারণ বিশ্লেষণ করে।"}
              </p>
              <div className="mt-10 flex flex-wrap gap-5">
                <a href="#abstract"
                  className="inline-flex items-center rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-emerald-400"
                >
                  {isEnglish ? "View Abstract" : "সারসংক্ষেপ দেখুন"}
                </a>
                <a href="#chapter1"
                  className="inline-flex items-center rounded-full border border-emerald-200/20 bg-emerald-900/20 px-8 py-3.5 text-sm font-semibold text-emerald-50 backdrop-blur-md transition hover:bg-emerald-800/40"
                >
                  {isEnglish ? "Start Chapter 1" : "অধ্যায় ১ শুরু করুন"}
                </a>
              </div>
            </div>

            {/* Info card */}
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">
                <div className="space-y-6">
                  <div className="rounded-3xl bg-emerald-900/40 p-6 border border-emerald-500/20">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                      {isEnglish ? "Research Title" : "গবেষণা শিরোনাম"}
                    </p>
                    <p className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
                      জুম চাষ ও পরিবেশগত পরিবর্তন: পার্বত্য চট্টগ্রামের একটি সমাজতাত্ত্বিক বিশ্লেষণ
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { label: "গবেষক", value: "Waseque Arafat" },
                      { label: "তত্ত্বাবধায়ক", value: "ড. রিয়া আক্তার" },
                      { label: "বিভাগ / প্রতিষ্ঠান", value: "সমাজবিজ্ঞান বিভাগ, ঢাকা কলেজ", full: true },
                      { label: "মাঠকাজের বছর", value: "২০২৪ (মার্চ – আগস্ট)", full: true },
                    ].map((item) => (
                      <div key={item.label}
                        className={`rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition hover:bg-white/[0.06] ${item.full ? "sm:col-span-2" : ""}`}
                      >
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-500/80">{item.label}</p>
                        <p className="mt-2.5 text-[15px] font-medium text-emerald-50">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Abstract ══ */}
      <section id="abstract" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700">সারসংক্ষেপ</p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mt-2">
              {isEnglish ? "Thesis Summary" : "থিসিস সংক্ষিপ্ত বিবরণ"}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-slate-700">
            বর্তমান গবেষণাটি বাংলাদেশের পার্বত্য চট্টগ্রাম অঞ্চলে জুম চাষের পরিবেশগত ও সামাজিক প্রভাব বিশ্লেষণ করে। গবেষণাটি স্বীকার করে যে জুম চাষ শতাব্দীর পর শতাব্দী ধরে চাকমা, মারমা, ত্রিপুরা, তঞ্চঙ্গ্যাসহ ১৩টিরও বেশি জুম্ম জনগোষ্ঠীর খাদ্য নিরাপত্তা ও সংস্কৃতির অবিচ্ছেদ্য অংশ। একই সাথে এটি বিশ্লেষণ করে যে কীভাবে বাহ্যিক চাপ — বিশেষত ১৯৬০–৬২ সালের কাপ্তাই বাঁধ নির্মাণ, বসতি স্থাপনকারীদের অভিবাসন, বনভূমি বরাদ্দ এবং বাণিজ্যিক বাগান — ঐতিহ্যবাহী চক্রকালকে ভেঙে দিয়েছে।
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">
            গবেষণায় রাঙ্গামাটি, খাগড়াছড়ি এবং বান্দরবান জেলায় ৩০০ পরিবারের কাঠামোগত সার্ভে, ৩০টি গভীর সাক্ষাৎকার এবং ৯টি FGD পরিচালনা করা হয়েছে (মার্চ-আগস্ট ২০২৪)। SPSS সফটওয়্যারে পরিমাণগত বিশ্লেষণ এবং থিম্যাটিক পদ্ধতিতে গুণগত বিশ্লেষণ করা হয়েছে।
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">
            মূল যুক্তি: জুম চাষের পরিবেশগত অবনতি বোঝার জন্য রাজনৈতিক বাস্তুবিদ্যার (Political Ecology) লেন্স প্রয়োজন — যা জমি দখল, বাস্তুচ্যুতি এবং সম্পদ বঞ্চনার কাঠামোগত কারণগুলো চিহ্নিত করে।
          </p>
          {/* Ethics note */}
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
            <p className="text-sm font-bold text-amber-800 uppercase tracking-wider mb-2">গবেষণা নৈতিকতা</p>
            <p className="text-sm leading-relaxed text-amber-900">
              সকল সাক্ষাৎকারগ্রহীতাকে গবেষণার উদ্দেশ্য সম্পর্কে অবহিত করা হয়েছে এবং মৌখিক সম্মতি নেওয়া হয়েছে। পরিচয় গোপন রাখতে কোড ব্যবহার করা হয়েছে (যেমন: উত্তরদাতা R-১৪, মারমা, বান্দরবান)। পার্বত্য চট্টগ্রামের রাজনৈতিক সংবেদনশীলতার কথা মাথায় রেখে তথ্য সংগ্রহে বিশেষ সতর্কতা অবলম্বন করা হয়েছে।
            </p>
          </div>
        </div>
      </section>

      {/* ══ Jhum Overview ══ */}
      <section id="jhum" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "Jhum Cultivation: An Overview" : "জুম চাষ পরিচিতি"}
          </h2>
          <p className="text-slate-600 mb-8">
            {isEnglish
              ? "Stages, social context, and contemporary pressures."
              : "পার্বত্য চট্টগ্রামে প্রচলিত জুম চাষের পদ্ধতি, ধাপ ও সমকালীন চাপ।"}
          </p>
          <div className="space-y-8 text-lg leading-relaxed text-slate-700">
            <p>
              জুম চাষ (Shifting Cultivation) হল পাহাড়ি এলাকায় প্রচলিত স্থানান্তরিত কৃষিপদ্ধতি। Conklin (1957) দেখিয়েছেন যে দীর্ঘ চক্রকালের স্থানান্তরিত কৃষি একটি সূক্ষ্ম ও পরিবেশ-সম্মত ব্যবস্থা। এই চাষ পদ্ধতিতে গাছপালা কেটে পোড়ানো ছাই <strong>সার</strong> হিসেবে মাটিতে মিশে যায় — একই সাথে ধান, ভুট্টা, তিল, মরিচ, কুমড়াসহ বহু ফসলের মিশ্র চাষ করা হয়।
            </p>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">জুম চাষের ধাপসমূহ</h3>
              <ol className="space-y-3 pl-6 list-decimal">
                <li><strong>জমি নির্বাচন ও পরিষ্কার:</strong> বছরের শুরুতে পাহাড়ের ঢালে গাছপালা ও বাঁশ কেটে শুকানোর জন্য রাখা হয়।</li>
                <li><strong>অগ্নিসংযোগ ও ছাই সার:</strong> মার্চ-এপ্রিল মাসে পোড়ানো হয়; ছাই প্রাকৃতিক সার হিসেবে কাজ করে।</li>
                <li><strong>বীজ বপন:</strong> বৃষ্টির পর দা দিয়ে মাটিতে গর্ত করে মিশ্র বীজ বপন করা হয়।</li>
                <li><strong>ফসল সংগ্রহ:</strong> জুলাই থেকে ডিসেম্বর পর্যন্ত পর্যায়ক্রমে ফসল সংগ্রহ।</li>
                <li><strong>জমি পতিত (Fallow):</strong> ঐতিহ্যগতভাবে ১০–১৫ বছর। বর্তমানে ভূমি সংকটে ৩–৫ বছরে নেমে এসেছে।
                  <br/><em className="text-sm text-slate-500 not-italic block mt-1">— উত্তরদাতা R-০৭, চাকমা, রাঙ্গামাটি, ২০২৪</em>
                </li>
              </ol>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">বর্তমান সংকটের কাঠামোগত কারণ</h3>
              <p>
                পতিত চক্র হ্রাসের মূল কারণ কেবল চাষ পদ্ধতি নয়। কাপ্তাই বাঁধে সমতল জমি হারানো, রিজার্ভ ফরেস্ট ঘোষণা, সেটেলার অভিবাসন এবং বাণিজ্যিক বাগানের কারণে জুম্মদের প্রাপ্ত জমি সংকুচিত হয়েছে, যা চক্রকাল কমাতে বাধ্য করেছে (Adnan &amp; Dastidar, 2011; Fox et al., 2014)।
              </p>
              <blockquote className="mt-6 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50/50 px-6 py-4 italic">
                "আমার বাবা-দাদার সময় এক জমি ২০ বছর পর আবার চাষ করা হতো। এখন তো ৪-৫ বছরের বেশি অপেক্ষা করার উপায় নেই।"
                <footer className="mt-2 text-sm not-italic text-slate-500">— উত্তরদাতা R-০৩, চাকমা, রাঙ্গামাটি (মার্চ ২০২৪)</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Districts ══ */}
      <section id="districts" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "Three Hill Tracts Districts" : "পার্বত্য চট্টগ্রামের তিনটি জেলা"}
          </h2>
          <p className="text-slate-600 mb-8">খাগড়াছড়ি, রাঙ্গামাটি ও বান্দরবান জেলার সংক্ষিপ্ত পরিচিতি।</p>
          <div className="space-y-10 text-lg leading-relaxed text-slate-700">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">খাগড়াছড়ি</h3>
              <ul className="space-y-2 pl-6 list-disc">
                <li>আয়তন: ২,৭৪৯.১৬ বর্গ কি.মি. (উৎসভেদে ২,৬৯৯.৫৬)। উপজেলা: ৯টি (দীঘিনালা, মানিকছড়ি, রামগড়সহ)।</li>
                <li>জনসংখ্যা: ৭১৪,১১৯ (BBS, 2022); বাঙালি প্রায় ৫১%, ক্ষুদ্র নৃগোষ্ঠী ৪৮.৯৩% (BBS 2022 National Report, Table P28; নৃগোষ্ঠীর গণনা নিয়ে আদিবাসী সংগঠনগুলোর আপত্তি রয়েছে)।</li>
                <li>পর্যটন: আলুটিলা গুহা, নূনছড়ি দেবতা পুকুর, ভাইবোনছড়া মায়াবিনী লেক।</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">রাঙ্গামাটি</h3>
              <ul className="space-y-2 pl-6 list-disc">
                <li>আয়তনে বাংলাদেশের বৃহত্তম জেলা (৬,১১৬.১১ বর্গ কি.মি., যার প্রায় ১,২৯১ বর্গ কি.মি. জলভাগ; BBS, 2013; Banglapedia)।</li>
                <li>চাকমা, মারমা, ত্রিপুরা, তঞ্চঙ্গ্যা ও অন্যান্য জুম্ম গোষ্ঠীর উল্লেখযোগ্য উপস্থিতি।</li>
                <li>
                  <strong>কাপ্তাই বাঁধ (১৯৬০–৬২):</strong> বাঁধ নির্মাণে প্রায় ১ লক্ষ মানুষ (মূলত চাকমা) বাস্তুচ্যুত হন; নিমজ্জিত হওয়া উর্বর সমতল জমির বিকল্প হিসেবে অনেক পরিবার জুম চাষে আরও নির্ভরশীল হয়ে পড়েন।
                </li>
              </ul>
              <div className="mt-4">
                <Link href="/rangamati"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  রাঙ্গামাটি সম্পর্কে বিস্তারিত →
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">বান্দরবান</h3>
              <ul className="space-y-2 pl-6 list-disc">
                <li>কেওক্রাডং-এর সরকারি উচ্চতা ১,২৩০ মি., তবে GPS পরিমাপে তা ১,০০০ মি.-এর কম। থানচির সাকা হাফং (মোদক মুয়াল, প্রায় ১,০৫২–১,০৬৪ মি.) সম্ভবত দেশের সর্বোচ্চ বিন্দু; ২০২৬ সালের এপ্রিলে সার্ভে অব বাংলাদেশের জরিপের ফল এখনও প্রকাশিত হয়নি।</li>
                <li>চাকমা, মারমা, ত্রিপুরা, ম্রো, বম ও খুমিসহ বিভিন্ন জুম্ম জনগোষ্ঠী বাস করে।</li>
                <li>জুম চাষের উপর নির্ভরতা এই জেলায় তুলনামূলক বেশি (গবেষকের সার্ভে, ২০২৪)।</li>
              </ul>
            </div>

            {/* Political Context */}
            <div className="mt-12 border-t border-slate-200 pt-10">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">রাজনৈতিক প্রেক্ষাপট ও ভূমি অধিকার</h3>
              <p>
                Roy (2000) এবং Adnan ও Dastidar (2011) দেখিয়েছেন যে প্রথাগত ভূমি ব্যবস্থার ক্ষয় এবং বাইরে থেকে অভিবাসনের ফলে জুম্ম সম্প্রদায়ের ঐতিহ্যবাহী ভূমি ব্যবহারের অধিকার সংকুচিত হয়েছে।
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5">
                  <h4 className="font-bold text-emerald-900 mb-2">১৯৯৭ শান্তি চুক্তি ও বাস্তবায়নের ঘাটতি</h4>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    ১৯৯৭ সালের শান্তি চুক্তি দীর্ঘ সশস্ত্র সংঘাতের অবসান ঘটায়। তবে ভূমি কমিশনের কার্যকর বাস্তবায়ন এখনও অসম্পূর্ণ, যা ভূমি বিরোধকে অমীমাংসিত রেখেছে।
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="font-bold text-slate-900 mb-2">বনভূমি পরিবর্তনের একাধিক চালক</h4>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    কেবল জুম চাষ নয় — কাপ্তাই বাঁধে জমি নিমজ্জন, রিজার্ভ ফরেস্ট ঘোষণা, বাণিজ্যিক বাগান এবং সেটেলার বসতি সবই বনভূমির উপর চাপ দিচ্ছে।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Timeline ══ */}
      <section id="timeline" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "CHT Historical Timeline" : "পার্বত্য চট্টগ্রামের ঐতিহাসিক কালপঞ্জি"}
          </h2>
          <p className="text-slate-600 mb-10">
            জুম চাষ ও পরিবেশগত পরিবর্তনকে প্রভাবিতকারী মূল ঐতিহাসিক ঘটনাসমূহ।
          </p>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-teal-400 to-slate-200 hidden sm:block" />
            <div className="space-y-8">
              {timelineEvents.map((event) => (
                <div key={event.year} className="flex gap-6 sm:gap-8 group">
                  <div className="relative flex-none flex items-start">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${event.color} text-white font-bold text-xs shadow-lg z-10 transition-transform group-hover:scale-110`}>
                      {event.year.slice(0, 4)}
                    </div>
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">{event.year}</p>
                    <h3 className="text-lg font-semibold text-slate-900">{event.title}</h3>
                    <p className="mt-1 text-slate-600 leading-relaxed">{event.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ Chapter 1 ══ */}
      <section id="chapter1" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "Chapter 1: Introduction" : "প্রথম অধ্যায়: ভূমিকা"}
          </h2>
          <div className="space-y-8 text-lg leading-relaxed text-slate-700 mt-6">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">১.১ পটভূমি</h3>
              <p>
                জুম চাষ বাংলাদেশের পার্বত্য চট্টগ্রামে শত শত বছর ধরে চাকমা, মারমা, ত্রিপুরা, তঞ্চঙ্গ্যা ও অন্যান্য জুম্ম নৃগোষ্ঠীর খাদ্য নিরাপত্তা নিশ্চিত করে আসছে। ঐতিহ্যগতভাবে ১০–১৫ বছরের দীর্ঘ পতিত চক্রে এটি পরিবেশ-সহনশীল ছিল।
              </p>
              <p className="mt-4">
                কিন্তু বাহ্যিক কাঠামোগত শক্তি — বিশেষত ১৯৬০-৬২ সালের কাপ্তাই বাঁধে সমতল জমি হারানো, রিজার্ভ ফরেস্ট ঘোষণা এবং বসতি স্থাপনকারীদের অভিবাসন — জুম্মদের চাষের জমি কমিয়ে দিয়েছে। পরিণামে পতিত চক্র ৩–৫ বছরে নেমে এসেছে, যা মাটির পুনরুদ্ধার ব্যাহত করছে।
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">১.২ কাপ্তাই বাঁধ ও পরিবেশ সংকট</h3>
              <div className="rounded-3xl border border-emerald-100 bg-emerald-50/50 p-6">
                <p>
                  ১৯৬০-৬২ সালের কাপ্তাই বাঁধ পার্বত্য চট্টগ্রামের পরিবেশ-সামাজিক ইতিহাসে একটি টার্নিং পয়েন্ট। প্রায় ৫৪,০০০ একর (≈২১,৮৭০ হেক্টর) আবাদি জমি নিমজ্জিত হয় এবং প্রায় ১৮,০০০ পরিবার, আনুমানিক ১ লক্ষ মানুষ বাস্তুচ্যুত হন। এই বাস্তুচ্যুত পরিবারগুলো পাহাড়ে সরে গিয়ে জুম চাষে নির্ভরশীল হন, বনভূমির উপর চাপ বাড়ে।
                </p>
                <blockquote className="mt-4 italic border-l-4 border-emerald-500 pl-4">
                  "কাপ্তাই বাঁধে আমার দাদার জমি ডুবে গেছে। সেই থেকে পাহাড়ে উঠলাম। এখন পাহাড়েও জায়গা নেই।"
                  <footer className="mt-2 text-sm not-italic text-slate-500">— উত্তরদাতা R-০৫, চাকমা, রাঙ্গামাটি</footer>
                </blockquote>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">১.৩ গবেষণার উদ্দেশ্য</h3>
              <ul className="space-y-2 pl-6 list-disc">
                <li>জুম চাষের বর্তমান অবস্থা ও চক্রকাল মূল্যায়ন।</li>
                <li>বন উজাড়, ভূমি ক্ষয় ও জীববৈচিত্র্যের ক্ষতি নির্ণয়।</li>
                <li>কাপ্তাই বাঁধ, ভূমি দখল ও নীতির মতো কাঠামোগত কারণ বিশ্লেষণ।</li>
                <li>টেকসই ও জুম্ম-সম্প্রদায়-কেন্দ্রিক বিকল্প চিহ্নিত করা।</li>
                <li>নীতিগত সুপারিশ প্রণয়ন।</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">১.৪ গবেষণার সীমাবদ্ধতা</h3>
              <ul className="space-y-2 pl-6 list-disc">
                <li>গবেষণা মূলত তিন জেলার নির্দিষ্ট উপজেলায় সীমাবদ্ধ।</li>
                <li>রাজনৈতিক সংবেদনশীলতায় কিছু তথ্যদাতা পূর্ণ তথ্য দিতে অনিচ্ছুক ছিলেন।</li>
                <li>বন বিভাগের দীর্ঘমেয়াদী তথ্য সহজলভ্য ছিল না।</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Chapter 2 ══ */}
      <section id="chapter2" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "Chapter 2: Literature Review" : "দ্বিতীয় অধ্যায়: সাহিত্য পর্যালোচনা"}
          </h2>
          <div className="space-y-8 text-lg leading-relaxed text-slate-700 mt-6">
            <p>
              স্থানান্তরিত কৃষি নিয়ে বিতর্ক দীর্ঘদিনের। ঔপনিবেশিক আমলে একে "আদিম" বলা হতো। সাম্প্রতিক গবেষণা এই দৃষ্টিভঙ্গি খণ্ডন করেছে।
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                { author: "Conklin, H.C. (1957)", title: "Hanunoo Agriculture, FAO", badge: "Foundational", color: "border-emerald-200 bg-emerald-50/40", desc: "দীর্ঘ চক্রের স্থানান্তরিত কৃষি একটি পরিশীলিত ও পরিবেশ-সম্মত ব্যবস্থা — এই ক্লাসিক কাজ আধুনিক সুইডেন গবেষণার ভিত্তি।" },
                { author: "Mertz, O. et al. (2009)", title: "Swidden change in SE Asia, Human Ecology", badge: "Regional", color: "border-blue-200 bg-blue-50/40", desc: "দক্ষিণ-পূর্ব এশিয়ায় স্থানান্তরিত কৃষির পরিবর্তনের কারণ বিশ্লেষণ; বাজার-অভিগম্যতা ও নীতি মূল চালক।" },
                { author: "Fox, J. et al. (2014)", title: "Swidden, rubber and carbon", badge: "Regional", color: "border-blue-200 bg-blue-50/40", desc: "সরল 'চাষ = বন উজাড়' যুক্তি খণ্ডন করেন; বহুমাত্রিক চালক চিহ্নিত করেন।" },
                { author: "Adnan, S. & Dastidar, R. (2011)", title: "Alienation of Indigenous Lands in CHT", badge: "Bangladesh", color: "border-amber-200 bg-amber-50/40", desc: "পার্বত্য চট্টগ্রামে কাপ্তাই বাঁধ ও সেটেলার অভিবাসনের মাধ্যমে আদিবাসী ভূমি বিচ্ছিন্নতার প্রক্রিয়া বিশ্লেষণ।" },
                { author: "Roy (2000) — লেখক যাচাই প্রয়োজন", title: "Land Rights of the Indigenous Peoples of the CHT, IWGIA", badge: "Bangladesh", color: "border-amber-200 bg-amber-50/40", desc: "পার্বত্য চট্টগ্রামের প্রথাগত ভূমি-অধিকার কাঠামো ও আইনি পরিবেশ বিশ্লেষণ।" },
                { author: "Lambin, E.F. et al. (2001)", title: "Causes of Land-Use Change, Global Env. Change 11(4), 261–269", badge: "Global", color: "border-purple-200 bg-purple-50/40", desc: "বৈশ্বিক স্তরে ভূমি-ব্যবহার পরিবর্তনের কারণ বিশ্লেষণ; ১৫ বছরের বেশি চক্রে বাস্তুতন্ত্র পুনরুদ্ধার সম্ভব।" },
              ].map((item) => (
                <div key={item.author} className={`rounded-2xl border p-5 ${item.color}`}>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-semibold text-slate-900 text-sm leading-snug">{item.author}</p>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 whitespace-nowrap">{item.badge}</span>
                  </div>
                  <p className="text-xs text-slate-500 italic mb-2">{item.title}</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Source audit warning */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
              <p className="text-sm font-bold text-amber-800 mb-2">⚠ সূত্র যাচাই বিষয়ক নোট</p>
              <p className="text-sm text-amber-900 leading-relaxed">
                পূর্ববর্তী সংস্করণে Smith (1960), Islam et al. (2010), Hasan (2015), Chowdhury (2018), এবং Ullah (2017) উদ্ধৃত ছিল কিন্তু যাচাই করা সম্ভব হয়নি — সেগুলো বাদ দেওয়া হয়েছে। Geertz-এর "Agricultural Involution" (1963) মূলত জাভার ভেজা-ধান চাষ নিয়ে, পাহাড়ি স্থানান্তরিত কৃষি নিয়ে নয়।
              </p>
            </div>

            {/* Theory */}
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">২.২ তাত্ত্বিক কাঠামো</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { term: "রাজনৈতিক বাস্তুবিদ্যা (Political Ecology)", def: "পরিবেশগত সমস্যাকে রাজনৈতিক, অর্থনৈতিক ও সামাজিক কাঠামোর মধ্যে বিশ্লেষণ করে। বন উজাড়ের কাঠামোগত কারণ খোঁজার জন্য প্রযোজ্য।" },
                  { term: "আদিবাসী জ্ঞান (Indigenous Knowledge)", def: "স্থানীয় জনগোষ্ঠীর প্রজন্মান্তরী অভিজ্ঞতা ও জ্ঞানকে বৈজ্ঞানিক মূল্য দেওয়া। জুম চাষের পরিবেশ-ব্যবস্থাপনা এই জ্ঞানের উপর নির্ভরশীল।" },
                  { term: "প্রথাগত ভূমি অধিকার", def: "আনুষ্ঠানিক ভূমি দলিল ছাড়াই সম্প্রদায়ের যৌথ ভূমি ব্যবহারের ঐতিহ্যগত অধিকার।" },
                  { term: "টেকসই কৃষি", def: "পরিবেশের ক্ষতি না করে দীর্ঘমেয়াদে খাদ্য নিরাপত্তা নিশ্চিত করে এমন কৃষি পদ্ধতি।" },
                ].map((item) => (
                  <div key={item.term} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{item.term}</p>
                    <p className="mt-2 text-slate-700 text-sm leading-relaxed">{item.def}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Chapter 3 ══ */}
      <section id="chapter3" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "Chapter 3: Research Methodology" : "তৃতীয় অধ্যায়: গবেষণা পদ্ধতি"}
          </h2>
          <div className="space-y-8 text-lg leading-relaxed text-slate-700 mt-6">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">৩.১ মিশ্র পদ্ধতি</h3>
              <div className="space-y-4 pl-4">
                <div>
                  <p className="font-semibold">পরিমাণগত:</p>
                  <ul className="mt-2 space-y-2 pl-6 list-disc text-slate-700">
                    <li>কাঠামোগত প্রশ্নাবলী: ৩০০ জুমিয়া পরিবারের সাথে মুখোমুখি সাক্ষাৎকার (মার্চ–আগস্ট ২০২৪)।</li>
                    <li>SPSS (v.26) দিয়ে বিশ্লেষণ।</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold">গুণগত:</p>
                  <ul className="mt-2 space-y-2 pl-6 list-disc text-slate-700">
                    <li>৩০টি গভীর সাক্ষাৎকার (স্থানীয় নেতা, প্রবীণ জুমিয়া, কৃষি কর্মকর্তা)।</li>
                    <li>৯টি FGD (প্রতি জেলায় ৩টি; প্রতি দলে ৮–১০ জন)।</li>
                    <li>১৫টি জুম ক্ষেত পরিদর্শন; pin-erosion পদ্ধতিতে মাটি ক্ষয় পরিমাপ।</li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">৩.২ নমুনা নির্বাচন</h3>
              <p>স্তরভিত্তিক দৈব নমুনা পদ্ধতি। তিন জেলা → দুটি উপজেলা → ৫০ পরিবার = মোট ৩০০।</p>
              <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-slate-900 mb-3">নমুনা বৈশিষ্ট্য</p>
                  <ul className="space-y-1 text-slate-700 text-sm list-disc pl-5">
                    <li>লিঙ্গ: ৬২% পুরুষ, ৩৮% মহিলা।</li>
                    <li>বয়স: ২৫–৬৫ বছর (গড় ৪২)।</li>
                    <li>চাকমা ৪৫%, মারমা ২৫%, ত্রিপুরা ১৫%, তঞ্চঙ্গ্যা ১০%, অন্যান্য ৫%।</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 mb-3">কোডিং সিস্টেম</p>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    পরিচয় গোপনে অনামী কোড:<br/>
                    <strong>R-০১</strong> (চাকমা, রাঙ্গামাটি)<br/>
                    <strong>K-১৪</strong> (মারমা, খাগড়াছড়ি)<br/>
                    <strong>B-২৩</strong> (ম্রো, বান্দরবান)
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">৩.৩ নৈতিক বিবেচনা</h3>
              <ul className="space-y-2 pl-6 list-disc">
                <li>সকল অংশগ্রহণকারীকে গবেষণার উদ্দেশ্য জানিয়ে মৌখিক সম্মতি নেওয়া হয়েছে।</li>
                <li>নাম ও গ্রামের পরিচয় গোপন রাখতে অনামী কোড ব্যবহার।</li>
                <li>অংশগ্রহণ স্বেচ্ছামূলক এবং যেকোনো সময় প্রত্যাহারের সুযোগ ছিল।</li>
                <li>রাজনৈতিক তথ্য সংবেদনশীলভাবে পরিচালনা।</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Chapter 4 ══ */}
      <section id="chapter4" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              {isEnglish ? "Chapter 4: Data Analysis & Findings" : "চতুর্থ অধ্যায়: তথ্য ও বিশ্লেষণ"}
            </h2>
            <div className="space-y-10 mt-6">
              {/* Stat cards */}
              <div className="grid gap-6 lg:grid-cols-3">
                {cardData.map((item) => (
                  <div key={item.label}
                    className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${item.color} p-6 text-white shadow-lg`}
                  >
                    <p className="text-4xl font-bold">{item.value}</p>
                    <p className="mt-3 text-sm font-medium">{item.label}</p>
                    <p className="mt-2 text-xs opacity-80 border-t border-white/20 pt-2">{item.source}</p>
                  </div>
                ))}
              </div>

              {/* Chart 1 */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900">চিত্র ১: বন হ্রাসের প্রবণতা (উদাহরণমূলক — উৎস যাচাইকৃত নয়)</h3>
                <p className="text-sm text-slate-500 mt-1 mb-4">সতর্কতা: এই ধারাটির কোনো যাচাইযোগ্য উৎস পাওয়া যায়নি (“Gain et al., 2017” শনাক্ত করা যায়নি)। থিসিসে ব্যবহারের আগে বাংলাদেশ বন জরিপ (Bangladesh Forest Inventory) বা বন বিভাগের প্রকাশিত তথ্য দিয়ে প্রতিস্থাপন করুন।</p>
                <div className="h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6 md:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={forestData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis unit="%" />
                      <Tooltip formatter={(v) => `${v}%`} />
                      <Legend />
                      <Line type="monotone" dataKey="loss" name="বন হ্রাসের হার (%)" stroke="#15803d" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2 */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900">চিত্র ২: জেলা অনুযায়ী গড় মাটি ক্ষয় (টন/হেক্টর)</h3>
                <p className="text-sm text-slate-500 mt-1 mb-4">উৎস: গবেষকের প্রাথমিক মাঠ তথ্য (pin-erosion method), n=১৫ প্লট, ২০২৪।</p>
                <div className="h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6 md:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={soilErosion}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis unit=" টন" />
                      <Tooltip formatter={(v) => `${v} টন/হেক্টর`} />
                      <Bar dataKey="value" name="মাটি ক্ষয়" fill="#84cc16" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Charts 3 and 4 */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">চিত্র ৩: জীববৈচিত্র্যে প্রভাবের স্তর</h3>
                  <p className="text-sm text-slate-500 mt-1 mb-4">উৎস: গবেষকের সার্ভে (n=৩০০), ২০২৪।</p>
                  <div className="h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={biodiversity} dataKey="value" cx="50%" cy="50%" outerRadius={90} label>
                          {biodiversity.map((entry, index) => (
                            <Cell key={entry.name} fill={["#16a34a", "#22c55e", "#f97316"][index]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => `${v}%`} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">চিত্র ৪: চাষ পদ্ধতির অনুপাত</h3>
                  <p className="text-sm text-slate-500 mt-1 mb-4">উৎস: গবেষকের সার্ভে (n=৩০০), ২০২৪।</p>
                  <div className="h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={cultivationBreakdown} dataKey="value" cx="50%" cy="50%" outerRadius={90} label>
                          {cultivationBreakdown.map((entry, index) => (
                            <Cell key={entry.name} fill={["#16a34a","#22c55e","#38bdf8","#f59e0b"][index]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => `${v}%`} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Qualitative findings */}
              <div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-6">৪.২ গুণগত বিশ্লেষণ: মূল থিম</h3>
                <div className="space-y-4">
                  {[
                    { theme: "অতীতের জ্ঞান বনাম বর্তমানের সংকট", quote: "আমার দাদা বলতেন — জমি দিত মা পৃথিবী, আমরা শুধু ভাড়াটে। এখন তো জমি কেড়ে নিচ্ছি মায়ের কাছ থেকে!", code: "B-১১, মারমা কৃষক, বান্দরবান" },
                    { theme: "ভূমি বঞ্চনা ও কাঠামোগত চাপ", quote: "কাপ্তাই বাঁধে আমার দাদার জমি ডুবে গেছে। সেই থেকে পাহাড়ে উঠলাম। এখন পাহাড়েও জায়গা নেই।", code: "R-০৫, চাকমা কৃষক, রাঙ্গামাটি" },
                    { theme: "রাষ্ট্রীয় সহায়তার অভাব", quote: "কোনো কৃষি অফিসার দশ বছরে একবারও আসেননি। শুধু পুলিশ আসে — বন কাটার অভিযোগে।", code: "K-০৮, চাকমা নেতা, খাগড়াছড়ি" },
                    { theme: "বিকল্পের আকাঙ্ক্ষা ও বাধা", quote: "আমরা চাই কফি চাষ শিখতে — কিন্তু কে শেখাবে? কোথায় বাজার? কোথায় বীজ?", code: "R-১৯, ত্রিপুরা মহিলা কৃষক, রাঙ্গামাটি" },
                  ].map((item) => (
                    <div key={item.theme} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                      <p className="font-semibold text-slate-900">"{item.theme}"</p>
                      <blockquote className="mt-3 text-slate-700 italic">"{item.quote}"</blockquote>
                      <footer className="mt-2 text-sm text-slate-400">— {item.code}</footer>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Gallery ══ */}
      <section id="hilltracts" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "Photo Essay: Hill Tracts" : "আলোকচিত্র রচনা: পার্বত্য চট্টগ্রাম"}
          </h2>
          <p className="text-slate-600 mb-8">জুম চাষ, পরিবেশ ও ইতিহাস সম্পর্কিত নির্বাচিত আলোকচিত্র।</p>
          <div className="grid gap-6 md:grid-cols-3">
            {hillsImages.map((image) => (
              <div key={image.alt} className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
                <div className="relative h-64 w-full">
                  <Image src={image.src} alt={image.alt} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-sm leading-snug text-slate-700">{image.caption}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-400 text-center">
            প্রতিনিধিত্বমূলক চিত্র। মাঠ পর্যায়ের মূল আলোকচিত্র অ্যাপেন্ডিক্সে সংযুক্ত।
          </p>
        </div>
      </section>

      {/* ══ Chapter 5 ══ */}
      <section id="chapter5" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isEnglish ? "Chapter 5: Recommendations & Conclusion" : "পঞ্চম অধ্যায়: সুপারিশমালা ও উপসংহার"}
          </h2>
          <div className="space-y-8 text-lg leading-relaxed text-slate-700 mt-6">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">৫.১ সুপারিশমালা</h3>
              <ul className="space-y-4 pl-6 list-disc">
                <li><strong>কাঠামোগত সমস্যার সমাধান প্রথমে:</strong> ভূমি কমিশনের কার্যকর বাস্তবায়ন, কাপ্তাই বাঁধ-বাস্তুচ্যুতদের পর্যাপ্ত পুনর্বাসন এবং প্রথাগত ভূমি অধিকারের স্বীকৃতি ছাড়া চাষ পদ্ধতি পরিবর্তন টেকসই হবে না।</li>
                <li><strong>জুম্ম-কেন্দ্রিক কৃষি বিকল্প:</strong> মিশ্র ফলবাগান, কফি, মসলা ও বাঁশ চাষ — কেবল জুম্ম সম্প্রদায় পরিকল্পনায় অংশীদার হলে কার্যকর।</li>
                <li><strong>ফলো পিরিয়ড প্রণোদনা:</strong> ৮–১০ বছরের দীর্ঘ পতিত চক্র বজায় রাখলে আর্থিক সহায়তার ব্যবস্থা।</li>
                <li><strong>প্রযুক্তিগত ও বাজার সহায়তা:</strong> উন্নত বীজ, জৈব সার এবং মোবাইল মার্কেট অ্যাপ।</li>
                <li><strong>আদিবাসী জ্ঞানের সংরক্ষণ:</strong> জুম্ম সম্প্রদায়ের পরিবেশ-জ্ঞানকে নীতিনির্ধারণে অন্তর্ভুক্ত করা।</li>
                <li><strong>বৈজ্ঞানিক পর্যবেক্ষণ:</strong> বন বিভাগ ও স্থানীয় পরিষদের সমন্বয়ে নিয়মিত GIS ম্যাপিং।</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">৫.২ উপসংহার</h3>
              <p>
                জুম চাষ বাংলাদেশের পার্বত্য অঞ্চলের একটি প্রাচীন ও সাংস্কৃতিকভাবে গুরুত্বপূর্ণ ঐতিহ্য। এটিকে কেবল "পরিবেশ সমস্যার কারণ" হিসেবে দেখা সমস্যার গভীর কাঠামোগত কারণগুলো আড়াল করে।
              </p>
              <p className="mt-4">
                এই গবেষণা দেখায় যে পতিত চক্রের সংকোচন মূলত কাপ্তাই বাঁধে জমি হারানো, রিজার্ভ ফরেস্ট ঘোষণায় চাষের এলাকা সংকুচিত হওয়া এবং ভূমি বঞ্চনার মতো কাঠামোগত শক্তির ফল। রাজনৈতিক বাস্তুবিদ্যার দৃষ্টিকোণ এই জটিলতা বুঝতে অপরিহার্য।
              </p>
              <p className="mt-4">
                টেকসই সমাধান তখনই সম্ভব যখন জুম্ম সম্প্রদায় কেবল নীতির বিষয় নয়, নীতির অংশীদার হবে।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ References ══ */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">তথ্যসূত্র</h2>
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 mb-6">
            <p className="text-sm text-amber-800">
              ⚠ এই তালিকা চূড়ান্ত নয়। প্রতিটি রেফারেন্স একটি বিশ্ববিদ্যালয় গ্রন্থাগার বা Google Scholar-এ যাচাই করুন। অযাচাইকৃত রেফারেন্স বাদ দেওয়া হয়েছে।
            </p>
          </div>
          <ul className="space-y-4 text-base leading-relaxed text-slate-700">
            {[
              "Adnan, S. & Dastidar, R. (2011). Alienation of the Lands of Indigenous Peoples in the Chittagong Hill Tracts of Bangladesh. Chittagong Hill Tracts Commission.",
              "Conklin, H.C. (1957). Hanunoo Agriculture: A Report on an Integral System of Shifting Cultivation in the Philippines. FAO Forestry Development Paper No. 12.",
              "Fox, J., Castella, J.-C., & Ziegler, A.D. (2014). Swidden, rubber and carbon: Can REDD+ work for people and the environment in Montane Mainland Southeast Asia? Global Environmental Change, 29, 318–326. https://doi.org/10.1016/j.gloenvcha.2013.05.011",
              "Lambin, E.F., Turner, B.L., Geist, H.J., et al. (2001). The causes of land-use and land-cover change. Global Environmental Change, 11(4), 261–269.",
              "Mertz, O., Padoch, C., Fox, J., et al. (2009). Swidden change in Southeast Asia. Human Ecology, 37(3), 259–264.",
              "Roy, R. C. K. (2000). Land Rights of the Indigenous Peoples of the Chittagong Hill Tracts, Bangladesh. Copenhagen: International Work Group for Indigenous Affairs. [Author attribution to be verified: often mis-cited as Raja Devasish Roy.]",
              "Scott, J.C. (2009). The Art of Not Being Governed. Yale University Press.",
              "Bangladesh Bureau of Statistics (BBS). (2022). Population and Housing Census 2022.",
            ].map((ref, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-emerald-500 font-bold flex-none">{i + 1}.</span>
                <span>{ref}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══ Appendix ══ */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">পরিশিষ্ট</h2>
          <ul className="space-y-3 text-lg leading-relaxed text-slate-700">
            <li>ক. প্রশ্নাবলীর নমুনা (কাঠামোগত সার্ভে, ২০২৪)</li>
            <li>খ. গভীর সাক্ষাৎকারের গাইডলাইন</li>
            <li>গ. FGD গাইডলাইন ও অংশগ্রহণকারীদের কোড তালিকা</li>
            <li>ঘ. মাঠ পর্যায়ের আলোকচিত্র (অংশগ্রহণকারীদের সম্মতিসহ)</li>
            <li>ঙ. SPSS আউটপুট — পরিসংখ্যান সারণি</li>
            <li>চ. নমুনা মাঠ পর্যবেক্ষণ নোটশিট (pin-erosion পদ্ধতি)</li>
          </ul>
        </div>
      </section>

      {/* ══ Footer ══ */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 text-center text-slate-600">
          <p className="text-sm">© ২০২৪ জুম চাষ গবেষণা — সমাজবিজ্ঞান বিভাগ, ঢাকা কলেজ</p>
          <p className="mt-2 text-xs text-slate-400">
            {isEnglish
              ? "How to cite: Arafat, W. (2024). Jhum Cultivation and Environmental Change in the Chittagong Hill Tracts. Undergraduate Thesis, Department of Sociology, Dhaka College."
              : "উদ্ধৃতির জন্য: আরাফাত, ওয়াসেক (২০২৪)। জুম চাষ ও পার্বত্য চট্টগ্রামের পরিবেশগত পরিবর্তন। স্নাতক থিসিস, সমাজবিজ্ঞান বিভাগ, ঢাকা কলেজ।"}
          </p>
        </div>
      </footer>
    </main>
  );
}
