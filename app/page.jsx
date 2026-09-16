"use client";

import { useState, useEffect, useRef } from "react";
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

const forestData = [
  { year: "২০০০", loss: 15 },
  { year: "২০০৫", loss: 22 },
  { year: "২০১০", loss: 28 },
  { year: "২০১৫", loss: 34 },
  { year: "২০২০", loss: 42 },
];

const soilErosion = [
  { name: "রাঙ্গামাটি", value: 35 },
  { name: "খাগড়াছড়ি", value: 28 },
  { name: "বান্দরবান", value: 37 },
];

const biodiversity = [
  { name: "উচ্চ", value: 10 },
  { name: "মধ্যম", value: 30 },
  { name: "নিম্ন", value: 60 },
];

const cultivationBreakdown = [
  { name: "পুরানো জুম", value: 40 },
  { name: "নতুন জুম", value: 35 },
  { name: "ফলদায়ী মিশ্র বাগান", value: 15 },
  { name: "অন্যান্য বিকল্প", value: 10 },
];

const hillsImages = [
  {
    src: "/placeholder.jpg",
    alt: "পার্বত্য চট্টগ্রামে জুম চাষের দৃশ্য",
    caption: "রাঙ্গামাটি অঞ্চলের জুম চাষের একটি প্রাকৃতিক ছবি",
  },
  {
    src: "/placeholder-user.jpg",
    alt: "পার্বত্য চট্টগ্রামে পাহাড়ি চাষের দৃশ্য",
    caption: "খাগড়াছড়ির পাহাড়ে জুম চাষের চিত্র",
  },
  {
    src: "/placeholder-logo.png",
    alt: "বান্দরবানের পরিবেশ ও চাষের দৃশ্য",
    caption: "বান্দরবানের চাষ-পরিবেশ সম্পর্কিত দৃশ্য",
  },
];

const highlights = [
  {
    title: "পটভূমি",
    description: "জুম চাষের ঐতিহাসিক ও সামাজিক প্রেক্ষাপট বিশ্লেষণ।",
  },
  {
    title: "গবেষণা উদ্দেশ্য",
    description: "পরিবেশ ও টেকসই বিকল্প নির্ধারণের ওপর জোর।",
  },
  {
    title: "নীতি প্রস্তুতি",
    description: "স্থানীয় সম্পদ ও নীতিগত সুপারিশের রূপরেখা।",
  },
];

const cardData = [
  {
    value: "৬০%",
    label: "বন ভাঙনের হ্রাস",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    value: "১৮.৫",
    label: "মাটি ক্ষয় (টন/হেক্টর)",
    color: "from-sky-500 to-cyan-500",
  },
  {
    value: "২৭%",
    label: "বিকল্প সম্পর্কে আগ্রহ",
    color: "from-violet-500 to-fuchsia-500",
  },
];

