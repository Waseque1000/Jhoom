"use client";

import { useState } from "react";
import Link from "next/link";

const CITATION_TEXT =
  "Arafat, W. (2024). Jhum Cultivation and Environmental Change in the Chittagong Hill Tracts: A Sociological Analysis. Undergraduate Thesis, Department of Sociology, Dhaka College.";

export default function Footer({ language = "bn" }) {
  const [copied, setCopied] = useState(false);
  const isEnglish = language === "en";

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(CITATION_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <footer className="topo-pattern mt-16 border-t border-emerald-900 bg-emerald-950 text-white">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 border-b border-emerald-800/80 pb-10 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:pb-12">
          {/* Column 1: Monograph Colophon */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400 font-display text-lg font-bold text-emerald-950">
                জ
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  {isEnglish
                    ? "Jhoom · Highland Monograph"
                    : "জুম ও পার্বত্য চট্টগ্রাম গবেষণা"}
                </p>
                <p className="font-mono-folio text-[11px] uppercase tracking-widest text-emerald-300">
                  22°38′N 92°12′E · CHT, Bangladesh
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/90">
              {isEnglish
                ? "Field research monograph and 17-chapter sourced knowledge base examining shifting cultivation, the 1960–62 Kaptai displacement, customary land rights, and political ecology."
                : "রাঙ্গামাটি, খাগড়াছড়ি ও বান্দরবানে স্থানান্তরিত জুম কৃষি, ১৯৬০–৬২ সালের কাপ্তাই বাঁধ বাস্তুচ্যুতি, প্রথাগত ভূমি অধিকার এবং রাজনৈতিক বাস্তুবিদ্যা নিয়ে মাঠপর্যায়ের থিসিস ও ১৭ অধ্যায়ের জ্ঞানভাণ্ডার।"}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 font-mono-folio text-[11px] text-emerald-100">
              <span className="rounded-md border border-emerald-800 bg-emerald-900/70 px-2.5 py-1">
                n = 300 HH
              </span>
              <span className="rounded-md border border-emerald-800 bg-emerald-900/70 px-2.5 py-1">
                30 IDIs
              </span>
              <span className="rounded-md border border-emerald-800 bg-emerald-900/70 px-2.5 py-1">
                9 FGDs · 15 Plots
              </span>
            </div>
          </div>

          {/* Column 2: Thesis Sections */}
          <div>
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-amber-300">
              {isEnglish ? "Thesis Chapters" : "থিসিস অধ্যায়সমূহ"}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100">
              <li>
                <Link href="/#abstract" className="transition hover:text-white hover:underline">
                  {isEnglish ? "Abstract & Ethics" : "সারসংক্ষেপ ও নৈতিকতা"}
                </Link>
              </li>
              <li>
                <Link href="/#jhum" className="transition hover:text-white hover:underline">
                  {isEnglish ? "The 5-Stage Jhum Cycle" : "জুম চাষের ৫টি ধাপ"}
                </Link>
              </li>
              <li>
                <Link href="/#chapter1" className="transition hover:text-white hover:underline">
                  {isEnglish ? "Ch. 1–2 · Context & Literature" : "অধ্যায় ১–২ · পটভূমি ও সাহিত্য"}
                </Link>
              </li>
              <li>
                <Link href="/#chapter3" className="transition hover:text-white hover:underline">
                  {isEnglish ? "Ch. 3 · Mixed Methodology" : "অধ্যায় ৩ · গবেষণা পদ্ধতি"}
                </Link>
              </li>
              <li>
                <Link href="/#chapter4" className="transition hover:text-white hover:underline">
                  {isEnglish ? "Ch. 4 · Empirical Findings" : "অধ্যায় ৪ · উপাত্ত ও বিশ্লেষণ"}
                </Link>
              </li>
              <li>
                <Link href="/#chapter5" className="transition hover:text-white hover:underline">
                  {isEnglish ? "Ch. 5 · Policy Blueprint" : "অধ্যায় ৫ · নীতিগত সুপারিশ"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Hill Districts */}
          <div>
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-amber-300">
              {isEnglish ? "District Gazetteers" : "পার্বত্য জেলাসমূহ"}
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/rangamati" className="group block">
                  <span className="font-medium text-white group-hover:text-emerald-300">
                    {isEnglish ? "Rangamati Hill District" : "রাঙ্গামাটি পার্বত্য জেলা"}
                  </span>
                  <span className="block text-xs text-emerald-200/80">
                    {isEnglish
                      ? "Chakma Circle · Pop. 647,586"
                      : "চাকমা সার্কেল · জনসংখ্যা ৬,৪৭,৫৮৬"}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/khagrachhari" className="group block">
                  <span className="font-medium text-white group-hover:text-emerald-300">
                    {isEnglish ? "Khagrachhari Hill District" : "খাগড়াছড়ি পার্বত্য জেলা"}
                  </span>
                  <span className="block text-xs text-emerald-200/80">
                    {isEnglish
                      ? "Mong Circle · Pop. 714,119"
                      : "মং সার্কেল · জনসংখ্যা ৭,১৪,১১৯"}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/bandarban" className="group block">
                  <span className="font-medium text-white group-hover:text-emerald-300">
                    {isEnglish ? "Bandarban Hill District" : "বান্দরবান পার্বত্য জেলা"}
                  </span>
                  <span className="block text-xs text-emerald-200/80">
                    {isEnglish
                      ? "Bohmong Circle · Pop. 481,106"
                      : "বোমাং সার্কেল · জনসংখ্যা ৪,৮১,১০৬"}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Knowledge Base */}
          <div>
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-amber-300">
              {isEnglish ? "Research Archive" : "গবেষণা জ্ঞানভাণ্ডার"}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100">
              <li>
                <Link href="/research" className="font-semibold text-white transition hover:text-emerald-300">
                  {isEnglish ? "All 18 Sourced Documents →" : "সকল ১৮টি নথি ও সার্চ →"}
                </Link>
              </li>
              <li>
                <Link href="/research/02-history" className="transition hover:text-white hover:underline">
                  {isEnglish ? "02 · History & Kaptai Dam" : "০২ · ইতিহাস ও কাপ্তাই বাঁধ"}
                </Link>
              </li>
              <li>
                <Link href="/research/03-indigenous-communities" className="transition hover:text-white hover:underline">
                  {isEnglish ? "03 · Indigenous Communities" : "০৩ · ১১টি ক্ষুদ্র নৃগোষ্ঠী"}
                </Link>
              </li>
              <li>
                <Link href="/research/06-agriculture" className="transition hover:text-white hover:underline">
                  {isEnglish ? "06 · Jhum & Plough Agriculture" : "০৬ · জুম ও লাঙল কৃষি"}
                </Link>
              </li>
              <li>
                <Link href="/research/14-statistics" className="transition hover:text-white hover:underline">
                  {isEnglish ? "14 · BBS 2022 Census Tables" : "১৪ · বিবিএস ২০২২ পরিসংখ্যান"}
                </Link>
              </li>
              <li>
                <Link href="/research/17-bibliography" className="transition hover:text-white hover:underline">
                  {isEnglish ? "17 · Master Bibliography" : "১৭ · পূর্ণাঙ্গ তথ্যসূত্র তালিকা"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Citation Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-emerald-800 bg-emerald-900/60 p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="min-w-0">
            <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-amber-300">
              {isEnglish ? "Suggested Academic Citation" : "একাডেমিক উদ্ধৃতি (APA)"}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-50">
              {CITATION_TEXT}
            </p>
          </div>
          <button
            type="button"
            onClick={copyCitation}
            className="w-full shrink-0 rounded-lg bg-emerald-400 px-4 py-2.5 font-mono-folio text-xs font-semibold text-emerald-950 transition hover:bg-emerald-300 sm:w-auto sm:py-2"
          >
            {copied
              ? isEnglish
                ? "✓ Copied"
                : "✓ কপি হয়েছে"
              : isEnglish
              ? "Copy Citation"
              : "উদ্ধৃতি কপি করুন"}
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center text-xs text-emerald-200/80 sm:flex-row sm:text-left">
          <p>
            © ২০২৪ ওয়াসেক আরাফাত · সমাজবিজ্ঞান বিভাগ, ঢাকা কলেজ (Department of
            Sociology, Dhaka College)
          </p>
          <p className="font-mono-folio text-[11px]">
            Chittagong Hill Tracts Political Ecology Archive
          </p>
        </div>
      </div>
    </footer>
  );
}
