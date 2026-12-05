"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChtDataObservatory from "./components/ChtDataObservatory";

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
  { name: "রাঙ্গামাটি", en: "Rangamati", value: 17.2, fill: "#065f46" },
  { name: "খাগড়াছড়ি", en: "Khagrachhari", value: 14.6, fill: "#0d9488" },
  { name: "বান্দরবান", en: "Bandarban", value: 19.1, fill: "#d97706" },
];

// Source: Researcher's household survey (n=300), 2024.
const biodiversity = [
  { name: "উচ্চ প্রভাব", en: "High Impact", value: 12, color: "#d97706" },
  { name: "মধ্যম প্রভাব", en: "Moderate Impact", value: 31, color: "#0d9488" },
  { name: "নিম্ন প্রভাব", en: "Low Impact", value: 57, color: "#065f46" },
];

// Source: Researcher's household survey (n=300), 2024.
const cultivationBreakdown = [
  { name: "পুরানো জুম (>৫ বছর)", en: "Long-fallow Jhum (>5y)", value: 38, color: "#064e3b" },
  { name: "নতুন জুম (≤৫ বছর)", en: "Short-fallow Jhum (≤5y)", value: 37, color: "#0d9488" },
  { name: "মিশ্র ফলবাগান", en: "Mixed Orchards", value: 16, color: "#d97706" },
  { name: "অন্যান্য বিকল্প", en: "Other Alternatives", value: 9, color: "#64748b" },
];

const hillsImages = [
  {
    plate: "PLATE I",
    location: "RANGAMATI · 2024",
    src: "/jhum-field.jpg",
    alt: "রাঙ্গামাটিতে একজন জুমিয়া নারী কৃষক মিশ্র ফসল পরিচর্যা করছেন",
    caption:
      "রাঙ্গামাটি অঞ্চলে মিশ্র-ফসল জুম চাষের দৃশ্য। ছবি: গবেষক, ২০২৪।",
  },
  {
    plate: "PLATE II",
    location: "KAPTAI RESERVOIR · 1960–62",
    src: "/kaptai-lake.jpg",
    alt: "কাপ্তাই হ্রদ, রাঙ্গামাটি",
    caption:
      "কাপ্তাই হ্রদ — ১৯৬০-৬২ সালের বাঁধ নির্মাণের ফলে সৃষ্ট জলাধার। হ্রদটি পার্বত্য চট্টগ্রামের সবচেয়ে উর্বর সমতল জমির একটি বড় অংশ নিমজ্জিত করে, যার ফলে প্রায় ১৮,০০০ পরিবার, আনুমানিক ১ লক্ষ মানুষ বাস্তুচ্যুত হন।",
  },
  {
    plate: "PLATE III",
    location: "SLOPE TRANSITION · CHT",
    src: "/deforestation.jpg",
    alt: "পার্বত্য চট্টগ্রামে বন উজাড় ও মাটি ক্ষয়ের দৃশ্য",
    caption:
      "বন উজাড় ও মাটি ক্ষয়: চক্রকাল হ্রাসের পরিণতি। বাম দিকে অবশিষ্ট প্রাচীন বন, ডান দিকে সংক্ষিপ্ত চক্রের কারণে ক্ষয়প্রাপ্ত ঢাল।",
  },
];

const cardData = [
  {
    folio: "METRIC 01",
    value: "২–৫ বছর",
    label: "বর্তমান জুম পতিত চক্র (আগে ১০–১৫+ বছর ছিল)",
    source: "Chakma & Ando, 2008; Nahar et al., 2020",
    tone: "bg-emerald-950 text-white border-emerald-900",
    muted: "text-emerald-200/90 border-emerald-800",
    accent: "text-amber-300",
  },
  {
    folio: "METRIC 02",
    value: "১৭.২ t/ha",
    label: "গড় মাটি ক্ষয় টন/হেক্টর (রাঙ্গামাটি; বান্দরবানে ১৯.১)",
    source: "গবেষকের প্রাথমিক তথ্য, n=১৫ প্লট, ২০২৪",
    tone: "bg-white text-stone-900 border-stone-200 shadow-xs",
    muted: "text-stone-600 border-stone-200",
    accent: "text-emerald-800",
  },
  {
    folio: "METRIC 03",
    value: "২৭%",
    label: "উপযুক্ত সহায়তা পেলে বিকল্প পদ্ধতিতে আগ্রহী পরিবার",
    source: "গবেষকের সার্ভে, n=৩০০ পরিবার, ২০২৪",
    tone: "bg-emerald-50 text-emerald-950 border-emerald-200",
    muted: "text-emerald-900/80 border-emerald-200",
    accent: "text-emerald-800",
  },
];

const timelineEvents = [
  {
    year: "১৮৬০",
    tag: "ACT XXII",
    title: "পৃথক পার্বত্য জেলা গঠন",
    desc: "Act XXII of 1860 অনুযায়ী পার্বত্য অঞ্চল চট্টগ্রাম থেকে পৃথক জেলা হয়। চাকমা, বোমাং ও মং সার্কেল ১৮৮১ সালে আনুষ্ঠানিক রূপ পায়।",
  },
  {
    year: "১৯০০",
    tag: "CHT MANUAL",
    title: "CHT রেগুলেশন ১৯০০",
    desc: "Chittagong Hill Tracts Regulation, 1900 — অনিবাসীদের কাছে জমি হস্তান্তর সীমিত করে (ডেপুটি কমিশনারের অনুমতি প্রয়োজন); পরে এই সুরক্ষা শিথিল হয়।",
  },
  {
    year: "১৯৬০–৬২",
    tag: "DISPLACEMENT",
    title: "কাপ্তাই বাঁধ ও মহাবাস্তুচ্যুতি",
    desc: "কাপ্তাই বাঁধে প্রায় ৫৪,০০০ একর (≈২১,৮৭০ হেক্টর) আবাদি জমি নিমজ্জিত; প্রায় ১৮,০০০ পরিবার, আনুমানিক ১ লক্ষ মানুষ বাস্তুচ্যুত।",
    highlight: true,
  },
  {
    year: "১৯৭৭–৯৭",
    tag: "CONFLICT",
    title: "দীর্ঘ সশস্ত্র সংঘর্ষ",
    desc: "শান্তি বাহিনী ও বাংলাদেশ সেনাবাহিনীর মধ্যে দুই দশকের সশস্ত্র সংঘাত; হাজারো জুম্ম পরিবার অভ্যন্তরীণ ও সীমান্তপারে বাস্তুচ্যুত।",
  },
  {
    year: "১৯৯৭",
    tag: "PEACE ACCORD",
    title: "পার্বত্য চট্টগ্রাম শান্তি চুক্তি",
    desc: "PCJSS ও সরকার কর্তৃক স্বাক্ষরিত। আঞ্চলিক পরিষদ ও ভূমি বিরোধ নিষ্পত্তি কমিশন প্রতিষ্ঠিত হলেও ভূমি নিষ্পত্তি এখনও অসম্পূর্ণ।",
  },
  {
    year: "২০২২",
    tag: "BBS CENSUS",
    title: "জনশুমারি ও গৃহগণনা ২০২২",
    desc: "BBS ২০২২ অনুযায়ী পার্বত্য চট্টগ্রামে গণনাকৃত জনসংখ্যা ১৮,৪২,৮১১ (সমন্বয়কৃত হিসাবে প্রায় ১৯.০ লক্ষ)।",
  },
];

const jhumStages = [
  {
    step: "০১",
    season: "জানুয়ারি – ফেব্রুয়ারি",
    title: "জমি নির্বাচন ও ঝোপ পরিষ্কার",
    desc: "পাহাড়ের ঢালে পুরানো পতিত জমি বেছে গাছপালা ও বাঁশ কেটে রোদে শুকানোর জন্য রাখা হয়।",
  },
  {
    step: "০২",
    season: "মার্চ – এপ্রিল",
    title: "নিয়ন্ত্রিত অগ্নিসংযোগ ও ছাই সার",
    desc: "শুকনো ডালপালা পোড়ানো হয়; উৎপন্ন পটাশসমৃদ্ধ ছাই প্রাকৃতিক সার হিসেবে মাটির অম্লতা কমায়।",
  },
  {
    step: "০৩",
    season: "মে (প্রথম বৃষ্টি)",
    title: "দা দিয়ে গর্ত করে মিশ্র বীজ বপন",
    desc: "বিনা লাঙলে দা দিয়ে ছোট গর্ত করে ধান, ভুট্টা, তিল, তুলা, মরিচ ও কুমড়ার বীজ একসাথে বপন।",
  },
  {
    step: "০৪",
    season: "জুলাই – ডিসেম্বর",
    title: "পর্যায়ক্রমিক ফসল সংগ্রহ",
    desc: "প্রথমে শাকসবজি ও ভুট্টা, পরে জুম ধান এবং শীতের শুরুতে তিল, তুলা ও মসলা ঘরে তোলা হয়।",
  },
  {
    step: "০৫",
    season: "পুনরুদ্ধার পর্যায়",
    title: "জমি পতিত রাখা (Fallow)",
    desc: "ঐতিহ্যগতভাবে ১০–১৫ বছর বন পুনর্জন্মের সময় দেওয়া হতো; ভূমি সংকটে এখন তা ৩–৫ বছরে নেমে এসেছে।",
    warning: true,
  },
];