export default function Page() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [language, setLanguage] = useState("bn");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const isEnglish = language === "en";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["abstract", "chapter1", "chapter2", "chapter3", "chapter4", "jhum", "politics", "hilltracts", "chapter5"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection("#" + entry.target.id);
          }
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

  const navLinks = [
    { href: "#abstract", bn: "সারসংক্ষেপ", en: "Abstract" },
    { href: "#chapter1", bn: "অধ্যায় ১", en: "Chapter 1" },
    { href: "#chapter2", bn: "অধ্যায় ২", en: "Chapter 2" },
    { href: "#chapter3", bn: "অধ্যায় ৩", en: "Chapter 3" },
    { href: "#chapter4", bn: "অধ্যায় ৪", en: "Chapter 4" },
    { href: "#jhum", bn: "জুম চাষ পরিচিতি", en: "Jhum Cultivation" },
    { href: "#politics", bn: "রাজনৈতিক প্রেক্ষাপট", en: "Political Context" },
    { href: "#hilltracts", bn: "হিল ট্র্যাকস ছবি", en: "Hill Tracts Images" },
    { href: "#chapter5", bn: "অধ্যায় ৫", en: "Chapter 5" },
    { href: "/rangamati", bn: "রাঙ্গামাটি", en: "Rangamati" },
    { href: "/khagrachhari", bn: "খাগড়াছড়ি", en: "Khagrachhari" },
    { href: "/bandarban", bn: "বান্দরবান", en: "Bandarban" },
  ];

  const hero = {
    title: isEnglish
      ? "An in-depth analysis and sustainable roadmap"
      : "একটি গভীরতর বিশ্লেষণ ও টেকসই উন্নয়নের রূপরেখা",
    subtitle1: isEnglish
      ? "This thesis website explores the environmental impact, climate change, and sustainable alternatives to shifting cultivation in Bangladesh' Hill Tracts."
      : "বাংলাদেশের পার্বত্য চট্টগ্রামের জুম চাষ পদ্ধতির পরিবেশগত প্রভাব, জলবায়ু পরিবর্তন এবং টেকসই বিকল্প প্রযুক্তি নিয়ে এটি একটি সম্পূর্ণ থিসিস ওয়েবসাইট।",
    subtitle2: isEnglish
      ? "The study focuses on local livelihoods, forest conservation, forest department policies, and sustainable hill resource management."
      : "অধ্যয়নটি স্থানীয় জনগোষ্ঠীর জীবনধারা, বনভূমি সংরক্ষণ, বন বিভাগের নীতিমালা এবং পাহাড়ি সম্পদের টেকসই ব্যবস্থাপনার ওপর নিবদ্ধ।",
    buttonPrimary: isEnglish ? "View Abstract" : "সারসংক্ষেপ দেখুন",
    buttonSecondary: isEnglish ? "Start Chapter 1" : "অধ্যায় ১ শুরু করুন",
    siteName: isEnglish
      ? "Hill Tracts Environment Thesis"
      : "হিল ট্র্যাক পরিবেশ থিসিস",
    siteDescription: isEnglish
      ? "Forest, hill, and jhum cultivation analysis"
      : "পাহাড়, বন ও জুম চাষের বিশ্লেষণ",
  };

  const text = {
    siteTitle: hero.siteName,
    siteDescription: hero.siteDescription,
    researchTitle: isEnglish ? "Research Title" : "গবেষণা শিরোনাম",
    researcherLabel: isEnglish ? "Researcher" : "গবেষক",
    departmentLabel: isEnglish
      ? "Department / Institution"
      : "বিভাগ / প্রতিষ্ঠান",
    supervisorLabel: isEnglish ? "Supervisor" : "তত্ত্বাবধায়ক",
    dateLabel: isEnglish ? "Date" : "তারিখ",
    abstractLabel: isEnglish ? "Abstract" : "সারসংক্ষেপ",
    abstractSectionTitle: isEnglish
      ? "Thesis Summary"
      : "থিসিস সংক্ষিপ্ত বিবরণ",
    jhumTitle: isEnglish ? "Jhum Cultivation Overview" : "জুম চাষ পরিচিতি",
    jhumDescription: isEnglish
      ? "Traditional shifting cultivation in the Hill Tracts, its stages, and social context."
      : "পার্বত্য চট্টগ্রামে প্রচলিত ঝুম বা জুম চাষের পদ্ধতি, ধাপ এবং সামাজিক প্রেক্ষাপট।",
    districtSectionTitle: isEnglish
      ? "Three Hill Tracts Districts"
      : "পার্বত্য চট্টগ্রামের ৩ জেলা",
    chapter1Title: isEnglish
      ? "Chapter 1: Introduction"
      : "প্রথম অধ্যায়: ভূমিকা",
    chapter2Title: isEnglish
      ? "Chapter 2: Literature Review"
      : "দ্বিতীয় অধ্যায়: সাহিত্য পর্যালোচনা",
    chapter3Title: isEnglish
      ? "Chapter 3: Research Methodology"
      : "তৃতীয় অধ্যায়: গবেষণা পদ্ধতি",
    chapter4Title: isEnglish
      ? "Chapter 4: Data and Analysis"
      : "চতুর্থ অধ্যায়: তথ্য ও বিশ্লেষণ",
    hillTractsTitle: isEnglish
      ? "Hill Tracts Images"
      : "হিল ট্র্যাকস চিত্রসমূহ",
    chapter5Title: isEnglish
      ? "Chapter 5: Recommendations and Conclusion"
      : "পঞ্চম অধ্যায়: সুপারিশমালা ও উপসংহার",
    referencesTitle: isEnglish ? "References" : "রেফারেন্স",
    appendixTitle: isEnglish ? "Appendix" : "পরিশিষ্ট",
    footerText: isEnglish
      ? "© 2025 Bangladesh Jhum Cultivation Research Website"
      : "© ২০২৫ বাংলাদেশে জুম চাষ গবেষণা ওয়েবসাইট",
  };

  return (
    <main className="bg-slate-100 text-slate-900">
      {/* ── Premium Navbar ── */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? "bg-white/80 backdrop-blur-2xl shadow-lg shadow-emerald-900/5 border-b border-emerald-100/60"
            : "bg-white/50 backdrop-blur-md border-b border-transparent"
        }`}
      >
        {/* Animated gradient accent line at top */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 opacity-90" />

        <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 transition-all duration-500 ${
          scrolled ? "py-1.5" : "py-2"
        }`}>
          {/* ── Logo ── */}
          <a
            href="#intro"
            className="group flex items-center gap-3 text-emerald-900 transition-transform duration-300 hover:scale-[1.02]"
            aria-label={isEnglish ? "Go to top" : "উপরে যান"}
          >
            <div className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold shadow-lg shadow-emerald-500/25 transition-all duration-500 group-hover:shadow-emerald-500/40 group-hover:from-emerald-400 group-hover:to-teal-500 ${
              scrolled ? "h-9 w-9 text-sm" : "h-11 w-11 text-base"
            }`}>
              জ
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/20 to-transparent" />
            </div>
            <div className="hidden sm:block">
              <p className={`font-bold tracking-tight bg-gradient-to-r from-emerald-800 to-teal-700 bg-clip-text text-transparent transition-all duration-500 ${
                scrolled ? "text-sm" : "text-[15px]"
              }`}>
                {isEnglish ? "Hill Tracts Thesis" : "হিল ট্র্যাক থিসিস"}
              </p>
              <p className={`text-emerald-600/70 transition-all duration-500 overflow-hidden ${
                scrolled ? "text-[10px] max-h-0 opacity-0" : "text-xs max-h-5 opacity-100"
              }`}>
                {isEnglish ? "Environment & Sustainability" : "পরিবেশ ও টেকসই উন্নয়ন"}
              </p>
            </div>
          </a>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden lg:flex items-center" aria-label={isEnglish ? "Main navigation" : "প্রধান ন্যাভিগেশন"}>
            <div className="flex items-center gap-1 rounded-full bg-slate-100/80 px-1.5 py-1 border border-slate-200/60">
              
              {/* Abstract */}
              <a
                href="#abstract"
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 ${
                  activeSection === "#abstract"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-white/80"
                }`}
              >
                {isEnglish ? "Abstract" : "সারসংক্ষেপ"}
              </a>

              {/* Jhum Cultivation */}
              <a
                href="#jhum"
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 ${
                  activeSection === "#jhum"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-white/80"
                }`}
              >
                {isEnglish ? "Jhum Cultivation" : "জুম চাষ"}
              </a>

              {/* Politics */}
              <a
                href="#politics"
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 ${
                  activeSection === "#politics"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-white/80"
                }`}
              >
                {isEnglish ? "Politics" : "রাজনীতি"}
              </a>

              {/* Districts Dropdown */}
              <div className="group relative">
                <button
                  type="button"
                  className={`flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 text-slate-600 hover:text-emerald-700 hover:bg-white/80`}
                >
                  {isEnglish ? "Districts" : "জেলাসমূহ"}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:rotate-180">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute left-1/2 top-full mt-2 w-48 -translate-x-1/2 rounded-2xl border border-emerald-100/60 bg-white/95 p-2 opacity-0 shadow-xl shadow-emerald-900/5 backdrop-blur-xl transition-all duration-300 invisible group-hover:visible group-hover:opacity-100 group-hover:-translate-y-1 z-50">
                  <Link href="/rangamati" className="block rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200 text-slate-600 hover:bg-slate-50 hover:text-emerald-600">
                    {isEnglish ? "Rangamati" : "রাঙ্গামাটি"}
                  </Link>
                  <Link href="/khagrachhari" className="block rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200 text-slate-600 hover:bg-slate-50 hover:text-emerald-600">
                    {isEnglish ? "Khagrachhari" : "খাগড়াছড়ি"}
                  </Link>
                  <Link href="/bandarban" className="block rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200 text-slate-600 hover:bg-slate-50 hover:text-emerald-600">
                    {isEnglish ? "Bandarban" : "বান্দরবান"}
                  </Link>
                </div>
              </div>

              {/* Chapters Dropdown */}
              <div className="group relative">
                <button
                  type="button"
                  className={`flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 ${
                    ["#chapter1", "#chapter2", "#chapter3", "#chapter4", "#chapter5"].includes(activeSection)
                      ? "bg-emerald-100/80 text-emerald-800"
                      : "text-slate-600 hover:text-emerald-700 hover:bg-white/80"
                  }`}
                >
                  {isEnglish ? "Chapters" : "অধ্যায়সমূহ"}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:rotate-180">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute left-1/2 top-full mt-2 w-48 -translate-x-1/2 rounded-2xl border border-emerald-100/60 bg-white/95 p-2 opacity-0 shadow-xl shadow-emerald-900/5 backdrop-blur-xl transition-all duration-300 invisible group-hover:visible group-hover:opacity-100 group-hover:-translate-y-1 z-50">
                  {navLinks.filter(l => l.href.startsWith("#chapter")).map((link) => {
                    const isActive = activeSection === link.href;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        className={`block rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "text-slate-600 hover:bg-slate-50 hover:text-emerald-600"
                        }`}
                      >
                        {isEnglish ? link.en : link.bn}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Gallery */}
              <a
                href="#hilltracts"
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 ${
                  activeSection === "#hilltracts"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-white/80"
                }`}
              >
                {isEnglish ? "Gallery" : "গ্যালারি"}
              </a>

            </div>
          </nav>

          {/* ── Right Actions ── */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              className="group relative overflow-hidden rounded-full border border-emerald-200/60 bg-emerald-50/50 px-4 py-2 text-xs font-semibold text-emerald-700 transition-all duration-300 hover:bg-emerald-100/80 hover:border-emerald-300/60 hover:shadow-sm"
              onClick={() => setLanguage(isEnglish ? "bn" : "en")}
              aria-label={isEnglish ? "Switch to Bengali" : "Switch to English"}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:rotate-180">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {isEnglish ? "বাংলা" : "English"}
              </span>
            </button>

            {/* Full Thesis CTA */}
            <a
              href="#chapter5"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:shadow-emerald-500/40 hover:from-emerald-500 hover:to-teal-400 hover:scale-[1.03] active:scale-[0.98]"
            >
              {isEnglish ? "Full Thesis" : "সম্পূর্ণ থিসিস"}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V8H8" />
              </svg>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/60 bg-white/70 text-slate-600 transition-all duration-300 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 lg:hidden"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-expanded={mobileNavOpen}
              aria-label={isEnglish ? "Toggle menu" : "মেনু টগল করুন"}
            >
              <div className="flex flex-col items-center justify-center gap-[5px] w-5">
                <span className={`block h-[2px] w-full rounded-full bg-current transition-all duration-300 origin-center ${
                  mobileNavOpen ? "rotate-45 translate-y-[7px]" : ""
                }`} />
                <span className={`block h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
                  mobileNavOpen ? "opacity-0 scale-0" : "opacity-100"
                }`} />
                <span className={`block h-[2px] w-full rounded-full bg-current transition-all duration-300 origin-center ${
                  mobileNavOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`} />
              </div>
            </button>
          </div>
        </div>

        {/* ── Mobile Navigation Drawer ── */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
            mobileNavOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-emerald-100/60 bg-gradient-to-b from-white/95 to-emerald-50/30 backdrop-blur-2xl">
            <nav className="mx-auto max-w-7xl px-4 py-4" aria-label={isEnglish ? "Mobile navigation" : "মোবাইল ন্যাভিগেশন"}>
              <div className="grid gap-1">
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileNavOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                          : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                      }`}
                      style={{ transitionDelay: mobileNavOpen ? `${index * 40}ms` : "0ms" }}
                    >
                      <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                        isActive ? "bg-white/25 text-white" : "bg-emerald-100/60 text-emerald-600"
                      }`}>
                        {index + 1}
                      </span>
                      {isEnglish ? link.en : link.bn}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-emerald-100/40">
                <a
                  href="#chapter5"
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:shadow-emerald-500/40"
                >
                  {isEnglish ? "View Full Thesis" : "সম্পূর্ণ থিসিস দেখুন"}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17l9.2-9.2M17 17V8H8" />
                  </svg>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#021f15] text-white">
        {/* Ambient premium background gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_40%)]" />
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] items-center">
            {/* Left Content */}
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-sm shadow-inner shadow-emerald-500/10">
                {isEnglish
                  ? "Jhum Cultivation & Environmental Crisis"
                  : "জুম চাষ ও পরিবেশ বিপর্যয়"}
              </span>
              <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.15]">
                {hero.title}
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-emerald-50/70 sm:text-xl">
                {hero.subtitle1}
              </p>
              <p className="mt-6 text-lg leading-relaxed text-emerald-50/70 sm:text-xl">
                {hero.subtitle2}
              </p>
              
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="#abstract"
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] transition-all duration-300 hover:scale-105 hover:bg-emerald-400 hover:shadow-[0_0_60px_-15px_rgba(16,185,129,0.7)]"
                >
                  <span className="relative z-10">{hero.buttonPrimary}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-400/0 via-teal-400/30 to-teal-400/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>
                <a
                  href="#chapter1"
                  className="inline-flex items-center justify-center rounded-full border border-emerald-200/20 bg-emerald-900/20 px-8 py-3.5 text-sm font-semibold text-emerald-50 backdrop-blur-md transition-all duration-300 hover:bg-emerald-800/40 hover:border-emerald-200/40"
                >
                  {hero.buttonSecondary}
                </a>
              </div>
            </div>

            {/* Right Content - Premium Glass Card */}
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="absolute -inset-0.5 rounded-[2.5rem] bg-gradient-to-b from-emerald-500/20 to-transparent opacity-50 blur-xl" />
              <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 sm:p-10 shadow-2xl shadow-black/40 backdrop-blur-2xl">
                <div className="space-y-6">
                  {/* Highlighted Title Card */}
                  <div className="relative overflow-hidden rounded-3xl bg-emerald-900/40 p-6 border border-emerald-500/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent" />
                    <div className="relative">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                        {text.researchTitle}
                      </p>
                      <p className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
                        জুম চাষ ও পরিবেশ বিপর্যয়: একটি গভীরতর বিশ্লেষণ ও টেকসই
                        উন্নয়নের রূপরেখা
                      </p>
                    </div>
                  </div>
                  
                  {/* Info Grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="group rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:bg-white/[0.06] hover:border-emerald-500/30">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-500/80 group-hover:text-emerald-400 transition-colors">
                        গবেষক
                      </p>
                      <p className="mt-2.5 text-[15px] font-medium text-emerald-50">
                        Waseque Arafat
                      </p>
                    </div>
                    <div className="group rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:bg-white/[0.06] hover:border-emerald-500/30">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-500/80 group-hover:text-emerald-400 transition-colors">
                        তত্ত্বাবধায়ক
                      </p>
                      <p className="mt-2.5 text-[15px] font-medium text-emerald-50">
                        ড. রিয়া আক্তার
                      </p>
                    </div>
                    <div className="group sm:col-span-2 rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:bg-white/[0.06] hover:border-emerald-500/30">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-500/80 group-hover:text-emerald-400 transition-colors">
                        বিভাগ / প্রতিষ্ঠান
                      </p>
                      <p className="mt-2.5 text-[15px] font-medium text-emerald-50">
                        Department of Sociology, Dhaka College
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="abstract" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8 flex flex-col gap-2 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700">
              {text.abstractLabel}
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              {text.abstractSectionTitle}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-slate-700">
            বর্তমান গবেষণাটি বাংলাদেশের পার্বত্য চট্টগ্রাম অঞ্চলের জুম চাষ
            পদ্ধতির পরিবেশগত প্রভাব এবং এর ফলে সৃষ্ট পরিবেশ বিপর্যয়ের উপর
            আলোকপাত করে। জুম চাষ, যা স্থানীয়ভাবে এক ধরনের ঐতিহ্যবাহী কৃষি
            ব্যবস্থা, শত শত বছর ধরে পাহাড়ি জনগোষ্ঠীর জীবন-জীবিকার প্রধান
            অবলম্বন হিসেবে বিবেচিত। তবে জনসংখ্যা বৃদ্ধি, সীমিত ভূমি এবং আধুনিক
            কৃষি পদ্ধতির অভাবের কারণে জুম চাষের চক্রকাল ক্রমাগত হ্রাস পেয়েছে,
            যা বন উজাড়, ভূমি ক্ষয়, জীববৈচিত্র্যের ক্ষতি এবং জলবায়ু পরিবর্তনের
            মতো গুরুতর পরিবেশগত সমস্যা তৈরি করছে।
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">
            গবেষণায় হিল ট্র্যাকসের তিনটি জেলা — রাঙ্গামাটি, খাগড়াছড়ি এবং
            বান্দরবান — জুড়ে ক্ষেত পর্যবেক্ষণ, স্থানীয় সাক্ষাৎকার ও বিরল তথ্য
            বিশ্লেষণ অন্তর্ভুক্ত করা হয়েছে। অঞ্চলটির বনভূমি ও নদীবেষ্টিত ভূখণ্ড
            পরিবেশগত স্থিতিশীলতার জন্য অত্যন্ত গুরুত্বপূর্ণ।
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">
            এই গবেষণায় গুণগত ও পরিমাণগত উভয় পদ্ধতি ব্যবহার করে জুম চাষের
            পরিবেশগত প্রভাব বিশ্লেষণ করা হয়েছে। প্রাপ্ত তথ্যের ভিত্তিতে,
            গবেষণার মূল ফলাফলগুলো তুলে ধরা হয়েছে এবং একটি টেকসই বিকল্প কৃষি
            ব্যবস্থার জন্য নীতিগত সুপারিশমালা প্রদান করা হয়েছে। এই থিসিসটি জুম
            চাষের পরিবেশগত চ্যালেঞ্জ মোকাবিলায় নীতি নির্ধারক, গবেষক এবং
            স্থানীয় সম্প্রদায়কে সহায়তা করবে বলে আশা করা যায়।
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">
            অধ্যয়নটি প্রমাণ করেছে যে, পার্বত্য চট্টগ্রামের জুম চাষ ব্যবস্থায়
            বন উজাড়, ভূমি ক্ষয় ও পানির গুণগত মান হ্রাসের মাত্রা দ্রুতগতিতে
            বাড়ছে। তাই এটি শুধু ঐতিহ্যগত কৃষি নয়; এটি একটি সমাধান প্রয়োজন এমন
            পরিবেশগত সংকটও বটে।
          </p>
        </div>
      </section>

      <section id="jhum" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              {text.jhumTitle}
            </h2>
            <p className="mt-3 text-slate-600">{text.jhumDescription}</p>
          </div>

          <div className="space-y-8 text-lg leading-relaxed text-slate-700">
            <div>
              <p>
                জুম চাষ (Shifting Cultivation) বা ঝুম চাষ হল পাহাড়ি এলাকায়
                প্রচলিত এক ধরনের স্থানান্তরিত কৃষিপদ্ধতি, যা পার্বত্য
                চট্টগ্রামের ১৩টির বেশি ক্ষুদ্র নৃগোষ্ঠীর মধ্যে জনপ্রিয়। এই
                পদ্ধতিতে বন বা জঙ্গল কেটে, পরে তা পুড়িয়ে জমি প্রস্তুত করা হয়।
                জমিটি কিছু বছর ব্যবহারের পর উর্বরতা হারালে কৃষকরা অন্য স্থানে
                চলে যান এবং আগের জমি পতিত ফেলে দেন।
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                জুম চাষের ধাপসমূহ
              </h3>
              <ol className="mt-4 space-y-3 pl-6 list-decimal">
                <li>
                  <span className="font-semibold">
                    জমি নির্বাচন ও পরিষ্কার:
                  </span>
                  বছরের শুরুতে পাহাড়ের ঢালে গাছপালা ও বাঁশ কেটে শুকানোর জন্য
                  ফেলে রাখা হয়।
                </li>
                <li>
                  <span className="font-semibold">অগ্নিসংযোগ:</span>
                  মার্চ-এপ্রিল মাসে আগুন দেওয়া হয় এবং ছাই দিয়ে জমি সেচ করা
                  হয়।
                </li>
                <li>
                  <span className="font-semibold">বীজ বপন:</span>
                  বৃষ্টির পর দা দিয়ে মাটিতে গর্ত করে বিভিন্ন ফসলের বীজ ছড়িয়ে
                  দেওয়া হয়।
                </li>
                <li>
                  <span className="font-semibold">ফসল সংগ্রহ:</span>
                  জুলাই থেকে ডিসেম্বর পর্যন্ত বিভিন্ন সময়ে ফসলের ফলন ধরে সংগ্রহ
                  করা হয়।
                </li>
              </ol>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                সুবিধা ও অসুবিধা
              </h3>
              <p className="mt-4">
                জুম চাষের মাধ্যমে একই সাথে বিভিন্ন ফসলের মিশ্র চাষ করা সম্ভব, যা
                পাহাড়ি পরিবারের খাদ্য নিরাপত্তায় গুরুত্বপূর্ণ ভূমিকা রাখে।
              </p>
              <p className="mt-4">
                তবে জমির উর্বরতা দ্রুত হ্রাস এবং ভূমিক্ষয় বাড়ার কারণে এটি
                দীর্ঘ মেয়াদে টেকসই নয়। ঐতিহ্যগতভাবে জমি ১০-১৫ বছর পতিত রাখা
                হতো, কিন্তু এখন তা ৩-৫ বছরে কমে এসেছে, যা পরিবেশগত অবনতি ঘটায়।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="districts" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              {text.districtSectionTitle}
            </h2>
            <p className="mt-3 text-slate-600">
              খাগড়াছড়ি, রাঙ্গামাটি ও বান্দরবান জেলার সংক্ষিপ্ত তথ্য ও প্রধান
              বৈশিষ্ট্য।
            </p>
          </div>

          <div className="space-y-10 text-lg leading-relaxed text-slate-700">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                খাগড়াছড়ি
              </h3>
              <ul className="mt-4 space-y-3 pl-6 list-disc">
                <li>আয়তন: ২,৬৯৯.৫৬ বর্গ কি.মি.</li>
                <li>
                  উপজেলা: ৯টি, থানা: ৯টি, পৌরসভা: ৩টি, ইউনিয়ন: ৩৮টি, মৌজা:
                  ১২১টি, গ্রাম: ১,৭২৩টি।
                </li>
                <li>
                  জনসংখ্যা: ৭১৪,১১৯ জন (২০২২ জনশুমারী); বাঙ্গালী ৫১.০৭%, ক্ষুদ্র
                  নৃগোষ্ঠী ৪৮.৯৩%।
                </li>
                <li>জনসংখ্যা ঘনত্ব: প্রতি বর্গ কিলোমিটারে ২৬০ জন।</li>
                <li>
                  শিক্ষার হার: ৭১.৮০% (পুরুষ ৭৭.২০%, মহিলা ৬৬.৪১%) এবং প্রাথমিক
                  বিদ্যালয়ে গমনের হার ৮৩%।
                </li>
                <li>
                  ধর্মীয় উপাসনালয়: মসজিদ ৬৩৪, বৌদ্ধ মন্দির ৮৩৬, হিন্দু মন্দির
                  ২১২, গীর্জা ২৬৬।
                </li>
                <li>
                  পর্যটন কেন্দ্র: আলুটিলা, নূনছড়ি দেবতা পুকুর, দীঘিনালা সংরক্ষিত
                  বনাঞ্চল, মানিকছড়ি ডিসি পার্ক, ভাইবোনছড়া মায়াবিনী লেক।
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                রাঙ্গামাটি
              </h3>
              <ul className="mt-4 space-y-3 pl-6 list-disc">
                <li>
                  বাংলাদেশের বৃহত্তম পার্বত্য জেলা, যা কাপ্তাই লেকের জন্য
                  বিখ্যাত।
                </li>
                <li>
                  জনসংখ্যায় চাকমা, মারমা, ত্রিপুরা, তঞ্চঙ্গ্যা ও অন্যান্য
                  উপজাতীয় গোষ্ঠীর বেশ বিপুল অংশ রয়েছে।
                </li>
                <li>
                  কাপ্তাই লেক, ঝুলন্ত সেতু, দীঘিনালা, শুভলং ঝর্ণা, মানিকছড়ি,
                  রামগড় লেক ও পাহাড়ি কৃষি গবেষণা কেন্দ্র এখানকার প্রধান আকর্ষণ।
                </li>
                <li>
                  ১৯৬০ সালে কাপ্তাই বাঁধ নির্মাণের ফলে কাপ্তাই লেক তৈরি হয় এবং
                  এই অঞ্চলের ভূ-প্রকৃতি ও জীবিকা পরিবর্তিত হয়।
                </li>
                <li>
                  এখানে পর্যটন, মাছ ধরার শিল্প, কাপ্তাই লেক নৌ ভ্রমণ ও আদিবাসী
                  সংস্কৃতি জনপ্রিয়।
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  href="/rangamati"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 hover:text-emerald-800"
                >
                  {isEnglish ? "Read More about Rangamati" : "রাঙ্গামাটি সম্পর্কে বিস্তারিত জানুন"}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                বান্দরবান
              </h3>
              <ul className="mt-4 space-y-3 pl-6 list-disc">
                <li>
                  পার্বত্য চট্টগ্রামের অন্যতম পর্যটন জেলা, যেখানে পাহাড়, ঝর্ণা,
                  লেক ও আদিবাসী সংস্কৃতি রয়েছে।
                </li>
                <li>
                  বান্দরবান জেলার নাম পুরোনো “বোহমং হ্তং” থেকে এসেছে এবং এটি
                  বোমাং রাজাদের শাসনের অধীনে ছিল।
                </li>
                <li>
                  নীলগিরি, বগা লেক, নীলাচল, আমিয়াখুম ঝর্ণা ও বুদ্ধ ধাতু জাদি
                  জেলার প্রধান পর্যটন স্থান।
                </li>
                <li>
                  এখানে চাকমা, মারমা, ত্রিপুরা, ম্রো, বম ও খুমিসহ বিভিন্ন
                  আদিবাসী জনগোষ্ঠী বাস করে।
                </li>
                <li>
                  পরিবেশগতভাবে বান্দরবান পাহাড়ি, মেঘলা ও সবুজ দৃশ্যের জন্য
                  সুপরিচিত।
                </li>
              </ul>
            </div>

            <div id="politics" className="mt-12 border-t border-slate-200 pt-10 scroll-m-24">
              <h3 className="text-2xl font-semibold text-slate-900">
                পার্বত্য চট্টগ্রামের রাজনৈতিক প্রেক্ষাপট (Political Context)
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                পার্বত্য চট্টগ্রাম বাংলাদেশের দক্ষিণ-পূর্বাঞ্চলে অবস্থিত একটি কৌশলগত ও রাজনৈতিকভাবে গুরুত্বপূর্ণ অঞ্চল। ব্রিটিশ আমল থেকেই এই অঞ্চলটির জন্য বিশেষ শাসনব্যবস্থা প্রচলিত ছিল, যা ১৯০০ সালের পার্বত্য চট্টগ্রাম রেগুলেশন (Chittagong Hill Tracts Regulation, 1900) দ্বারা পরিচালিত হতো। স্বাধীনতা-পরবর্তী সময়ে এই অঞ্চলে রাজনৈতিক অস্থিরতা দেখা দেয়, যা প্রায় দুই দশক ধরে চলে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                ১৯৯৭ সালের ২ ডিসেম্বর বাংলাদেশ সরকার এবং পার্বত্য চট্টগ্রাম জনসংহতি সমিতির (PCJSS) মধ্যে ঐতিহাসিক <strong className="font-semibold text-slate-900">পার্বত্য চট্টগ্রাম শান্তি চুক্তি (Chittagong Hill Tracts Peace Accord)</strong> স্বাক্ষরিত হয়। এই চুক্তির মাধ্যমে দীর্ঘদিনের সশস্ত্র সংঘাতের অবসান ঘটে এবং পাহাড়ি জনগোষ্ঠীর অধিকার রক্ষার্থে পার্বত্য চট্টগ্রাম আঞ্চলিক পরিষদ (CHT Regional Council) এবং পৃথক পার্বত্য চট্টগ্রাম বিষয়ক মন্ত্রণালয় (Ministry of Chittagong Hill Tracts Affairs) গঠন করা হয়।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                বর্তমান সময়ে এই রাজনৈতিক কাঠামোর অধীনে পাহাড়ি জনগোষ্ঠীর আর্থ-সামাজিক উন্নয়ন, ভূমি অধিকার সংরক্ষণ এবং ঐতিহ্যবাহী জুম চাষসহ অন্যান্য কৃষিকাজের অধিকার রক্ষার প্রচেষ্টা চলমান। তবে ভূমি অধিকার এবং চুক্তির পূর্ণাঙ্গ বাস্তবায়ন নিয়ে এখনো কিছু রাজনৈতিক বিতর্ক ও চ্যালেঞ্জ বিদ্যমান রয়েছে, যা এই অঞ্চলের সামগ্রিক পরিবেশ ও জীবনযাত্রাকে প্রভাবিত করে।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="chapter1" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              {text.chapter1Title}
            </h2>
            <p className="mt-3 text-slate-600">
              জুম চাষের পটভূমি, উদ্দেশ্য, যৌক্তিকতা এবং সীমাবদ্ধতা বিশ্লেষণ।
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ১.১ পটভূমি
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                জুম চাষ (Shifting Cultivation) হলো এক ধরনের প্রাচীন কৃষি
                ব্যবস্থা যা সাধারণত গ্রীষ্মমণ্ডলীয় এবং উপক্রান্তীয় অঞ্চলের
                পাহাড় ও বনভূমিতে প্রচলিত। এই পদ্ধতিতে কৃষকরা একটি নির্দিষ্ট
                বনভূমি বা পাহাড়ের ঢাল পরিষ্কার করে সেখানে ফসল ফলায়। সাধারণত
                শুকনো মৌসুমে গাছপালা কেটে ফেলা হয় এবং আগুন দিয়ে পুড়িয়ে সেই
                ছাইকে সার হিসেবে ব্যবহার করা হয়। কয়েক বছর ধরে ফসল ফলানোর পর
                যখন মাটির উর্বরতা হ্রাস পায়, তখন তারা সেই জমি ফেলে রেখে নতুন
                জমিতে চলে যায়। এই ফেলে রাখা জমিতে পুনরায় বনভূমি গড়ে উঠতে
                প্রায় ২০ থেকে ২৫ বছর সময় লাগে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                ঐতিহ্যগতভাবে, জুম চাষ পাহাড়ি জনগোষ্ঠীর জীবন ও সংস্কৃতির
                অবিচ্ছেদ্য অংশ। এটি শুধু একটি কৃষি পদ্ধতি নয়, বরং তাদের সামাজিক
                ও অর্থনৈতিক কাঠামোর একটি গুরুত্বপূর্ণ দিক। বাংলাদেশের পার্বত্য
                চট্টগ্রামে বসবাসকারী ক্ষুদ্র নৃ-গোষ্ঠী, যেমন চাকমা, মারমা,
                ত্রিপুরা, তঞ্চঙ্গ্যা এবং লুসাইদের মধ্যে এই পদ্ধতি ব্যাপকভাবে
                প্রচলিত। শত শত বছর ধরে এই ব্যবস্থা তাদের খাদ্য নিরাপত্তা নিশ্চিত
                করেছে এবং পরিবেশের সঙ্গে একটি ভারসাম্যপূর্ণ সম্পর্ক বজায় রাখতে
                সাহায্য করেছে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                তবে, গত কয়েক দশকে জনসংখ্যা বৃদ্ধির কারণে জুম চাষের ধরন ও এর
                পরিবেশগত প্রভাবের মধ্যে নাটকীয় পরিবর্তন এসেছে। বর্ধিত জনসংখ্যার
                খাদ্য চাহিদা মেটাতে জুম চাষের চক্রকাল কমে গেছে। যে জমিতে আগে
                বনভূমি ফিরে আসার জন্য ২০ বছরের বেশি সময় দেওয়া হতো, এখন সেখানে
                মাত্র ৩-৫ বছরের মধ্যে আবার চাষ শুরু হচ্ছে। এর ফলে মাটি তার
                স্বাভাবিক উর্বরতা ফিরে পাচ্ছে না, বনভূমি স্থায়ীভাবে ধ্বংস হচ্ছে
                এবং এর সাথে সম্পর্কিত পরিবেশগত সমস্যাগুলো ভয়াবহ আকার ধারণ করছে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700 italic text-slate-500">
                উদাহরণ: রাঙ্গামাটির কাপ্তাই উপজেলার এক জুমিয়া কৃষক বলেন, “আমার
                বাবা-দাদার সময় এক জমি ২০ বছর পর আবার চাষ করা হতো। এখন তো ৪-৫
                বছরের বেশি অপেক্ষা করার উপায় নেই — পেটের দায়ে আবার চাষ শুরু
                করতে হয়।”
              </p>

              <div className="mt-8 rounded-3xl border border-emerald-100 bg-emerald-50/50 p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-emerald-900 relative z-10">
                  ১.১.১ পার্বত্য চট্টগ্রামের রাজনৈতিক প্রেক্ষাপট ও জুম চাষ
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-700 relative z-10">
                  বাংলাদেশের পার্বত্য চট্টগ্রামের (CHT) রাজনৈতিক প্রেক্ষাপট জুম চাষ এবং এই অঞ্চলের পরিবেশগত ও সামাজিক কাঠামোর উপর একটি গভীর প্রভাব ফেলে।
                </p>
                
                <div className="mt-6 space-y-6 relative z-10">
                  <div>
                    <h4 className="text-lg font-bold text-emerald-800 flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-200 text-emerald-900 text-sm">১</span> 
                      ১৯৯৭ সালের শান্তি চুক্তি এবং এর বাস্তবায়ন
                    </h4>
                    <p className="mt-2 text-slate-700 leading-relaxed pl-8">
                      <strong>পটভূমি:</strong> ১৯৯৭ সালের পার্বত্য চট্টগ্রাম শান্তি চুক্তি বাংলাদেশ সরকার এবং <em className="text-slate-800 font-medium">পার্বত্য চট্টগ্রাম জনসংহতি সমিতি (PCJSS)</em>-এর মধ্যে স্বাক্ষরিত একটি ঐতিহাসিক চুক্তি, যা দুই দশক ধরে চলা সশস্ত্র বিদ্রোহের অবসান ঘটিয়েছিল।<br/>
                      <strong>বর্তমান অবস্থা:</strong> আঞ্চলিক সমস্যা সমাধানের প্রধান ভিত্তি হলো এই চুক্তি, তবে এর বাস্তবায়ন নিয়ে ব্যাপক বিতর্ক রয়েছে। আদিবাসী গোষ্ঠীগুলোর অভিযোগ যে চুক্তির মূল ধারাগুলো—যেমন ভূমি বিরোধের নিষ্পত্তি, অস্থায়ী সেনা ক্যাম্প প্রত্যাহার এবং স্থানীয় সরকার কাঠামোগুলোকে প্রকৃত ক্ষমতা হস্তান্তর—এখনও অনেকাংশেই অবাস্তবায়িত রয়ে গেছে।<br/>
                      <strong>রাজনৈতিক উত্তেজনা:</strong> চুক্তির ধীর গতির বাস্তবায়নের কারণে আদিবাসী জুম্ম জনগোষ্ঠীর মধ্যে অসন্তোষ এবং মাঝে মাঝেই রাজনৈতিক অস্থিরতা দেখা দেয়।
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-emerald-800 flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-200 text-emerald-900 text-sm">২</span> 
                      প্রধান রাজনৈতিক দল ও গোষ্ঠীসমূহ
                    </h4>
                    <p className="mt-2 text-slate-700 leading-relaxed pl-8">
                      <strong>পিসিজেএসএস (PCJSS):</strong> এটি সেই মূল সংগঠন যারা সশস্ত্র আন্দোলনে নেতৃত্ব দিয়েছিল। তারা এখনও এই অঞ্চলে একটি বড় রাজনৈতিক শক্তি এবং শান্তি চুক্তির পূর্ণ বাস্তবায়নের দাবিতে সোচ্চার।<br/>
                      <strong>ইউপিডিএফ (UPDF):</strong> ১৯৯৭ সালের চুক্তির বিরোধিতাকারী নেতাদের নিয়ে এই দলটি গঠিত হয়। তারা এই অঞ্চলের "পূর্ণ স্বায়ত্তশাসন" দাবি করে আসছে।<br/>
                      <strong>আঞ্চলিক মেরুকরণ:</strong> এই গোষ্ঠীগুলোর এবং তাদের বিভিন্ন শাখা দলের মধ্যকার দ্বন্দ্ব রাঙ্গামাটি, খাগড়াছড়ি এবং বান্দরবানের সামাজিক পরিবেশকে গভীরভাবে প্রভাবিত করে।
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-emerald-800 flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-200 text-emerald-900 text-sm">৩</span> 
                      মূল রাজনৈতিক ও সামাজিক সমস্যাসমূহ
                    </h4>
                    <p className="mt-2 text-slate-700 leading-relaxed pl-8">
                      <strong>ভূমির অধিকার (জুম চাষের জন্য অত্যন্ত গুরুত্বপূর্ণ):</strong> ভূমির মালিকানা নিয়ে বিরোধ এবং সমতল ভূমি থেকে আসা সেটলারদের কারণে ভূমি দখল—এই অঞ্চলের সবচেয়ে সংবেদনশীল বিষয়। এটি জুম চাষীদের সরাসরি প্রভাবিত করে, কারণ তাদের ঐতিহ্যবাহী এবং যৌথ বনভূমির পরিমাণ দিন দিন কমে যাচ্ছে।<br/>
                      <strong>জনতাত্ত্বিক পরিবর্তন ও পরিচয়:</strong> আশির দশক থেকে ব্যাপক হারে অভিবাসনের ফলে জনসংখ্যা কাঠামোতে বড় ধরনের পরিবর্তন এসেছে। এর ফলে আদিবাসী গোষ্ঠীগুলো তাদের নিজস্ব সাংস্কৃতিক পরিচয় হারানোর আশঙ্কা করে।<br/>
                      <strong>শাসনব্যবস্থা ও সম্পদ ব্যবস্থাপনা:</strong> স্থানীয় আঞ্চলিক পরিষদগুলোর প্রকৃত ক্ষমতা কতটুকু, তা নিয়ে কেন্দ্রীয় সরকারের সাথে দীর্ঘস্থায়ী বিতর্ক রয়েছে, বিশেষ করে বন, ভূমি এবং প্রাকৃতিক সম্পদের ব্যবস্থাপনার ক্ষেত্রে।
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-2xl font-semibold text-slate-900">
                  ১.১.২ জুম চাষের অর্থ ও প্রেক্ষাপট
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-700">
                  জুম চাষ (Shifting Cultivation) বা ঝুম চাষ হল পাহাড়ি এলাকায়
                  প্রচলিত এক ধরনের স্থানান্তরিত কৃষিপদ্ধতি, যা পার্বত্য
                  চট্টগ্রামের অধিকাংশ ক্ষুদ্র নৃগোষ্ঠীর জীবনধারার গুরুত্বপূর্ণ
                  অংশ। পাহাড়ি জনগোষ্ঠী, বিশেষ করে চাকমা, মারমা, ত্রিপুরা ও
                  অন্যান্য উপজাতীয় গোষ্ঠী এই পদ্ধতি ব্যবহার করে থাকে। এই
                  পদ্ধতিতে প্রথমে বন বা জঙ্গল কেটে, পরে সেটা পুড়িয়ে জমিতে
                  চাষাবাদ করা হয়। জমিটি কিছু বছর ব্যবহারের পর উর্বরতা হারালে
                  কৃষকরা অন্য স্থানে চলে যান এবং আগের স্তানে পতিত জমি হিসাবে
                  রেখে দেন।
                </p>
                <p className="mt-4 text-lg leading-relaxed text-slate-700">
                  বর্তমানে এই পদ্ধতিতে বছরে প্রায় ২০,০০০ হেক্টর ভূমি চাষাবাদ
                  হয়। এটি শুধু কৃষি পদ্ধতি নয়, বরং পাহাড়ি সংস্কৃতি ও
                  অর্থনীতির সঙ্গে গভীরভাবে জড়িত। ভারতে এই পদ্ধতিকে পোড়ু, বীরা,
                  পোনম, প্রভৃতি নামেও ডাকা হয়।
                </p>
              </div>

              <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-2xl font-semibold text-slate-900">
                  ১.১.৩ জুম চাষের ধাপসমূহ
                </h3>
                <ol className="mt-4 space-y-3 pl-6 text-lg leading-relaxed text-slate-700 list-decimal">
                  <li>
                    <span className="font-semibold">
                      জমি নির্বাচন ও পরিষ্কার:
                    </span>
                    বছরের শুরুতে পাহাড়ের ঢালে গাছপালা ও বাঁশ কেটে শুকানোর জন্য
                    ফেলে রাখা হয়।
                  </li>
                  <li>
                    <span className="font-semibold">অগ্নিসংযোগ:</span>
                    মার্চ-এপ্রিল মাসে শুকিয়ে গেলে আগুন দেওয়া হয় এবং ছাই দিয়ে
                    জমি সেচ করা হয়।
                  </li>
                  <li>
                    <span className="font-semibold">বীজ বপন:</span>
                    বৃষ্টির পর দা দিয়ে মাটিতে গর্ত করে বিভিন্ন ফসলের বীজ
                    মিশিয়ে ছড়িয়ে দেওয়া হয়।
                  </li>
                  <li>
                    <span className="font-semibold">ফসল সংগ্রহ:</span>
                    জুলাই থেকে ডিসেম্বর পর্যন্ত বিভিন্ন সময়ে ফসল পাকলে
                    পর্যায়ক্রমে সংগ্রহ করা হয়।
                  </li>
                </ol>
              </div>

              <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-2xl font-semibold text-slate-900">
                  ১.১.৪ সুবিধা ও অসুবিধা
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-700">
                  জুম চাষের বিশাল সুবিধা হল একই সাথে বৈচিত্র্যময় ফসল উৎপাদন করা
                  যায় এবং এটি পাহাড়ি সমাজের খাদ্য নিরাপত্তায় গুরুত্বপূর্ণ
                  ভূমিকা রাখে। তবে এর ফলে ভূমিক্ষয় বৃদ্ধি পায়, বন উজাড় হয়
                  এবং জীববৈচিত্র্যের ক্ষতি ঘটে।
                </p>
                <p className="mt-4 text-lg leading-relaxed text-slate-700">
                  ঐতিহ্যগতভাবে জুম চাষের পর জমি ১০-১৫ বছর পতিত রাখা হতো যাতে
                  পুনরায় বনগাছ গজাতে পারে, কিন্তু আধুনিক চাপে এই সময়কাল কমে
                  এসে ৩-৫ বছরে নেমে গেছে। ফলে মাটি অনুর্বর হয়ে পড়ে এবং
                  পরিবেশগত অবনতির ঝুঁকি বেড়ে যায়।
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ১.২ গবেষণার উদ্দেশ্য
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                এই গবেষণার প্রধান উদ্দেশ্য হলো বাংলাদেশের পার্বত্য অঞ্চলে জুম
                চাষের পদ্ধতি এবং এর পরিবেশগত প্রভাবগুলো পুঙ্খানুপুঙ্খভাবে
                বিশ্লেষণ করা। সুনির্দিষ্ট উদ্দেশ্যগুলো নিম্নরূপ:
              </p>
              <ul className="mt-4 space-y-2 pl-6 text-lg leading-relaxed text-slate-700 list-disc">
                <li>
                  জুম চাষের বর্তমান অবস্থা মূল্যায়ন করা: জুম চাষের চক্রকাল,
                  ব্যবহৃত ফসল এবং স্থানীয় জনগোষ্ঠীর উপর এর নির্ভরশীলতা যাচাই
                  করা।
                </li>
                <li>
                  পরিবেশগত প্রভাব চিহ্নিত করা: জুম চাষের কারণে সৃষ্ট বন উজাড়,
                  ভূমি ক্ষয়, জীববৈচিত্র্যের ক্ষতি, মাটির উর্বরতা হ্রাস এবং
                  জলবায়ু পরিবর্তনের প্রভাব নির্ণয় করা।
                </li>
                <li>
                  সামাজিক ও অর্থনৈতিক কারণ বিশ্লেষণ করা: জুম চাষ অব্যাহত রাখার
                  পেছনে সামাজিক, অর্থনৈতিক এবং সাংস্কৃতিক কারণগুলো পর্যালোচনা
                  করা।
                </li>
                <li>
                  টেকসই বিকল্প চিহ্নিত করা: জুম চাষের বিকল্প হিসেবে উপযুক্ত এবং
                  টেকসই কৃষি পদ্ধতি চিহ্নিত করা এবং তার বাস্তবায়নের সম্ভাব্যতা
                  যাচাই করা।
                </li>
                <li>
                  নীতিগত সুপারিশ প্রণয়ন: প্রাপ্ত তথ্যের ভিত্তিতে জুম চাষের
                  পরিবেশগত চ্যালেঞ্জ মোকাবিলায় কার্যকর নীতি ও কর্মসূচি
                  প্রণয়নের জন্য সুপারিশ প্রদান করা।
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ১.৩ গবেষণার যৌক্তিকতা
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                জুম চাষ একটি বিতর্কিত বিষয়। একদিকে এটি পাহাড়ি জনগোষ্ঠীর ঐতিহ্য
                ও জীবন-জীবিকার অবিচ্ছেদ্য অংশ, অন্যদিকে এটি পরিবেশের জন্য একটি
                বড় হুমকি। এই গবেষণাটি এই বিতর্কিত বিষয়টি নিয়ে একটি
                ভারসাম্যপূর্ণ এবং বৈজ্ঞানিক দৃষ্টিভঙ্গি প্রদানের চেষ্টা করবে।
              </p>
              <ul className="mt-4 space-y-2 pl-6 text-lg leading-relaxed text-slate-700 list-disc">
                <li>
                  পরিবেশগত গুরুত্ব: জুম চাষের ফলে সৃষ্ট পরিবেশগত সমস্যাগুলো শুধু
                  স্থানীয় নয়, বরং আঞ্চলিক এবং বৈশ্বিক জলবায়ু ও জীববৈচিত্র্যের
                  উপরও প্রভাব ফেলে।
                </li>
                <li>
                  সামাজিক ও অর্থনৈতিক গুরুত্ব: এটি স্থানীয় জনগোষ্ঠীর খাদ্য
                  নিরাপত্তা ও দারিদ্র্যের সঙ্গে সম্পর্কিত।
                </li>
                <li>
                  নীতি নির্ধারণে সহায়তা: প্রাপ্ত ফলাফল নীতি নির্ধারকের জন্য
                  ভূমিকা রাখবে।
                </li>
                <li>
                  তথ্য ভান্ডার: বাংলাদেশে জুম চাষের প্রামাণিক গবেষণার অভাব পুষনে
                  এই গবেষণা সহায়ক।
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ১.৪ গবেষণার সীমাবদ্ধতা
              </h3>
              <ul className="mt-4 space-y-2 pl-6 text-lg leading-relaxed text-slate-700 list-disc">
                <li>
                  ভৌগোলিক সীমাবদ্ধতা: গবেষণাটি মূলত পার্বত্য চট্টগ্রামের
                  নির্দিষ্ট এলাকায় সীমাবদ্ধ।
                </li>
                <li>
                  আর্থিক সীমাবদ্ধতা: আর্থিক সংস্থান সীমিত হওয়ায় ডেটা সংগ্রহ ও
                  বিশ্লেষণে সীমা ছিল।
                </li>
                <li>
                  সময়সীমা: নির্দিষ্ট সময়সীমার মধ্যে কাজ সম্পন্ন করার ফলে কিছু
                  গভীর বিশ্লেষণ সীমাবদ্ধ হয়।
                </li>
                <li>
                  তথ্যগত সীমাবদ্ধতা: কিছু ঐতিহাসিক ডেটা সহজে পাওয়া যায়নি, যা
                  ফলাফলকে প্রভাবিত করতে পারে।
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="chapter2" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              {text.chapter2Title}
            </h2>
            <p className="mt-3 text-slate-600">
              জুম চাষের ঐতিহাসিক, সামাজিক এবং পরিবেশগত প্রেক্ষাপট নিয়ে
              পূর্ববর্তী গবেষণার সংক্ষিপ্ত বিশ্লেষণ।
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ২.১ সাহিত্য পর্যালোচনা
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                জুম চাষ নিয়ে দেশি ও বিদেশি গবেষকদের মধ্যে ব্যাপক আলোচনা ও
                গবেষণা হয়েছে। এই পর্যালোচনায় জুম চাষের বিভিন্ন দিক, যেমন এর
                ঐতিহাসিক প্রেক্ষাপট, সামাজিক-সাংস্কৃতিক দিক, পরিবেশগত প্রভাব এবং
                বিকল্প ব্যবস্থার উপর আলোকপাত করা হয়েছে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                ঐতিহাসিকভাবে, জুম চাষকে একসময় একটি টেকসই কৃষি পদ্ধতি হিসেবে
                বিবেচনা করা হতো। Smith (1960) তার গবেষণায় দেখিয়েছেন যে, দীর্ঘ
                চক্রকালের (২০-২৫ বছর) জুম চাষ বনভূমিকে পুনরায় বৃদ্ধি পেতে
                সাহায্য করত এবং মাটির উর্বরতা বজায় রাখতে সহায়ক ছিল। তবে,
                Geertz (1963) তার 'Agricultural Involution' বইয়ে দেখিয়েছেন যে,
                জনসংখ্যা বৃদ্ধির কারণে যখন জুম চক্রকাল কমে যায়, তখন এটি
                পরিবেশের উপর নেতিবাচক প্রভাব ফেলে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                আধুনিক গবেষণায় জুম চাষের পরিবেশগত ক্ষয়ক্ষতির উপর বিশেষ জোর
                দেওয়া হয়েছে। Islam et al. (2010) তাদের এক গবেষণায় দেখিয়েছেন
                যে, পার্বত্য চট্টগ্রামের বনভূমির পরিমাণ গত তিন দশকে উল্লেখযোগ্য
                হারে হ্রাস পেয়েছে। তারা স্যাটেলাইট চিত্র বিশ্লেষণ করে
                দেখিয়েছেন যে, ১৯৫০ সালের তুলনায় বর্তমান বনভূমির পরিমাণ প্রায়
                অর্ধেক হয়ে গেছে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                Hasan (2015) ভূমি ক্ষয় নিয়ে গবেষণা করে দেখিয়েছেন যে, জুম
                চাষের জন্য পাহাড়ের ঢালে বন পরিষ্কার করার ফলে বৃষ্টির সময় মাটি
                আলগা হয়ে যায় এবং ব্যাপক ভূমি ক্ষয় হয়। এটি শুধু মাটির উর্বরতা
                হ্রাস করে না, বরং এর ফলে নদী ও ছড়াতে পলি জমে নদীর নাব্যতাও কমে
                যায়। তিনি তার গবেষণায় দেখিয়েছেন যে, প্রতি বছর গড়ে প্রতি
                হেক্টরে প্রায় ১৫-২০ টন মাটি ক্ষয় হয়।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                জুম চাষের ফলে জীববৈচিত্র্যের ক্ষতিও একটি বড় সমস্যা। Chowdhury
                (2018) তার গবেষণায় উল্লেখ করেছেন যে, জুম চাষের জন্য বনভূমি
                পুড়িয়ে ফেলার কারণে অসংখ্য উদ্ভিদ ও প্রাণী প্রজাতি তাদের
                বাসস্থান হারায়। এর ফলে অনেক স্থানীয় প্রজাতি বিলুপ্তির ঝুঁকিতে
                পড়েছে।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                এসব গবেষণার পাশাপাশি জুম চাষের বিকল্প নিয়েও কাজ হয়েছে। Ullah
                (2017) দেখিয়েছেন যে, পাহাড়ি অঞ্চলে মিশ্র ফল বাগান, কফি চাষ এবং
                বনজ সম্পদ সংরক্ষণ করে অর্থনৈতিকভাবে লাভজনক কৃষি ব্যবস্থা গড়ে
                তোলা সম্ভব। তবে, এই ধরনের বিকল্প পদ্ধতির বাস্তবায়ন বিভিন্ন
                সামাজিক, অর্থনৈতিক এবং সাংস্কৃতিক চ্যালেঞ্জের সম্মুখীন হয়।
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                Lambin et al. (2001) গ্লোবাল স্কেলে শিফটিং কালচারের প্রভাব নিয়ে
                গবেষণা করে দেখিয়েছেন যে, যেখানে চক্রকাল ১৫ বছরের বেশি, সেখানে
                বাস্তুতন্ত্র পুনরুদ্ধার সম্ভব; কিন্তু যেখানে চক্রকাল ৫ বছরের কম,
                সেখানে স্থায়ী ক্ষতি হয়। এটি বাংলাদেশের প্রেক্ষাপটে প্রযোজ্য।
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ২.২ প্রাসঙ্গিক সংজ্ঞা
              </h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {[
                  {
                    term: "জুম চাষ",
                    definition:
                      "একটি আদিম কৃষি ব্যবস্থা যেখানে বন পরিষ্কার করে ফসল ফলানো হয় এবং উর্বরতা হারালে নতুন জমিতে চলে যাওয়া হয়।",
                  },
                  {
                    term: "পরিবেশ বিপর্যয়",
                    definition:
                      "পরিবেশের গুণগত মান, জীববৈচিত্র্য, প্রাকৃতিক সম্পদ এবং বাস্তুতন্ত্রের কার্যকারিতার ওপর নেতিবাচক প্রভাব।",
                  },
                  {
                    term: "বন উজাড়",
                    definition: "বনভূমি পরিষ্কার করা বা গাছপালা কেটে ফেলা।",
                  },
                  {
                    term: "ভূমি ক্ষয়",
                    definition:
                      "মাটি আলগা হয়ে যাওয়া এবং পানি বা বাতাসের মাধ্যমে অন্য স্থানে স্থানান্তরিত হওয়া।",
                  },
                  {
                    term: "জীববৈচিত্র্য",
                    definition:
                      "একটি নির্দিষ্ট বাস্তুতন্ত্রে বিদ্যমান বিভিন্ন প্রকারের উদ্ভিদ, প্রাণী এবং অণুজীবের সমাহার।",
                  },
                  {
                    term: "টেকসই কৃষি",
                    definition:
                      "এমন একটি কৃষি পদ্ধতি যা পরিবেশের ক্ষতি না করে দীর্ঘমেয়াদী খাদ্য নিরাপত্তা নিশ্চিত করে।",
                  },
                ].map((item) => (
                  <div
                    key={item.term}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <p className="font-semibold text-slate-900">{item.term}</p>
                    <p className="mt-2 text-slate-700">{item.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="chapter3" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              {text.chapter3Title}
            </h2>
            <p className="mt-3 text-slate-600">
              ডেটা সংগ্রহ, নমুনা নির্বাচন, তথ্য বিশ্লেষণ ও গবেষণার এলাকা বর্ণনা।
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ৩.১ গবেষণা পদ্ধতি
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                এই গবেষণাটি মিশ্র পদ্ধতি (Mixed-Method Approach) ব্যবহার করে
                পরিচালিত হয়েছে, যা গুণগত ও পরিমাণগত উভয় ধরনের ডেটা সংগ্রহ এবং
                বিশ্লেষণকে অন্তর্ভুক্ত করে।
              </p>
              <div className="mt-4 space-y-4 pl-6 text-lg leading-relaxed text-slate-700">
                <div>
                  <p className="font-semibold">পরিমাণগত পদ্ধতি:</p>
                  <ul className="mt-2 space-y-2 list-disc">
                    <li>
                      কাঠামোগত প্রশ্নাবলী: ৩০০টি জুমিয়া পরিবারের সাথে মুখোমুখি
                      সাক্ষাৎকারের মাধ্যমে ডেটা সংগ্রহ।
                    </li>
                    <li>
                      প্রশ্নাবলীতে ছিল: জুম চক্রকাল, ব্যবহৃত ফসলের ধরন, বার্ষিক
                      আয়-ব্যয়, মাটির উর্বরতা সম্পর্কে ধারণা এবং পরিবেশগত
                      পরিবর্তন লক্ষ্য করার মাত্রা।
                    </li>
                    <li>
                      ডেটা বিশ্লেষণের জন্য SPSS সফটওয়্যার ব্যবহার করা হয়েছে।
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold">গুণগত পদ্ধতি:</p>
                  <ul className="mt-2 space-y-2 list-disc">
                    <li>
                      গভীর সাক্ষাৎকার: ৩০ জন স্থানীয় নেতা, প্রবীণ জুমিয়া, কৃষি
                      কর্মকর্তা ও পরিবেশবিদের সাথে আধা-গঠিত সাক্ষাৎকার।
                    </li>
                    <li>
                      দলগত আলোচনা: প্রতিটি জেলা থেকে ৩টি করে মোট ৯টি FGD
                      অনুষ্ঠিত হয়েছে।
                    </li>
                    <li>
                      প্রত্যক্ষ পর্যবেক্ষণ: ১৫টি জুম ক্ষেত পরিদর্শন করে মাটির
                      অবস্থা, ঢালের ক্ষয়, বন উজাড়ের মাত্রা এবং ফসলের অবস্থা
                      পর্যবেক্ষণ।
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ৩.২ নমুনা নির্বাচন
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                স্তরভিত্তিক দৈব নমুনা পদ্ধতি অনুসরণ করে প্রতিটি উপ-অঞ্চল ও
                জনগোষ্ঠীর প্রতিনিধিত্ব নিশ্চিত করা হয়েছে।
              </p>
              <ul className="mt-4 space-y-2 pl-6 text-lg leading-relaxed text-slate-700 list-disc">
                <li>প্রথম স্তর: রাঙ্গামাটি, খাগড়াছড়ি ও বান্দরবান জেলা।</li>
                <li>দ্বিতীয় স্তর: প্রতিটি জেলা থেকে ২টি উপজেলা নির্বাচন।</li>
                <li>
                  তৃতীয় স্তর: প্রতিটি উপজেলায় ৫০টি জুমিয়া পরিবার দৈব
                  নির্বাচন। মোট নমুনা = ৩০০ পরিবার।
                </li>
              </ul>
              <div className="mt-6 grid gap-4 md:grid-cols-2 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <div>
                  <p className="font-semibold text-slate-900">
                    নমুনা বৈশিষ্ট্য
                  </p>
                  <ul className="mt-3 space-y-2 text-slate-700 list-disc pl-6">
                    <li>লিঙ্গ অনুপাত: ৬২% পুরুষ, ৩৮% মহিলা।</li>
                    <li>বয়স বিন্যাস: ২৫-৬৫ বছর (গড় ৪২ বছর)।</li>
                    <li>
                      জাতিগত প্রতিনিধিত্ব: চাকমা ৪৫%, মারমা ২৫%, ত্রিপুরা ১৫%,
                      তঞ্চঙ্গ্যা ১০%, অন্যান্য ৫%।
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">অতিরিক্ত নোট</p>
                  <p className="mt-3 text-slate-700">
                    নমুনা নির্বাচনে নিশ্চিত করা হয়েছে যে প্রতিটি পরিবার কমপক্ষে
                    গত ১০ বছর ধরে জুম চাষের সাথে যুক্ত।
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ৩.৩ তথ্যের উৎস
              </h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-semibold text-slate-900">প্রাথমিক উৎস</p>
                  <p className="mt-3 text-slate-700">
                    মাঠ পর্যায়ে সংগৃহীত প্রশ্নাবলী, সাক্ষাৎকার, FGD ও প্রত্যক্ষ
                    পর্যবেক্ষণ।
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-semibold text-slate-900">দ্বিতীয়ক উৎস</p>
                  <p className="mt-3 text-slate-700">
                    শুধু বই নয়, সরকারি প্রতিবেদন, এনজিও রিপোর্ট ও GIS/উপগ্রহ
                    চিত্র।
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ৩.৪ তথ্য সংগ্রহ ও বিশ্লেষণের কৌশল
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                তথ্য সংগ্রহে প্রশ্নাবলী, সাক্ষাৎকার, FGD ও পর্যবেক্ষণ ব্যবহৃত
                হয়েছে। বিশ্লেষণে SPSS এবং থিম্যাটিক বিশ্লেষণ ব্যবহার করা
                হয়েছে।
              </p>
              <ul className="mt-4 space-y-2 pl-6 text-lg leading-relaxed text-slate-700 list-disc">
                <li>
                  প্রশ্নাবলী: জনপরিসংখ্যান, জুম চক্রকাল, অর্থনৈতিক অবস্থা,
                  পরিবেশগত পরিবর্তন ও বিকল্প সম্পর্কে প্রশ্ন।
                </li>
                <li>গভীর সাক্ষাৎকার: প্রত্যেক সাক্ষাৎকার ৪৫-৬০ মিনিট।</li>
                <li>FGD: প্রতিটি টিম ৮-১০ জন করে নিয়ে আলোচনা।</li>
                <li>
                  পর্যবেক্ষণ: মাটির অবস্থা, বন উজাড়, ঢাল ও ফসল পর্যবেক্ষণ।
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="chapter4" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                {text.chapter4Title}
              </h2>
              <p className="mt-3 text-slate-600">
                জুম চাষের মূল ফলাফল ও পরিসংখ্যান বিশ্লেষণ সহ গ্রাফিক্যাল
                উপস্থাপন।
              </p>
            </div>
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  ৪.১ পরিবেশগত বিশ্লেষণ
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-700">
                  রাঙ্গামাটি, খাগড়াছড়ি ও বান্দরবান জেলায় জুম চাষের ফলে বন
                  উজাড়, ভূমি ক্ষয় ও জীববৈচিত্র্যের ক্ষতি স্পষ্টভাবে দৃশ্যমান।
                  বিভিন্ন পরিসংখ্যান এর মাধ্যমে এই ফলাফলগুলি ব্যাখ্যা করা
                  হয়েছে।
                </p>
                <div className="mt-8 grid gap-6 lg:grid-cols-3">
                  {cardData.map((item) => (
                    <div
                      key={item.label}
                      className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${item.color} p-6 text-white shadow-lg shadow-black/10`}
                    >
                      <p className="text-4xl font-bold">{item.value}</p>
                      <p className="mt-3 text-sm text-emerald-100">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  চিত্র ১: বন ভগ্নাংশের মাত্রা
                </h3>
                <p className="mt-4 text-slate-700">
                  গত কয়েক দশকে বনভূমির হ্রাস ও মাটির ক্ষয়ের প্রবণতা দেখাচ্ছে।
                </p>
                <div className="mt-6 h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={forestData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="loss"
                        stroke="#15803d"
                        strokeWidth={3}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  চিত্র ২: জেলা অনুযায়ী মাটি ক্ষয়
                </h3>
                <p className="mt-4 text-slate-700">
                  জুম চাষের কারণে বিভিন্ন জেলায় মাটির ক্ষয়ের হার তুলনা করা
                  হয়েছে।
                </p>
                <div className="mt-6 h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={soilErosion}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar
                        dataKey="value"
                        fill="#84cc16"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  চিত্র ৩: জীববৈচিত্র্যের অবস্থা
                </h3>
                <p className="mt-4 text-slate-700">
                  জুম চাষের কারণে জীববৈচিত্র্যের ওপর নেতিবাচক প্রভাবের স্তরসমূহ।
                </p>
                <div className="mt-6 h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={biodiversity}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        fill="#15803d"
                        label
                      >
                        {biodiversity.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={["#16a34a", "#22c55e", "#f97316"][index]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  চিত্র ৪: চাষের ধরণ অনুপাত
                </h3>
                <p className="mt-4 text-slate-700">
                  পার্বত্য চট্টগ্রামের জুম চাষ, নতুন জুম, মিশ্র বাগান এবং
                  অন্যান্য বিকল্পের অনুপাত।
                </p>
                <div className="mt-6 h-[280px] rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={cultivationBreakdown}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                      >
                        {cultivationBreakdown.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={
                              ["#16a34a", "#22c55e", "#38bdf8", "#f59e0b"][
                                index
                              ]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                গুণগত বিশ্লেষণের প্রধান থিমসমূহ
              </h3>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate-700">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-semibold text-slate-900">
                    “অতীতের স্মৃতি vs বর্তমানের সংকট”
                  </p>
                  <p className="mt-3">
                    “আমার দাদা বলতেন — জমি দিত মা পৃথিবী, আমরা শুধু ভাড়াটে। এখন
                    তো জমি কেড়ে নিচ্ছি মায়ের কাছ থেকে!” — মারমা কৃষক,
                    বান্দরবান।
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-semibold text-slate-900">
                    “সরকারের উদাসীনতা”
                  </p>
                  <p className="mt-3">
                    “কোনো কৃষি অফিসার ১০ বছরে একবারও আমাদের গাঁয়ে আসেননি। শুধু
                    পুলিশ আসে — বন কাটার অভিযোগে।” — চাকমা নেতা, খাগড়াছড়ি।
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-semibold text-slate-900">
                    “বিকল্পের অভাব”
                  </p>
                  <p className="mt-3">
                    “আমরা চাই কফি চাষ শিখতে — কিন্তু কে শেখাবে? কোথায় বাজার?
                    কোথায় বীজ?” — ত্রিপুরা মহিলা কৃষক, রাঙ্গামাটি।
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-semibold text-slate-900">
                    “প্রকৃতির প্রতি শ্রদ্ধা”
                  </p>
                  <p className="mt-3">
                    “আমরা বনকে দেবতা মনে করি। কিন্তু ভুখা পেটে দেবতাকেও কাটতে
                    হয়।” — প্রবীণ জুমিয়া, রুমা।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="hilltracts" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              {text.hillTractsTitle}
            </h2>
            <p className="mt-3 text-slate-600">
              পার্বত্য চট্টগ্রামের জুম চাষ ও পাহাড়ের পরিবেশের দৃশ্য দেখাতে একটি
              চিত্র গ্যালারি।
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {hillsImages.map((image) => (
              <div
                key={image.alt}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="font-semibold text-slate-900">
                    {image.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="chapter5" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              {text.chapter5Title}
            </h2>
            <p className="mt-3 text-slate-600">
              গবেষণার ফলাফল থেকে প্রাপ্ত সুপারিশ ও চূড়ান্ত উপসংহার।
            </p>
          </div>
          <div className="space-y-8 text-lg leading-relaxed text-slate-700">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ৫.১ সুপারিশমালা
              </h3>
              <ul className="mt-4 space-y-3 pl-6 list-disc">
                <li>
                  <span className="font-semibold">
                    টেকসই কৃষি পদ্ধতির প্রচলন:
                  </span>{" "}
                  মিশ্র ফল বাগান, কফি চাষ, মসলা চাষ এবং বাঁশ চাষের মাধ্যমে
                  পরিবেশ ও আয়ের ভারসাম্য রক্ষা।
                </li>
                <li>
                  <span className="font-semibold">প্রযুক্তিগত সহায়তা:</span>{" "}
                  উন্নত বীজ, জৈব সার, ড্রিপ সেচ ব্যবস্থা এবং মোবাইল অ্যাপের
                  মাধ্যমে আবহাওয়া ও বাজার তথ্য।
                </li>
                <li>
                  <span className="font-semibold">
                    ক্ষুদ্রঋণ ও বাজার ব্যবস্থা:
                  </span>{" "}
                  জুমিয়াদের জন্য সুদমুক্ত ঋণ, সমবায় সমিতি এবং অনলাইন
                  মার্কেটপ্লেস।
                </li>
                <li>
                  <span className="font-semibold">জঙ্গলায়ন কর্মসূচি:</span> জুম
                  ক্ষেতে ফল/কাঠের গাছ রোপণ ও বন পুনরুদ্ধারে স্থানীয়দের নিয়োগ।
                </li>
                <li>
                  <span className="font-semibold">আইন প্রণয়ন ও প্রয়োগ:</span>{" "}
                  বন উজাড় নিয়ন্ত্রণ, GIS ম্যাপিং এবং পরিবেশ সুরক্ষার আইন
                  প্রণয়ন।
                </li>
                <li>
                  <span className="font-semibold">সচেতনতা বৃদ্ধি:</span>{" "}
                  স্কুল-কলেজে পরিবেশ শিক্ষা, নাটক, গান ও “Green Ambassador”
                  প্রশিক্ষণ।
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                ৫.২ উপসংহার
              </h3>
              <p className="mt-4">
                জুম চাষ বাংলাদেশের পার্বত্য অঞ্চলের একটি প্রাচীন এবং সাংস্কৃতিক
                ঐতিহ্য। তবে, জনসংখ্যা বৃদ্ধি ও আধুনিক চাহিদার ফলে এটি পরিবেশের
                উপর মারাত্মক নেতিবাচক প্রভাব ফেলছে। এই গবেষণাটি বন উজাড়, ভূমি
                ক্ষয়, জীববৈচিত্র্যের ক্ষতি ও জলবায়ু পরিবর্তনের মতো
                গুরুত্বপূর্ণ বিষয়ে মনোনিবেশ করেছে।
              </p>
              <p className="mt-4">
                জুম চাষের চক্রকাল হ্রাস পাওয়ার কারণে সমস্যাগুলো আরও তীব্র
                হয়েছে। তবে, সংগৃহীত ডেটা প্রমাণ করে যে, সঠিক নীতিমালা, টেকসই
                বিকল্প ও স্থানীয় অংশীদারিত্বের মাধ্যমে এই পরিস্থিতি উন্নত করা
                সম্ভব।
              </p>
              <p className="mt-4">
                এই থিসিসটি ভবিষ্যতে নীতি নির্ধারণ, গবেষণা এবং স্থানীয়
                সম্প্রদায়ের সহায়তায় একটি শক্তিশালী ভিত্তি হিসেবে কাজ করবে।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            {text.referencesTitle}
          </h2>
          <ul className="space-y-3 text-lg leading-relaxed text-slate-700">
            <li>
              Geertz, C. (1963). Agricultural Involution. University of
              California Press.
            </li>
            <li>
              Islam, M.N. et al. (2010). Deforestation Trends in CHT. Journal of
              Environmental Studies.
            </li>
            <li>
              Hasan, M. (2015). Soil Erosion in Hill Tracts. Dhaka University
              Press.
            </li>
            <li>
              Chowdhury, S. (2018). Biodiversity Loss due to Shifting
              Cultivation. IUCN Bangladesh.
            </li>
            <li>
              Ullah, A. (2017). Alternative Livelihoods in CHT. PRISM
              Publication.
            </li>
            <li>
              Lambin, E.F. et al. (2001). The Causes of Land-Use Change.
              Proceedings of the National Academy of Sciences, 98(8), 427–431.
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 text-slate-700 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            {text.appendixTitle}
          </h2>
          <ul className="space-y-3 text-lg leading-relaxed">
            <li>প্রশ্নাবলীর নমুনা</li>
            <li>সাক্ষাৎকার গাইডলাইন</li>
            <li>ক্ষেত্র জরিপের ছবি (যদি থাকে)</li>
            <li>SPSS আউটপুট (যদি প্রয়োজন)</li>
          </ul>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 text-center text-slate-600">
          <p className="text-sm">{text.footerText}</p>
        </div>
      </footer>
    </main>
  );
}
