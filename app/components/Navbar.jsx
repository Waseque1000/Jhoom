"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar({ activePage = "" }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [language, setLanguage] = useState("bn");
  const [scrolled, setScrolled] = useState(false);
  const isEnglish = language === "en";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", bn: "মূল পাতা", en: "Home" },
    { href: "/khagrachhari", bn: "খাগড়াছড়ি", en: "Khagrachhari" },
    { href: "/rangamati", bn: "রাঙ্গামাটি", en: "Rangamati" },
    { href: "/bandarban", bn: "বান্দরবান", en: "Bandarban" },
    { href: "/research", bn: "জ্ঞানভাণ্ডার", en: "Research" },
  ];

  return (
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
        <Link
          href="/"
          className="group flex items-center gap-3 text-emerald-900 transition-transform duration-300 hover:scale-[1.02]"
          aria-label={isEnglish ? "Go to home" : "মূল পাতায় যান"}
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
        </Link>

        {/* ── Desktop Navigation ── */}
        <nav className="hidden lg:flex items-center" aria-label={isEnglish ? "Main navigation" : "প্রধান ন্যাভিগেশন"}>
          <div className="flex items-center gap-1 rounded-full bg-slate-100/80 px-1.5 py-1 border border-slate-200/60">
            {navLinks.map((link) => {
              const isActive = activePage === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                      : "text-slate-600 hover:text-emerald-700 hover:bg-white/80"
                  }`}
                >
                  {isEnglish ? link.en : link.bn}
                </Link>
              );
            })}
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

          {/* Back to Thesis CTA */}
          <Link
            href="/"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:shadow-emerald-500/40 hover:from-emerald-500 hover:to-teal-400 hover:scale-[1.03] active:scale-[0.98]"
          >
            {isEnglish ? "Full Thesis" : "সম্পূর্ণ থিসিস"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17l9.2-9.2M17 17V8H8" />
            </svg>
          </Link>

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
            ? "max-h-[400px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-emerald-100/60 bg-gradient-to-b from-white/95 to-emerald-50/30 backdrop-blur-2xl">
          <nav className="mx-auto max-w-7xl px-4 py-4" aria-label={isEnglish ? "Mobile navigation" : "মোবাইল ন্যাভিগেশন"}>
            <div className="grid gap-1">
              {navLinks.map((link, index) => {
                const isActive = activePage === link.href;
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
          </nav>
        </div>
      </div>
    </header>
  );
}