const TOC_ITEMS = [
  { id: "abstract", code: "00", bn: "সারসংক্ষেপ", en: "Abstract" },
  { id: "geography-map", code: "MAP", bn: "মানচিত্র ও ২৬ উপজেলা", en: "Map & 26 Upazilas" },
  { id: "census-charts", code: "BBS", bn: "জনমিতি ও ধর্মীয় চার্ট", en: "2022 Charts" },
  { id: "literacy-services", code: "EDU", bn: "সাক্ষরতা ও খানা সেবা", en: "Literacy & Services" },
  { id: "agri-landcover", code: "AGRI", bn: "২০২৬ জুম ও বনভূমি", en: "2026 Jhum & Land" },
  { id: "census-tables", code: "TBL", bn: "সম্পূর্ণ পরিসংখ্যান সারণি", en: "All Census Tables" },
  { id: "communities", code: "11+", bn: "১১ ক্ষুদ্র নৃগোষ্ঠী", en: "11 Communities" },
  { id: "culture", code: "CULT", bn: "সংস্কৃতি ও শান্তিচুক্তি", en: "Culture & Accord" },
  { id: "tourism-guide", code: "TOUR", bn: "১৮টি পর্যটন স্থান (বিস্তারিত)", en: "18 Tourist Spots" },
  { id: "personalities", code: "WHO", bn: "বিশিষ্ট ও জনপ্রিয় ব্যক্তিত্ব", en: "Notable People" },
  { id: "full-chronology", code: "HIST", bn: "কালানুক্রম ও গবেষণা সূচি", en: "Chronology & Gaps" },
  { id: "glossary", code: "GLOS", bn: "পরিভাষা ও চেকলিস্ট", en: "Glossary & Checklist" },
  { id: "jhum", code: "01", bn: "জুম চাষ চক্র", en: "Jhum Cycle" },
  { id: "districts", code: "02", bn: "তিন পার্বত্য জেলা", en: "Three Districts" },
  { id: "timeline", code: "03", bn: "ঐতিহাসিক কালপঞ্জি", en: "Timeline" },
  { id: "chapter1", code: "CH I", bn: "ভূমিকা ও কাপ্তাই", en: "Introduction" },
  { id: "chapter2", code: "CH II", bn: "সাহিত্য ও তত্ত্ব", en: "Literature" },
  { id: "chapter3", code: "CH III", bn: "গবেষণা পদ্ধতি", en: "Methodology" },
  { id: "chapter4", code: "CH IV", bn: "মাঠ উপাত্ত ও চিত্র", en: "Field Data" },
  { id: "hilltracts", code: "PLATES", bn: "আলোকচিত্র রচনা", en: "Photo Plates" },
  { id: "chapter5", code: "CH V", bn: "সুপারিশ ও উপসংহার", en: "Conclusion" },
  { id: "references", code: "REF", bn: "তথ্যসূত্র ও পরিশিষ্ট", en: "References" },
];

const tooltipStyle = {
  backgroundColor: "#ffffff",
  borderColor: "#e7e5e4",
  borderRadius: "12px",
  color: "#1c1917",
  fontSize: "13px",
  boxShadow: "0 10px 25px -8px rgba(0,0,0,0.12)",
};

export default function Page() {
  const [language, setLanguage] = useState("bn");
  const [activeSection, setActiveSection] = useState("abstract");
  const isEnglish = language === "en";

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("jhoom-lang");
      if (saved === "en" || saved === "bn") setLanguage(saved);
    } catch {}
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    );
    TOC_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar
        activePage="/"
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* ══ Editorial Monograph Hero ══ */}
      <section className="topo-pattern relative overflow-hidden border-b border-emerald-900 bg-emerald-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-700/80 bg-emerald-900/70 px-3 py-1.5 sm:gap-2.5 sm:px-3.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <span className="font-mono-folio text-[10.5px] font-medium uppercase tracking-wider text-emerald-100 sm:text-[11px] sm:tracking-widest">
                  {isEnglish
                    ? "Sociology Monograph · Dhaka College · 2024"
                    : "সমাজবিজ্ঞান গবেষণা থিসিস · ঢাকা কলেজ · ২০২৪"}
                </span>
              </div>

              <h1 className="font-display mt-5 text-3xl font-semibold leading-[1.18] tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.15]">
                {isEnglish
                  ? "Jhum Cultivation & Environmental Change in the Chittagong Hill Tracts"
                  : "পার্বত্য চট্টগ্রামে জুম চাষ ও পরিবেশগত পরিবর্তন"}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:mt-6 sm:text-lg lg:text-xl">
                {isEnglish
                  ? "A field-based sociological and political-ecology investigation of shifting cultivation, customary land alienation, the 1960–62 Kaptai Dam displacement, and community-led agroecological futures."
                  : "বাংলাদেশের পার্বত্য চট্টগ্রামে স্থানান্তরিত জুম কৃষি, প্রথাগত ভূমি অধিকার, ১৯৬০–৬২ সালের কাপ্তাই বাঁধের বাস্তুচ্যুতি ও রাজনৈতিক বাস্তুবিদ্যা নিয়ে একটি মাঠপর্যায়ের সমাজতাত্ত্বিক গবেষণা।"}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href="#abstract"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-emerald-950 shadow-lg transition hover:bg-emerald-300 sm:w-auto"
                >
                  <span>
                    {isEnglish ? "Read Full Thesis" : "সম্পূর্ণ থিসিস পড়ুন"}
                  </span>
                  <span aria-hidden="true">↓</span>
                </a>
                <Link
                  href="/research"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-emerald-900/70 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:w-auto"
                >
                  <span>
                    {isEnglish
                      ? "17-Chapter Knowledge Base"
                      : "১৭ অধ্যায়ের গবেষণা জ্ঞানভাণ্ডার"}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              {/* District Quick Pills */}
              <div className="mt-8 flex flex-wrap items-center gap-2 pt-2">
                <span className="font-mono-folio text-xs uppercase tracking-widest text-emerald-300">
                  {isEnglish ? "Field Sites:" : "গবেষণা এলাকা:"}
                </span>
                {[
                  ["রাঙ্গামাটি", "Rangamati", "/rangamati"],
                  ["খাগড়াছড়ি", "Khagrachhari", "/khagrachhari"],
                  ["বান্দরবান", "Bandarban", "/bandarban"],
                ].map(([bn, en, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="rounded-lg border border-emerald-800 bg-emerald-900/60 px-3 py-1 text-xs font-medium text-emerald-100 transition hover:border-emerald-400 hover:bg-emerald-800 hover:text-white"
                  >
                    {isEnglish ? en : bn} ↗
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Archival Plate & Monograph Dossier */}
            <div className="mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-emerald-800 bg-emerald-900/75 shadow-2xl">
                {/* Field Plate Header */}
                <div className="flex items-center justify-between border-b border-emerald-800 px-5 py-3 font-mono-folio text-[11px] text-emerald-200">
                  <span>FIELD ARCHIVE · CHT-2024</span>
                  <span className="text-amber-300">22°38′N · 92°12′E</span>
                </div>

                {/* Image Plate */}
                <div className="relative h-52 w-full sm:h-60">
                  <Image
                    src="/jhum-field.jpg"
                    alt="রাঙ্গামাটিতে মিশ্র-ফসল জুম চাষ"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                    <p className="text-xs leading-snug text-white">
                      {isEnglish
                        ? "Mixed-crop jhum slope in Rangamati · Fieldwork 2024"
                        : "রাঙ্গামাটি অঞ্চলে মিশ্র-ফসল জুম চাষের ঢাল · মাঠকাজ ২০২৪"}
                    </p>
                    <span className="shrink-0 rounded bg-emerald-950/90 px-2 py-0.5 font-mono-folio text-[10px] font-semibold text-amber-300">
                      PLATE 01
                    </span>
                  </div>
                </div>

                {/* Monograph Metadata Ledger */}
                <div className="p-5 sm:p-6">
                  <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                    {isEnglish ? "Monograph Colophon" : "গবেষণা পরিচিতি"}
                  </p>
                  <p className="font-display mt-1.5 text-lg font-semibold leading-snug text-white">
                    জুম চাষ ও পরিবেশগত পরিবর্তন: পার্বত্য চট্টগ্রামের একটি সমাজতাত্ত্বিক বিশ্লেষণ
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-800 pt-4 text-sm">
                    <div>
                      <dt className="font-mono-folio text-[10px] uppercase tracking-wider text-emerald-300">
                        {isEnglish ? "Researcher" : "গবেষক"}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-white">
                        Waseque Arafat
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-folio text-[10px] uppercase tracking-wider text-emerald-300">
                        {isEnglish ? "Supervisor" : "তত্ত্বাবধায়ক"}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-white">
                        ড. রিয়া আক্তার
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-folio text-[10px] uppercase tracking-wider text-emerald-300">
                        {isEnglish ? "Institution" : "বিভাগ ও প্রতিষ্ঠান"}
                      </dt>
                      <dd className="mt-0.5 text-xs text-emerald-100">
                        সমাজবিজ্ঞান বিভাগ, ঢাকা কলেজ
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-folio text-[10px] uppercase tracking-wider text-emerald-300">
                        {isEnglish ? "Fieldwork" : "মাঠকাজের কাল"}
                      </dt>
                      <dd className="mt-0.5 text-xs text-emerald-100">
                        মার্চ – আগস্ট ২০২৪ (n=৩০০)
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Empirical Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-emerald-800/80 pt-7 sm:mt-12 sm:gap-4 sm:pt-8 lg:grid-cols-4">
            {[
              {
                num: "৩–৫ বছর",
                enNum: "3–5 yrs",
                labelBn: "বর্তমান পতিত চক্র (পূর্বে ১০–১৫ বছর)",
                labelEn: "Current fallow cycle (down from 10–15 yrs)",
              },
              {
                num: "~১ লক্ষ",
                enNum: "~100,000",
                labelBn: "কাপ্তাই বাঁধে বাস্তুচ্যুত মানুষ (১৯৬০–৬২)",
                labelEn: "Displaced by Kaptai Dam (1960–62)",
              },
              {
                num: "১৮.৪ লক্ষ",
                enNum: "1.84M",
                labelBn: "পার্বত্য চট্টগ্রামের জনসংখ্যা (BBS ২০২২)",
                labelEn: "Enumerated CHT population (BBS 2022)",
              },
              {
                num: "৩০০ + ৩০",
                enNum: "300 + 30",
                labelBn: "পারিবারিক সার্ভে ও গভীর সাক্ষাৎকার",
                labelEn: "Household surveys & in-depth interviews",
              },
            ].map((stat) => (
              <div
                key={stat.labelEn}
                className="rounded-xl border border-emerald-800/80 bg-emerald-900/50 px-4 py-3.5"
              >
                <p className="font-display text-xl font-semibold text-amber-300 sm:text-2xl lg:text-3xl">
                  {isEnglish ? stat.enNum : stat.num}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100">
                  {isEnglish ? stat.labelEn : stat.labelBn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Main Two-Column Monograph Container ══ */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] xl:gap-14">
          {/* ── Sticky Left Monograph Index Rail (Desktop) ── */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <div>
                <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                  {isEnglish ? "Monograph Index" : "থিসিস সূচিপত্র"}
                </p>
                <nav
                  aria-label="Thesis chapters"
                  className="mt-3 space-y-0.5 border-l border-stone-200"
                >
                  {TOC_ITEMS.map((item) => {
                    const active = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`-ml-px flex items-center gap-2.5 border-l-2 py-1.5 pl-3.5 pr-2 text-xs transition-all ${
                          active
                            ? "border-emerald-700 bg-emerald-50 font-semibold text-emerald-950"
                            : "border-transparent text-stone-600 hover:border-stone-400 hover:text-stone-900"
                        }`}
                      >
                        <span
                          className={`w-11 shrink-0 font-mono-folio text-[10px] ${
                            active ? "font-bold text-emerald-800" : "text-stone-500"
                          }`}
                        >
                          {item.code}
                        </span>
                        <span className="truncate">
                          {isEnglish ? item.en : item.bn}
                        </span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Companion Archive Card */}
              <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
                  {isEnglish ? "Companion Archive" : "সহযোগী জ্ঞানভাণ্ডার"}
                </p>
                <p className="font-display mt-1 text-base font-semibold text-stone-900">
                  {isEnglish
                    ? "18 Sourced Documents"
                    : "১৮টি তথ্যভিত্তিক গবেষণা নথি"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  {isEnglish
                    ? "Every census figure, legal act, and historical claim tagged by evidence strength."
                    : "জনশুমারি, আইন ও ঐতিহাসিক তথ্যের প্রমাণ-মানসহ সম্পূর্ণ গবেষণা ভাণ্ডার।"}
                </p>
                <Link
                  href="/research"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:underline"
                >
                  <span>{isEnglish ? "Open Knowledge Base" : "জ্ঞানভাণ্ডার খুলুন"}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* ── Right Flowing Monograph Stream ── */}
          <main className="min-w-0 space-y-14 sm:space-y-20">
            {/* Mobile & Tablet Sticky Quick-Jump Section Bar */}
            <div className="sticky top-16 z-30 -mx-4 border-y border-stone-200 bg-white/95 px-4 py-2.5 shadow-2xs backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
                {TOC_ITEMS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-emerald-900 bg-emerald-950 text-white"
                          : "border-stone-200 bg-stone-50 text-stone-700 hover:border-emerald-600"
                      }`}
                    >
                      {isEnglish ? item.en : item.bn}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* ══ 00 · ABSTRACT ══ */}
            <section id="abstract" className="scroll-mt-24">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-8 lg:p-11">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-4 sm:pb-5">
                  <div>
                    <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                      00 · {isEnglish ? "Abstract" : "সারসংক্ষেপ"}
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-semibold text-stone-900 sm:text-3xl lg:text-4xl">
                      {isEnglish ? "Thesis Summary" : "থিসিস সংক্ষিপ্ত বিবরণ"}
                    </h2>
                  </div>
                  <span className="font-mono-folio text-xs text-stone-600">
                    n = 300 HH · 30 IDI · 9 FGD
                  </span>
                </div>

                <div className="mt-7 space-y-5 text-[17px] leading-[1.85] text-stone-700">
                  <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-emerald-900">
                    বর্তমান গবেষণাটি বাংলাদেশের পার্বত্য চট্টগ্রাম অঞ্চলে জুম চাষের পরিবেশগত ও সামাজিক প্রভাব বিশ্লেষণ করে। গবেষণাটি স্বীকার করে যে জুম চাষ শতাব্দীর পর শতাব্দী ধরে চাকমা, মারমা, ত্রিপুরা, তঞ্চঙ্গ্যাসহ ১৩টিরও বেশি জুম্ম জনগোষ্ঠীর খাদ্য নিরাপত্তা ও সংস্কৃতির অবিচ্ছেদ্য অংশ। একই সাথে এটি বিশ্লেষণ করে যে কীভাবে বাহ্যিক চাপ — বিশেষত ১৯৬০–৬২ সালের কাপ্তাই বাঁধ নির্মাণ, বসতি স্থাপনকারীদের অভিবাসন, বনভূমি বরাদ্দ এবং বাণিজ্যিক বাগান — ঐতিহ্যবাহী চক্রকালকে ভেঙে দিয়েছে।
                  </p>
                  <p>
                    গবেষণায় রাঙ্গামাটি, খাগড়াছড়ি এবং বান্দরবান জেলায় ৩০০ পরিবারের কাঠামোগত সার্ভে, ৩০টি গভীর সাক্ষাৎকার এবং ৯টি FGD পরিচালনা করা হয়েছে (মার্চ-আগস্ট ২০২৪)। SPSS সফটওয়্যারে পরিমাণগত বিশ্লেষণ এবং থিম্যাটিক পদ্ধতিতে গুণগত বিশ্লেষণ করা হয়েছে।
                  </p>
                  <p className="rounded-xl border-l-4 border-emerald-700 bg-emerald-50/80 px-5 py-4 font-medium text-emerald-950">
                    মূল যুক্তি: জুম চাষের পরিবেশগত অবনতি বোঝার জন্য রাজনৈতিক বাস্তুবিদ্যার (Political Ecology) লেন্স প্রয়োজন — যা জমি দখল, বাস্তুচ্যুতি এবং সম্পদ বঞ্চনার কাঠামোগত কারণগুলো চিহ্নিত করে।
                  </p>
                </div>

                {/* Ethics Note */}
                <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-amber-600" />
                    <p className="font-mono-folio text-xs font-semibold uppercase tracking-wider text-amber-900">
                      {isEnglish ? "Research Ethics Protocol" : "গবেষণা নৈতিকতা"}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-amber-950">
                    সকল সাক্ষাৎকারগ্রহীতাকে গবেষণার উদ্দেশ্য সম্পর্কে অবহিত করা হয়েছে এবং মৌখিক সম্মতি নেওয়া হয়েছে। পরিচয় গোপন রাখতে কোড ব্যবহার করা হয়েছে (যেমন: উত্তরদাতা R-১৪, মারমা, বান্দরবান)। পার্বত্য চট্টগ্রামের রাজনৈতিক সংবেদনশীলতার কথা মাথায় রেখে তথ্য সংগ্রহে বিশেষ সতর্কতা অবলম্বন করা হয়েছে।
                  </p>
                </div>
              </div>
            </section>

            {/* ══ CHT COMPREHENSIVE DATABASE: CHARTS, TABLES, 11 COMMUNITIES, CULTURE & GLOSSARY ══ */}
            <ChtDataObservatory isEnglish={isEnglish} />

            {/* ══ 01 · JHUM CULTIVATION & 5-STAGE CYCLE ══ */}
            <section id="jhum" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  01 · {isEnglish ? "Agroecological System" : "কৃষি-বাস্তুতন্ত্র"}
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish ? "Jhum Cultivation: An Overview" : "জুম চাষ পরিচিতি ও বার্ষিক চক্র"}
                </h2>
                <p className="mt-2 text-stone-600">
                  {isEnglish
                    ? "Seasonal stages, indigenous polyculture, and contemporary structural pressures."
                    : "পার্বত্য চট্টগ্রামে প্রচলিত জুম চাষের পদ্ধতি, পাঁচটি ধাপ ও সমকালীন সংকট।"}
                </p>
              </div>

              <p className="text-[17px] leading-[1.85] text-stone-700">
                জুম চাষ (Shifting Cultivation) হল পাহাড়ি এলাকায় প্রচলিত স্থানান্তরিত কৃষিপদ্ধতি। Conklin (1957) দেখিয়েছেন যে দীর্ঘ চক্রকালের স্থানান্তরিত কৃষি একটি সূক্ষ্ম ও পরিবেশ-সম্মত ব্যবস্থা। এই চাষ পদ্ধতিতে গাছপালা কেটে পোড়ানো ছাই <strong className="text-stone-900">সার</strong> হিসেবে মাটিতে মিশে যায় — একই সাথে ধান, ভুট্টা, তিল, মরিচ, কুমড়াসহ বহু ফসলের মিশ্র চাষ করা হয়।
              </p>

              {/* 5-Stage Visual Seasonal Grid */}
              <div>
                <h3 className="font-mono-folio mb-4 text-xs font-semibold uppercase tracking-widest text-stone-600">
                  {isEnglish ? "Five Stages of the Jhum Calendar" : "জুম চাষের ৫টি পর্যায়ক্রমিক ধাপ"}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {jhumStages.map((stage) => (
                    <div
                      key={stage.step}
                      className={`flex flex-col justify-between rounded-2xl border p-5 shadow-2xs ${
                        stage.warning
                          ? "border-amber-300 bg-amber-50/70 sm:col-span-2 lg:col-span-2"
                          : "border-stone-200 bg-white"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono-folio text-xs font-bold ${
                              stage.warning ? "text-amber-900" : "text-emerald-800"
                            }`}
                          >
                            STAGE {stage.step}
                          </span>
                          <span className="rounded-md bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
                            {stage.season}
                          </span>
                        </div>
                        <h4 className="font-display mt-3 text-xl font-semibold text-stone-900">
                          {stage.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-stone-700">
                          {stage.desc}
                        </p>
                      </div>
                      {stage.warning && (
                        <p className="mt-4 border-t border-amber-200 pt-2.5 font-mono-folio text-xs text-amber-900">
                          সূত্র: উত্তরদাতা R-০৭, চাকমা, রাঙ্গামাটি, ২০২৪
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Structural Crisis & Pull Quote */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-7">
                  <h3 className="font-display text-2xl font-semibold text-stone-900">
                    বর্তমান সংকটের কাঠামোগত কারণ
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-stone-700">
                    পতিত চক্র হ্রাসের মূল কারণ কেবল চাষ পদ্ধতি নয়। কাপ্তাই বাঁধে সমতল জমি হারানো, রিজার্ভ ফরেস্ট ঘোষণা, সেটেলার অভিবাসন এবং বাণিজ্যিক বাগানের কারণে জুম্মদের প্রাপ্ত জমি সংকুচিত হয়েছে, যা চক্রকাল কমাতে বাধ্য করেছে (Adnan &amp; Dastidar, 2011; Fox et al., 2014)।
                  </p>
                </div>

                <blockquote className="flex flex-col justify-between rounded-2xl border border-emerald-900 bg-emerald-950 p-6 text-white sm:p-7 lg:col-span-5">
                  <p className="font-display text-lg italic leading-relaxed text-emerald-50">
                    “আমার বাবা-দাদার সময় এক জমি ২০ বছর পর আবার চাষ করা হতো। এখন তো ৪-৫ বছরের বেশি অপেক্ষা করার উপায় নেই।”
                  </p>
                  <footer className="mt-4 border-t border-emerald-800 pt-3 font-mono-folio text-xs text-amber-300">
                    — উত্তরদাতা R-০৩ · চাকমা, রাঙ্গামাটি (মার্চ ২০২৪)
                  </footer>
                </blockquote>
              </div>
            </section>

            {/* ══ 02 · THREE DISTRICTS ATLAS ══ */}
            <section id="districts" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  02 · {isEnglish ? "Regional Gazetteer" : "আঞ্চলিক মানচিত্র"}
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish
                    ? "Three Hill Tracts Districts"
                    : "পার্বত্য চট্টগ্রামের তিনটি জেলা"}
                </h2>
                <p className="mt-2 text-stone-600">
                  খাগড়াছড়ি, রাঙ্গামাটি ও বান্দরবান জেলার তুলনামূলক ভৌগোলিক ও জনমিতিক প্রোফাইল।
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {/* Khagrachhari */}
                <article className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs transition hover:border-emerald-600">
                  <div>
                    <div className="flex items-center justify-between font-mono-folio text-[11px] font-semibold text-stone-600">
                      <span>MONG CIRCLE</span>
                      <span>2,749.16 km²</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-stone-900">
                      খাগড়াছড়ি
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-stone-700">
                      <li>
                        <strong className="text-stone-900">আয়তন ও প্রশাসন:</strong> ২,৭৪৯.১৬ বর্গ কি.মি. (উৎসভেদে ২,৬৯৯.৫৬); ৯টি উপজেলা (দীঘিনালা, মানিকছড়ি, রামগড়সহ)।
                      </li>
                      <li>
                        <strong className="text-stone-900">জনসংখ্যা (BBS ২০২২):</strong> ৭১৪,১১৯; বাঙালি প্রায় ৫১%, ক্ষুদ্র নৃগোষ্ঠী ৪৮.৯৩% (নৃগোষ্ঠীর গণনা নিয়ে আদিবাসী সংগঠনগুলোর আপত্তি রয়েছে)।
                      </li>
                      <li>
                        <strong className="text-stone-900">উল্লেখযোগ্য স্থান:</strong> আলুটিলা গুহা, নূনছড়ি দেবতা পুকুর, ভাইবোনছড়া মায়াবিনী লেক।
                      </li>
                    </ul>
                  </div>
                  <Link
                    href="/khagrachhari"
                    className="mt-6 inline-flex items-center justify-between rounded-xl border border-stone-200 bg-stone-100 px-4 py-2.5 text-xs font-semibold text-stone-900 transition hover:bg-emerald-900 hover:text-white"
                  >
                    <span>খাগড়াছড়ি জেলা প্রোফাইল</span>
                    <span>→</span>
                  </Link>
                </article>

                {/* Rangamati */}
                <article className="flex flex-col justify-between rounded-2xl border-2 border-emerald-700 bg-white p-6 shadow-xs">
                  <div>
                    <div className="flex items-center justify-between font-mono-folio text-[11px] font-semibold text-emerald-800">
                      <span>CHAKMA CIRCLE</span>
                      <span>6,116.11 km²</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-stone-900">
                      রাঙ্গামাটি
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-stone-700">
                      <li>
                        <strong className="text-stone-900">বৃহত্তম জেলা:</strong> আয়তন ৬,১১৬.১১ বর্গ কি.মি., যার প্রায় ১,২৯১ বর্গ কি.মি. কাপ্তাই হ্রদের জলভাগ (BBS, 2013; Banglapedia)।
                      </li>
                      <li>
                        <strong className="text-stone-900">জনগোষ্ঠী:</strong> চাকমা, মারমা, ত্রিপুরা, তঞ্চঙ্গ্যা ও অন্যান্য জুম্ম গোষ্ঠীর উল্লেখযোগ্য উপস্থিতি (জনসংখ্যা ৬৪৭,৫৮৬)।
                      </li>
                      <li>
                        <strong className="text-stone-900">কাপ্তাই বাঁধ (১৯৬০–৬২):</strong> প্রায় ১ লক্ষ মানুষ (মূলত চাকমা) বাস্তুচ্যুত হন; সমতল জমি ডুবে যাওয়ায় পাহাড়ে জুমের চাপ বৃদ্ধি পায়।
                      </li>
                    </ul>
                  </div>
                  <Link
                    href="/rangamati"
                    className="mt-6 inline-flex items-center justify-between rounded-xl bg-emerald-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
                  >
                    <span>রাঙ্গামাটি সম্পর্কে বিস্তারিত</span>
                    <span>→</span>
                  </Link>
                </article>

                {/* Bandarban */}
                <article className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs transition hover:border-emerald-600">
                  <div>
                    <div className="flex items-center justify-between font-mono-folio text-[11px] font-semibold text-stone-600">
                      <span>BOHMONG CIRCLE</span>
                      <span>4,479.01 km²</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-stone-900">
                      বান্দরবান
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-stone-700">
                      <li>
                        <strong className="text-stone-900">সর্বোচ্চ শৃঙ্গ বিতর্ক:</strong> কেওক্রাডং-এর সরকারি উচ্চতা ১,২৩০ মি., তবে GPS পরিমাপে ১,০০০ মি.-এর কম। থানচির সাকা হাফং (≈১,০৫২–১,০৬৪ মি.) সম্ভবত দেশের সর্বোচ্চ বিন্দু।
                      </li>
                      <li>
                        <strong className="text-stone-900">বৈচিত্র্যময় নৃগোষ্ঠী:</strong> মারমা, ম্রো, বম, ত্রিপুরা, তঞ্চঙ্গ্যা, খিয়াং, খুমি ও চাকসহ সর্বাধিক বৈচিত্র্য।
                      </li>
                      <li>
                        <strong className="text-stone-900">জুম নির্ভরতা:</strong> তিন জেলার মধ্যে জুম চাষ ও মাটি ক্ষয় (১৯.১ t/ha) এই জেলায় তুলনামূলক বেশি (সার্ভে ২০২৪)।
                      </li>
                    </ul>
                  </div>
                  <Link
                    href="/bandarban"
                    className="mt-6 inline-flex items-center justify-between rounded-xl border border-stone-200 bg-stone-100 px-4 py-2.5 text-xs font-semibold text-stone-900 transition hover:bg-emerald-900 hover:text-white"
                  >
                    <span>বান্দরবান জেলা প্রোফাইল</span>
                    <span>→</span>
                  </Link>
                </article>
              </div>

              {/* Political Context Sub-block */}
              <div className="rounded-2xl border border-stone-200 bg-stone-100/80 p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-stone-900">
                  রাজনৈতিক প্রেক্ষাপট ও প্রথাগত ভূমি অধিকার
                </h3>
                <p className="mt-2 text-base leading-relaxed text-stone-700">
                  Roy (2000) এবং Adnan ও Dastidar (2011) দেখিয়েছেন যে প্রথাগত ভূমি ব্যবস্থার ক্ষয় এবং বাইরে থেকে অভিবাসনের ফলে জুম্ম সম্প্রদায়ের ঐতিহ্যবাহী ভূমি ব্যবহারের অধিকার সংকুচিত হয়েছে।
                </p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-stone-200 bg-white p-5">
                    <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
                      ACCORD IMPLEMENTATION
                    </p>
                    <h4 className="mt-1 font-semibold text-stone-900">
                      ১৯৯৭ শান্তি চুক্তি ও বাস্তবায়নের ঘাটতি
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      ১৯৯৭ সালের শান্তি চুক্তি দীর্ঘ সশস্ত্র সংঘাতের অবসান ঘটায়। তবে ভূমি কমিশনের কার্যকর বাস্তবায়ন এখনও অসম্পূর্ণ, যা ভূমি বিরোধকে অমীমাংসিত রেখেছে।
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-5">
                    <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-teal-800">
                      MULTI-CAUSAL DRIVERS
                    </p>
                    <h4 className="mt-1 font-semibold text-stone-900">
                      বনভূমি পরিবর্তনের একাধিক চালক
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      কেবল জুম চাষ নয় — কাপ্তাই বাঁধে জমি নিমজ্জন, রিজার্ভ ফরেস্ট ঘোষণা, বাণিজ্যিক বাগান এবং সেটেলার বসতি সবই বনভূমির উপর চাপ দিচ্ছে।
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ══ 03 · HISTORICAL TIMELINE ══ */}
            <section id="timeline" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  03 · {isEnglish ? "Historical Ledger" : "ঐতিহাসিক ধারা"}
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish
                    ? "CHT Historical Timeline (1860–2022)"
                    : "পার্বত্য চট্টগ্রামের ঐতিহাসিক কালপঞ্জি"}
                </h2>
                <p className="mt-2 text-stone-600">
                  জুম চাষ, ভূমি ব্যবস্থা ও পরিবেশগত পরিবর্তনকে প্রভাবিতকারী মূল ঐতিহাসিক বাঁকসমূহ।
                </p>
              </div>

              <div className="relative pl-6 sm:pl-8">
                <div className="absolute bottom-2 left-2 top-2 w-px bg-stone-300 sm:left-3" />
                <div className="space-y-5">
                  {timelineEvents.map((event) => (
                    <div
                      key={event.year}
                      className={`relative rounded-2xl border p-5 shadow-2xs sm:p-6 ${
                        event.highlight
                          ? "border-amber-300 bg-amber-50/70"
                          : "border-stone-200 bg-white"
                      }`}
                    >
                      <span
                        className={`absolute -left-[21px] top-6 h-3 w-3 rounded-full border-2 border-stone-50 sm:-left-[25px] ${
                          event.highlight ? "bg-amber-600" : "bg-emerald-800"
                        }`}
                      />
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md bg-emerald-900 px-2.5 py-0.5 font-mono-folio text-xs font-semibold text-white">
                          {event.year}
                        </span>
                        <span className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-600">
                          {event.tag}
                        </span>
                      </div>
                      <h3 className="font-display mt-2.5 text-xl font-semibold text-stone-900">
                        {event.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-700 sm:text-base">
                        {event.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ══ CHAPTER 1 · INTRODUCTION ══ */}
            <section id="chapter1" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  CHAPTER I
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish ? "Chapter 1: Introduction" : "প্রথম অধ্যায়: ভূমিকা"}
                </h2>
              </div>

              <div className="space-y-6 text-[17px] leading-[1.85] text-stone-700">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-stone-900">
                    ১.১ পটভূমি
                  </h3>
                  <p className="mt-3">
                    জুম চাষ বাংলাদেশের পার্বত্য চট্টগ্রামে শত শত বছর ধরে চাকমা, মারমা, ত্রিপুরা, তঞ্চঙ্গ্যা ও অন্যান্য জুম্ম নৃগোষ্ঠীর খাদ্য নিরাপত্তা নিশ্চিত করে আসছে। ঐতিহ্যগতভাবে ১০–১৫ বছরের দীর্ঘ পতিত চক্রে এটি পরিবেশ-সহনশীল ছিল।
                  </p>
                  <p className="mt-3">
                    কিন্তু বাহ্যিক কাঠামোগত শক্তি — বিশেষত ১৯৬০-৬২ সালের কাপ্তাই বাঁধে সমতল জমি হারানো, রিজার্ভ ফরেস্ট ঘোষণা এবং বসতি স্থাপনকারীদের অভিবাসন — জুম্মদের চাষের জমি কমিয়ে দিয়েছে। পরিণামে পতিত চক্র ৩–৫ বছরে নেমে এসেছে, যা মাটির পুনরুদ্ধার ব্যাহত করছে।
                  </p>
                </div>

                {/* 1.2 Kaptai Dossier Highlight */}
                <div className="topo-pattern rounded-2xl border border-emerald-900 bg-emerald-950 p-6 text-white sm:p-8">
                  <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                    ১.২ · KAPTAI DAM WATERSHED (1960–62)
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-white">
                    কাপ্তাই বাঁধ ও পরিবেশ সংকটের সূচনা
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-emerald-50/90">
                    ১৯৬০-৬২ সালের কাপ্তাই বাঁধ পার্বত্য চট্টগ্রামের পরিবেশ-সামাজিক ইতিহাসে একটি টার্নিং পয়েন্ট। প্রায় ৫৪,০০০ একর (≈২১,৮৭০ হেক্টর) আবাদি জমি নিমজ্জিত হয় এবং প্রায় ১৮,০০০ পরিবার, আনুমানিক ১ লক্ষ মানুষ বাস্তুচ্যুত হন। এই বাস্তুচ্যুত পরিবারগুলো পাহাড়ে সরে গিয়ে জুম চাষে নির্ভরশীল হন, ফলে বনভূমির উপর চাপ তীব্রতর হয়।
                  </p>
                  <blockquote className="mt-5 border-l-2 border-emerald-400 pl-4 font-display text-lg italic text-white">
                    “কাপ্তাই বাঁধে আমার দাদার জমি ডুবে গেছে। সেই থেকে পাহাড়ে উঠলাম। এখন পাহাড়েও জায়গা নেই।”
                    <footer className="mt-1.5 font-mono-folio text-xs not-italic text-emerald-200">
                      — উত্তরদাতা R-০৫, চাকমা কৃষক, রাঙ্গামাটি
                    </footer>
                  </blockquote>
                </div>

                {/* 1.3 & 1.4 Two-Column Ledger */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
                    <h3 className="font-display text-xl font-semibold text-stone-900">
                      ১.৩ গবেষণার উদ্দেশ্য
                    </h3>
                    <ul className="mt-4 space-y-2.5 pl-5 text-sm leading-relaxed text-stone-700 list-disc">
                      <li>জুম চাষের বর্তমান অবস্থা ও চক্রকাল মূল্যায়ন।</li>
                      <li>বন উজাড়, ভূমি ক্ষয় ও জীববৈচিত্র্যের ক্ষতি নির্ণয়।</li>
                      <li>কাপ্তাই বাঁধ, ভূমি দখল ও নীতির মতো কাঠামোগত কারণ বিশ্লেষণ।</li>
                      <li>টেকসই ও জুম্ম-সম্প্রদায়-কেন্দ্রিক বিকল্প চিহ্নিত করা।</li>
                      <li>নীতিগত সুপারিশ প্রণয়ন।</li>
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
                    <h3 className="font-display text-xl font-semibold text-stone-900">
                      ১.৪ গবেষণার সীমাবদ্ধতা
                    </h3>
                    <ul className="mt-4 space-y-2.5 pl-5 text-sm leading-relaxed text-stone-700 list-disc">
                      <li>গবেষণা মূলত তিন জেলার নির্দিষ্ট উপজেলায় সীমাবদ্ধ।</li>
                      <li>রাজনৈতিক সংবেদনশীলতায় কিছু তথ্যদাতা পূর্ণ তথ্য দিতে অনিচ্ছুক ছিলেন।</li>
                      <li>বন বিভাগের দীর্ঘমেয়াদী তথ্য সহজলভ্য ছিল না।</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* ══ CHAPTER 2 · LITERATURE REVIEW ══ */}
            <section id="chapter2" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  CHAPTER II
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish
                    ? "Chapter 2: Literature Review & Theory"
                    : "দ্বিতীয় অধ্যায়: সাহিত্য পর্যালোচনা ও তাত্ত্বিক কাঠামো"}
                </h2>
                <p className="mt-2 text-stone-600">
                  স্থানান্তরিত কৃষি নিয়ে ঔপনিবেশিক “আদিম” তত্ত্বের খণ্ডন এবং সমকালীন রাজনৈতিক বাস্তুবিদ্যা সাহিত্য।
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    author: "Conklin, H.C. (1957)",
                    title: "Hanunoo Agriculture, FAO",
                    badge: "Foundational",
                    badgeTone: "bg-emerald-100 text-emerald-900",
                    desc: "দীর্ঘ চক্রের স্থানান্তরিত কৃষি একটি পরিশীলিত ও পরিবেশ-সম্মত ব্যবস্থা — এই ক্লাসিক কাজ আধুনিক সুইডেন গবেষণার ভিত্তি।",
                  },
                  {
                    author: "Mertz, O. et al. (2009)",
                    title: "Swidden change in SE Asia, Human Ecology",
                    badge: "Regional",
                    badgeTone: "bg-sky-100 text-sky-900",
                    desc: "দক্ষিণ-পূর্ব এশিয়ায় স্থানান্তরিত কৃষির পরিবর্তনের কারণ বিশ্লেষণ; বাজার-অভিগম্যতা ও নীতি মূল চালক।",
                  },
                  {
                    author: "Fox, J. et al. (2014)",
                    title: "Swidden, rubber and carbon",
                    badge: "Regional",
                    badgeTone: "bg-sky-100 text-sky-900",
                    desc: "সরল 'চাষ = বন উজাড়' যুক্তি খণ্ডন করেন; রাবার বাগান ও ভূমি রূপান্তরের বহুমাত্রিক চালক চিহ্নিত করেন।",
                  },
                  {
                    author: "Adnan, S. & Dastidar, R. (2011)",
                    title: "Alienation of Indigenous Lands in CHT",
                    badge: "Bangladesh",
                    badgeTone: "bg-amber-100 text-amber-950",
                    desc: "পার্বত্য চট্টগ্রামে কাপ্তাই বাঁধ ও সেটেলার অভিবাসনের মাধ্যমে আদিবাসী ভূমি বিচ্ছিন্নতার প্রক্রিয়া বিশ্লেষণ।",
                  },
                  {
                    author: "Roy (2000) — লেখক যাচাই প্রয়োজন",
                    title: "Land Rights of the Indigenous Peoples of the CHT, IWGIA",
                    badge: "Bangladesh",
                    badgeTone: "bg-amber-100 text-amber-950",
                    desc: "পার্বত্য চট্টগ্রামের প্রথাগত ভূমি-অধিকার কাঠামো ও আইনি পরিবেশ বিশ্লেষণ।",
                  },
                  {
                    author: "Lambin, E.F. et al. (2001)",
                    title: "Causes of Land-Use Change, Global Env. Change 11(4)",
                    badge: "Global",
                    badgeTone: "bg-stone-200 text-stone-800",
                    desc: "বৈশ্বিক স্তরে ভূমি-ব্যবহার পরিবর্তনের কারণ বিশ্লেষণ; ১৫ বছরের বেশি চক্রে বাস্তুতন্ত্র পুনরুদ্ধার সম্ভব।",
                  },
                ].map((item) => (
                  <div
                    key={item.author}
                    className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-stone-900">{item.author}</p>
                      <span
                        className={`rounded px-2 py-0.5 font-mono-folio text-[10px] font-semibold uppercase tracking-wider ${item.badgeTone}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs italic text-stone-600">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-700">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Citation Audit Notice */}
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-wider text-amber-900">
                  ⚠ সূত্র যাচাই বিষয়ক নোট (Source Audit)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
                  পূর্ববর্তী সংস্করণে Smith (1960), Islam et al. (2010), Hasan (2015), Chowdhury (2018), এবং Ullah (2017) উদ্ধৃত ছিল কিন্তু যাচাই করা সম্ভব হয়নি — সেগুলো বাদ দেওয়া হয়েছে। Geertz-এর “Agricultural Involution” (1963) মূলত জাভার ভেজা-ধান চাষ নিয়ে, পাহাড়ি স্থানান্তরিত কৃষি নিয়ে নয়।
                </p>
              </div>

              {/* 2.2 Theoretical Pillars */}
              <div>
                <h3 className="font-display text-2xl font-semibold text-stone-900">
                  ২.২ তাত্ত্বিক কাঠামো (Theoretical Pillars)
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      code: "LENS 01",
                      term: "রাজনৈতিক বাস্তুবিদ্যা (Political Ecology)",
                      def: "পরিবেশগত সমস্যাকে রাজনৈতিক, অর্থনৈতিক ও সামাজিক কাঠামোর মধ্যে বিশ্লেষণ করে। বন উজাড়ের কাঠামোগত কারণ খোঁজার জন্য প্রযোজ্য।",
                    },
                    {
                      code: "LENS 02",
                      term: "আদিবাসী জ্ঞান (Indigenous Knowledge)",
                      def: "স্থানীয় জনগোষ্ঠীর প্রজন্মান্তরী অভিজ্ঞতা ও জ্ঞানকে বৈজ্ঞানিক মূল্য দেওয়া। জুম চাষের পরিবেশ-ব্যবস্থাপনা এই জ্ঞানের উপর নির্ভরশীল।",
                    },
                    {
                      code: "LENS 03",
                      term: "প্রথাগত ভূমি অধিকার (Customary Tenure)",
                      def: "আনুষ্ঠানিক ভূমি দলিল ছাড়াই মৌজা ও পাড়াভিত্তিক সম্প্রদায়ের যৌথ ভূমি ব্যবহারের ঐতিহ্যগত অধিকার।",
                    },
                    {
                      code: "LENS 04",
                      term: "টেকসই কৃষি-বাস্তুবিদ্যা (Sustainable Agroecology)",
                      def: "পরিবেশের ক্ষতি না করে স্থানীয় বীজ বৈচিত্র্য ও দীর্ঘমেয়াদে খাদ্য নিরাপত্তা নিশ্চিত করে এমন কৃষি ব্যবস্থা।",
                    },
                  ].map((item) => (
                    <div
                      key={item.code}
                      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
                    >
                      <span className="font-mono-folio text-[10px] font-semibold tracking-widest text-emerald-800">
                        {item.code}
                      </span>
                      <h4 className="mt-1 font-semibold text-stone-900">
                        {item.term}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-stone-700">
                        {item.def}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ══ CHAPTER 3 · METHODOLOGY ══ */}
            <section id="chapter3" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  CHAPTER III
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish
                    ? "Chapter 3: Research Methodology"
                    : "তৃতীয় অধ্যায়: গবেষণা পদ্ধতি"}
                </h2>
              </div>

              {/* Stratified Sampling Formula Banner */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
                <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-stone-600">
                  ৩.২ স্তরভিত্তিক দৈব নমুনা বিন্যাস (Stratified Sampling Matrix)
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { k: "৩টি জেলা", v: "রাঙ্গামাটি · খাগড়াছড়ি · বান্দরবান" },
                    { k: "× ২টি উপজেলা", v: "প্রতি জেলায় ২টি করে মোট ৬টি" },
                    { k: "× ৫০ পরিবার", v: "প্রতি উপজেলায় ৫০টি জুমিয়া পরিবার" },
                    { k: "= ৩০০ পরিবার", v: "মার্চ – আগস্ট ২০২৪ সার্ভে" },
                  ].map((cell) => (
                    <div
                      key={cell.k}
                      className="rounded-xl border border-stone-200 bg-stone-50 p-3.5"
                    >
                      <p className="font-display text-xl font-semibold text-emerald-900">
                        {cell.k}
                      </p>
                      <p className="mt-1 text-xs text-stone-600">{cell.v}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mixed Methods & Coding Grid */}
              <div className="grid gap-5 md:grid-cols-3">
                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
                  <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
                    QUANTITATIVE
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-stone-900">
                    পরিমাণগত পদ্ধতি
                  </h3>
                  <ul className="mt-3 space-y-2 pl-5 text-sm leading-relaxed text-stone-700 list-disc">
                    <li>কাঠামোগত প্রশ্নাবলী: ৩০০ জুমিয়া পরিবারের মুখোমুখি সাক্ষাৎকার।</li>
                    <li>SPSS (v.26) সফটওয়্যারে পরিসংখ্যান বিশ্লেষণ।</li>
                    <li>লিঙ্গ: ৬২% পুরুষ, ৩৮% নারী; গড় বয়স ৪২ (২৫–৬৫ বছর)।</li>
                    <li>নৃগোষ্ঠী: চাকমা ৪৫%, মারমা ২৫%, ত্রিপুরা ১৫%, তঞ্চঙ্গ্যা ১০%, অন্যান্য ৫%।</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
                  <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-teal-800">
                    QUALITATIVE &amp; FIELD
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-stone-900">
                    গুণগত ও মাঠ পরিমাপ
                  </h3>
                  <ul className="mt-3 space-y-2 pl-5 text-sm leading-relaxed text-stone-700 list-disc">
                    <li>৩০টি গভীর সাক্ষাৎকার (স্থানীয় নেতা, প্রবীণ জুমিয়া, কৃষি কর্মকর্তা)।</li>
                    <li>৯টি FGD (প্রতি জেলায় ৩টি; প্রতি দলে ৮–১০ জন)।</li>
                    <li>১৫টি জুম ক্ষেত পরিদর্শন; pin-erosion পদ্ধতিতে মাটি ক্ষয় পরিমাপ।</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
                  <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-amber-800">
                    ANONYMITY &amp; ETHICS
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-stone-900">
                    অনামী কোডিং ও নৈতিকতা
                  </h3>
                  <div className="mt-3 space-y-1.5 rounded-xl border border-stone-200 bg-stone-50 p-3 font-mono-folio text-xs text-stone-800">
                    <p>R-০১ → চাকমা, রাঙ্গামাটি</p>
                    <p>K-১৪ → মারমা, খাগড়াছড়ি</p>
                    <p>B-২৩ → ম্রো, বান্দরবান</p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-stone-600">
                    মৌখিক সম্মতি গ্রহণ, নাম-গ্রামের গোপনীয়তা রক্ষা এবং যেকোনো সময় সাক্ষাৎকার প্রত্যাহারের পূর্ণ স্বাধীনতা নিশ্চিত করা হয়েছে।
                  </p>
                </div>
              </div>
            </section>

            {/* ══ CHAPTER 4 · EMPIRICAL DATA & CHARTS ══ */}
            <section id="chapter4" className="scroll-mt-24 space-y-10">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  CHAPTER IV · EMPIRICAL OBSERVATORY
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish
                    ? "Chapter 4: Data Analysis & Findings"
                    : "চতুর্থ অধ্যায়: তথ্য ও বিশ্লেষণ"}
                </h2>
              </div>

              {/* 3 Key Stat Plates */}
              <div className="grid gap-5 lg:grid-cols-3">
                {cardData.map((item) => (
                  <div
                    key={item.folio}
                    className={`flex flex-col justify-between rounded-2xl border p-6 ${item.tone}`}
                  >
                    <div>
                      <p
                        className={`font-mono-folio text-[10px] font-semibold uppercase tracking-widest ${item.accent}`}
                      >
                        {item.folio}
                      </p>
                      <p className="font-display mt-3 text-4xl font-semibold">
                        {item.value}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed">
                        {item.label}
                      </p>
                    </div>
                    <p
                      className={`mt-5 border-t pt-3 font-mono-folio text-[11px] ${item.muted}`}
                    >
                      {item.source}
                    </p>
                  </div>
                ))}
              </div>

              {/* Charts Row 1: Forest Trend & Soil Erosion */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Chart 1 */}
                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-folio text-[11px] font-semibold text-amber-800">
                      FIG. 4.1 · ILLUSTRATIVE
                    </span>
                    <span className="rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 font-mono-folio text-[10px] font-semibold text-amber-950">
                      Unverified Series
                    </span>
                  </div>
                  <h3 className="font-display mt-1.5 text-xl font-semibold text-stone-900">
                    বন হ্রাসের প্রবণতা (উদাহরণমূলক)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    সতর্কতা: “Gain et al., 2017” শনাক্ত করা যায়নি। চূড়ান্ত থিসিসে ব্যবহারের আগে Bangladesh Forest Inventory-এর যাচাইকৃত উপাত্ত দিয়ে প্রতিস্থাপন করুন।
                  </p>
                  <div className="mt-5 h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={forestData}>
                        <defs>
                          <linearGradient id="lossFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
                            <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" />
                        <XAxis dataKey="year" tick={{ fill: "#57534e", fontSize: 12 }} />
                        <YAxis unit="%" tick={{ fill: "#57534e", fontSize: 12 }} />
                        <Tooltip
                          contentStyle={tooltipStyle}
                          formatter={(v) => [`${v}%`, "বন হ্রাসের হার"]}
                        />
                        <Area
                          type="monotone"
                          dataKey="loss"
                          stroke="#059669"
                          strokeWidth={2.5}
                          fill="url(#lossFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 2 */}
                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                      FIG. 4.2 · PRIMARY FIELD DATA
                    </span>
                    <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 font-mono-folio text-[10px] font-semibold text-emerald-900">
                      n = 15 Plots (2024)
                    </span>
                  </div>
                  <h3 className="font-display mt-1.5 text-xl font-semibold text-stone-900">
                    জেলা অনুযায়ী গড় মাটি ক্ষয় (টন/হেক্টর)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    উৎস: গবেষকের প্রাথমিক মাঠ পরিমাপ (pin-erosion method), ১৫টি জুম প্লট, ২০২৪।
                  </p>
                  <div className="mt-5 h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={soilErosion} maxBarSize={44}>
                        <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: "#44403c", fontSize: 12 }} />
                        <YAxis unit=" t" tick={{ fill: "#57534e", fontSize: 12 }} />
                        <Tooltip
                          contentStyle={tooltipStyle}
                          formatter={(v) => [`${v} টন/হেক্টর`, "গড় মাটি ক্ষয়"]}
                        />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                          {soilErosion.map((entry) => (
                            <Cell key={entry.name} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Charts Row 2: Biodiversity & Cultivation Breakdown */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Chart 3 */}
                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
                  <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                    FIG. 4.3 · HOUSEHOLD SURVEY (n = 300)
                  </span>
                  <h3 className="font-display mt-1 text-xl font-semibold text-stone-900">
                    জীববৈচিত্র্যে অনুভূত প্রভাবের স্তর
                  </h3>
                  <div className="mt-4 grid items-center gap-4 sm:grid-cols-[180px_1fr]">
                    <div className="h-[180px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={biodiversity}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius={48}
                            outerRadius={78}
                            paddingAngle={3}
                          >
                            {biodiversity.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(v) => `${v}%`}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <ul className="space-y-2.5 text-sm">
                      {biodiversity.map((b) => (
                        <li
                          key={b.name}
                          className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2"
                        >
                          <span className="flex items-center gap-2.5 text-stone-800">
                            <span
                              className="h-3 w-3 rounded-xs"
                              style={{ backgroundColor: b.color }}
                            />
                            {b.name}
                          </span>
                          <span className="font-mono-folio font-semibold text-stone-900">
                            {b.value}%
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Chart 4 */}
                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
                  <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                    FIG. 4.4 · HOUSEHOLD SURVEY (n = 300)
                  </span>
                  <h3 className="font-display mt-1 text-xl font-semibold text-stone-900">
                    বর্তমান চাষ পদ্ধতির অনুপাত
                  </h3>
                  <div className="mt-4 grid items-center gap-4 sm:grid-cols-[180px_1fr]">
                    <div className="h-[180px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={cultivationBreakdown}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius={48}
                            outerRadius={78}
                            paddingAngle={3}
                          >
                            {cultivationBreakdown.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(v) => `${v}%`}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <ul className="space-y-2 text-sm">
                      {cultivationBreakdown.map((c) => (
                        <li
                          key={c.name}
                          className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-1.5"
                        >
                          <span className="flex items-center gap-2.5 text-stone-800">
                            <span
                              className="h-3 w-3 shrink-0 rounded-xs"
                              style={{ backgroundColor: c.color }}
                            />
                            <span className="truncate">{c.name}</span>
                          </span>
                          <span className="font-mono-folio font-semibold text-stone-900">
                            {c.value}%
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 4.2 Ethnographic Field Voices */}
              <div>
                <h3 className="font-display text-2xl font-semibold text-stone-900">
                  ৪.২ গুণগত বিশ্লেষণ: মাঠপর্যায়ের কণ্ঠস্বর
                </h3>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {[
                    {
                      theme: "অতীতের জ্ঞান বনাম বর্তমানের সংকট",
                      quote:
                        "আমার দাদা বলতেন — জমি দিত মা পৃথিবী, আমরা শুধু ভাড়াটে। এখন তো জমি কেড়ে নিচ্ছি মায়ের কাছ থেকে!",
                      code: "B-১১ · মারমা কৃষক, বান্দরবান",
                    },
                    {
                      theme: "ভূমি বঞ্চনা ও কাঠামোগত চাপ",
                      quote:
                        "কাপ্তাই বাঁধে আমার দাদার জমি ডুবে গেছে। সেই থেকে পাহাড়ে উঠলাম। এখন পাহাড়েও জায়গা নেই।",
                      code: "R-০৫ · চাকমা কৃষক, রাঙ্গামাটি",
                    },
                    {
                      theme: "রাষ্ট্রীয় কৃষি সহায়তার অভাব",
                      quote:
                        "কোনো কৃষি অফিসার দশ বছরে একবারও আসেননি। শুধু পুলিশ আসে — বন কাটার অভিযোগে।",
                      code: "K-০৮ · চাকমা নেতা, খাগড়াছড়ি",
                    },
                    {
                      theme: "বিকল্পের আকাঙ্ক্ষা ও বাজার বাধা",
                      quote:
                        "আমরা চাই কফি চাষ শিখতে — কিন্তু কে শেখাবে? কোথায় বাজার? কোথায় বীজ?",
                      code: "R-১৯ · ত্রিপুরা নারী কৃষক, রাঙ্গামাটি",
                    },
                  ].map((item) => (
                    <figure
                      key={item.code}
                      className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                          {item.theme}
                        </p>
                        <blockquote className="font-display mt-3 text-[17px] italic leading-relaxed text-stone-900">
                          “{item.quote}”
                        </blockquote>
                      </div>
                      <figcaption className="mt-4 border-t border-stone-200 pt-3 font-mono-folio text-xs text-stone-600">
                        — {item.code}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            {/* ══ PHOTOGRAPHIC PLATES ══ */}
            <section id="hilltracts" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  VISUAL ARCHIVE · PLATES I–III
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish
                    ? "Photo Essay: Landscapes of Transition"
                    : "আলোকচিত্র রচনা: পার্বত্য চট্টগ্রাম"}
                </h2>
                <p className="mt-2 text-stone-600">
                  জুম চাষ, কাপ্তাই জলাধার ও ঢালু ভূমির রূপান্তর সম্পর্কিত প্রতিনিধিত্বমূলক চিত্র।
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                {hillsImages.map((image, idx) => (
                  <figure
                    key={image.plate}
                    className={`group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs ${
                      idx === 0 ? "lg:col-span-12" : "lg:col-span-6"
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden ${
                        idx === 0 ? "h-72 sm:h-96" : "h-64"
                      }`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md bg-emerald-950/90 px-2.5 py-1 font-mono-folio text-[10px] font-semibold text-white">
                        <span className="text-amber-300">{image.plate}</span>
                        <span>·</span>
                        <span>{image.location}</span>
                      </div>
                    </div>
                    <figcaption className="p-5 text-sm leading-relaxed text-stone-700">
                      {image.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="font-mono-folio text-xs text-stone-600">
                * প্রতিনিধিত্বমূলক চিত্র। মাঠ পর্যায়ের মূল আলোকচিত্র থিসিস অ্যাপেন্ডিক্সে সংযুক্ত।
              </p>
            </section>

            {/* ══ CHAPTER 5 · POLICY BLUEPRINT & CONCLUSION ══ */}
            <section id="chapter5" className="scroll-mt-24 space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  CHAPTER V · POLICY &amp; SYNTHESIS
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
                  {isEnglish
                    ? "Chapter 5: Recommendations & Conclusion"
                    : "পঞ্চম অধ্যায়: সুপারিশমালা ও উপসংহার"}
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    n: "01",
                    title: "কাঠামোগত ভূমি নিষ্পত্তি",
                    body: "ভূমি কমিশনের কার্যকর বাস্তবায়ন, কাপ্তাই বাঁধ-বাস্তুচ্যুতদের পুনর্বাসন এবং প্রথাগত ভূমি অধিকারের আইনি স্বীকৃতি ছাড়া কৃষি সংস্কার টেকসই হবে না।",
                  },
                  {
                    n: "02",
                    title: "জুম্ম-কেন্দ্রিক কৃষি বিকল্প",
                    body: "মিশ্র ফলবাগান, ছায়ানির্ভর কফি, মসলা ও বাঁশ চাষ — কেবল জুম্ম সম্প্রদায় পরিকল্পনার পূর্ণ অংশীদার হলেই কার্যকর।",
                  },
                  {
                    n: "03",
                    title: "পতিত চক্র প্রণোদনা (PES)",
                    body: "৮–১০ বছরের দীর্ঘ পতিত চক্র ও বন পুনর্জন্ম বজায় রাখতে জুমিয়া পরিবারগুলোর জন্য ইকোসিস্টেম সার্ভিস আর্থিক সহায়তা।",
                  },
                  {
                    n: "04",
                    title: "প্রযুক্তি ও ন্যায্য বাজার সংযোগ",
                    body: "স্থানীয় উপযোগী উন্নত বীজ, জৈব সার প্রশিক্ষণ এবং মধ্যস্বত্বভোগী এড়াতে সরাসরি বাজার সংযোগ।",
                  },
                  {
                    n: "05",
                    title: "আদিবাসী পরিবেশ-জ্ঞান সংরক্ষণ",
                    body: "বীজ সংরক্ষণ, ঢাল ব্যবস্থাপনা ও অগ্নি-নিয়ন্ত্রণে জুম্ম সম্প্রদায়ের প্রজন্মান্তরী জ্ঞানকে নীতিনির্ধারণে অন্তর্ভুক্ত করা।",
                  },
                  {
                    n: "06",
                    title: "অংশগ্রহণমূলক GIS পর্যবেক্ষণ",
                    body: "বন বিভাগ, আঞ্চলিক পরিষদ ও মৌজা হেডম্যানদের সমন্বয়ে স্বচ্ছ ও অংশগ্রহণমূলক ভূমি-আচ্ছাদন ম্যাপিং।",
                  },
                ].map((rec) => (
                  <div
                    key={rec.n}
                    className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
                  >
                    <span className="font-mono-folio text-xs font-bold text-emerald-800">
                      POLICY {rec.n}
                    </span>
                    <h3 className="font-display mt-2 text-lg font-semibold text-stone-900">
                      {rec.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      {rec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Concluding Synthesis */}
              <div className="topo-pattern rounded-2xl border border-emerald-900 bg-emerald-950 p-7 text-white sm:p-9">
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-amber-300">
                  ৫.২ উপসংহার (Concluding Synthesis)
                </p>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-emerald-50 sm:text-lg">
                  <p>
                    জুম চাষ বাংলাদেশের পার্বত্য অঞ্চলের একটি প্রাচীন ও সাংস্কৃতিকভাবে গুরুত্বপূর্ণ ঐতিহ্য। এটিকে কেবল “পরিবেশ সমস্যার কারণ” হিসেবে দেখা সমস্যার গভীর কাঠামোগত কারণগুলো আড়াল করে।
                  </p>
                  <p>
                    এই গবেষণা দেখায় যে পতিত চক্রের সংকোচন মূলত কাপ্তাই বাঁধে জমি হারানো, রিজার্ভ ফরেস্ট ঘোষণায় চাষের এলাকা সংকুচিত হওয়া এবং ভূমি বঞ্চনার মতো কাঠামোগত শক্তির ফল। রাজনৈতিক বাস্তুবিদ্যার দৃষ্টিকোণ এই জটিলতা বুঝতে অপরিহার্য।
                  </p>
                  <p className="font-display text-xl font-semibold text-white">
                    টেকসই সমাধান তখনই সম্ভব যখন জুম্ম সম্প্রদায় কেবল নীতির বিষয় নয়, নীতিনির্ধারণের সমান অংশীদার হবে।
                  </p>
                </div>
              </div>
            </section>

            {/* ══ REFERENCES & APPENDIX ══ */}
            <section id="references" className="scroll-mt-24 space-y-8">
              <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-2xs sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-4">
                  <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
                    নির্বাচিত তথ্যসূত্র (Selected References)
                  </h2>
                  <Link
                    href="/research/17-bibliography"
                    className="font-mono-folio text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:underline"
                  >
                    {isEnglish ? "Master Bibliography →" : "পূর্ণাঙ্গ গ্রন্থপঞ্জি →"}
                  </Link>
                </div>

                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950">
                  ⚠ এই তালিকা চূড়ান্ত নয়। প্রতিটি রেফারেন্স বিশ্ববিদ্যালয় গ্রন্থাগার বা Google Scholar-এ যাচাই করুন। অযাচাইকৃত রেফারেন্স বাদ দেওয়া হয়েছে।
                </div>

                <ol className="mt-6 space-y-3.5 text-sm leading-relaxed text-stone-700">
                  {[
                    "Bangladesh Bureau of Statistics (BBS). (2024). Highlights on Chittagong Hill Tracts of Bangladesh, 2022. Statistics and Informatics Division, Ministry of Planning.",
                    "Bangladesh Bureau of Statistics (BBS). (2023). Population and Housing Census 2022: National Report, Volume I & District Reports (Rangamati, Bandarban, Khagrachhari).",
                    "Government of Bangladesh. (1900; consolidated text). The Chittagong Hill-tracts Regulation, 1900 (Regulation I of 1900), dated 17 January 1900.",
                    "Government of Bangladesh & PCJSS. (1997, 2 December). Chittagong Hill Tracts Accord (72 provisions: Parts A–D) & CHT Regional Council Act, 1998 (Act No. 12 of 1998).",
                    "Kabir, M. H., Karim, R., & Alam, M. M. (2025). Demographic transitions in the Chittagong Hill Tracts: Implications for environmental degradation and human security. BIISS Journal, 46(3), 339–363.",
                    "Chakma, M., Hayat, U., Meng, J., & Hassan, M. A. (2023). An assessment of landscape and land use/cover change in the Chittagong Hill Tracts, Bangladesh. Land, 12(8), 1610.",
                    "Parveen, S., & Faisal, I. M. (2002). People versus power: The geopolitics of Kaptai Dam in Bangladesh. International Journal of Water Resources Development, 18(1), 197–208.",
                    "Borggaard, O. K., Gafur, A., & Petersen, L. (2003). Sustainability appraisal of shifting cultivation in the Chittagong Hill Tracts of Bangladesh. Ambio, 32(2), 118–123.",
                    "Saha, P. S., & Dewan, J. (2026, 7 August). Century-old jhum cultivation in crisis. Prothom Alo.",
                    "Rahaman, S. (2026, 24 November). Jhum cultivation shrinks 19% in CHT over 5 years, raising food insecurity risks. The Business Standard.",
                    "Tayeb, T. (2026, 2 December) & CU Correspondent (2026, 28 November). CHT peace accord implementation assessments (Government 65/72 vs. PCJSS ~two-thirds incomplete). The Daily Star.",
                    "Observer Online Report. (2026, 2 December). CHT Land Commission fails to settle a single case in 27 years (22,468 petitions pending). The Daily Observer.",
                    "Adnan, S. & Dastidar, R. (2011). Alienation of the Lands of Indigenous Peoples in the Chittagong Hill Tracts of Bangladesh. Chittagong Hill Tracts Commission.",
                    "Conklin, H.C. (1957). Hanunoo Agriculture: A Report on an Integral System of Shifting Cultivation in the Philippines. FAO Forestry Development Paper No. 12.",
                    "Fox, J., Castella, J.-C., & Ziegler, A.D. (2014). Swidden, rubber and carbon. Global Environmental Change, 29, 318–326.",
                    "Matisoff, J. A. (2013). Re-examining the genetic position of Jingpho: Putting flesh on the bones of the Jingpho/Luish relationship. Linguistics of the Tibeto-Burman Area, 36(2), 15–92.",
                    "Lambin, E.F., Turner, B.L., Geist, H.J., et al. (2001). The causes of land-use and land-cover change. Global Environmental Change, 11(4), 261–269.",
                    "Mertz, O., Padoch, C., Fox, J., et al. (2009). Swidden change in Southeast Asia. Human Ecology, 37(3), 259–264.",
                    "Roy, R. C. K. (2000). Land Rights of the Indigenous Peoples of the Chittagong Hill Tracts, Bangladesh. Copenhagen: IWGIA.",
                    "Scott, J.C. (2009). The Art of Not Being Governed. Yale University Press.",
                  ].map((ref, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono-folio pt-0.5 text-xs font-semibold text-emerald-800">
                        [{String(i + 1).padStart(2, "0")}]
                      </span>
                      <span>{ref}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Appendix Dossier */}
              <div className="rounded-2xl border border-stone-200 bg-stone-100/80 p-7 sm:p-9">
                <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-600">
                  THESIS APPENDICES
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold text-stone-900">
                  পরিশিষ্ট তালিকা
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["ক", "প্রশ্নাবলীর নমুনা (কাঠামোগত সার্ভে, ২০২৪)"],
                    ["খ", "গভীর সাক্ষাৎকারের গাইডলাইন (IDI Protocol)"],
                    ["গ", "FGD গাইডলাইন ও অংশগ্রহণকারীদের কোড তালিকা"],
                    ["ঘ", "মাঠ পর্যায়ের আলোকচিত্র (অংশগ্রহণকারীদের সম্মতিসহ)"],
                    ["ঙ", "SPSS আউটপুট — পরিসংখ্যান সারণি"],
                    ["চ", "নমুনা মাঠ পর্যবেক্ষণ নোটশিট (pin-erosion পদ্ধতি)"],
                  ].map(([letter, text]) => (
                    <div
                      key={letter}
                      className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-900 font-semibold text-white">
                        {letter}
                      </span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      <Footer language={language} />
    </div>
  );
}
