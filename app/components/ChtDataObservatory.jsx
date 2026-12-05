"use client";

import { useState } from "react";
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
  Legend,
  ResponsiveContainer,
} from "recharts";
import Reveal from "./Reveal";
import ChtSchematicMap from "./ChtSchematicMap";
import {
  CRITICAL_AUDITS,
  DISTRICT_UPAZILAS,
  DISTRICT_POPULATION_2022,
  HISTORICAL_POPULATION_SERIES,
  INDIGENOUS_SHARES_2022,
  MAJOR_COMMUNITIES_BY_DISTRICT,
  RELIGION_COMPOSITION_2022,
  ELEVEN_COMMUNITIES,
  JHUM_AREA_TREND,
  AGRICULTURE_2026_STATS,
  LAND_COVER_SERIES,
  HOUSEHOLD_SERVICES_2022,
  ACCORD_ASSESSMENTS,
  ENVIRONMENTAL_RISKS,
  DETAILED_TOURIST_SPOTS,
  NOTED_MARKETS_CRAFTS,
  TOURISM_ETHICS_ISSUES,
  FULL_CHRONOLOGY,
  CULTURAL_PILLARS,
  NOTABLE_PERSONALITIES,
  FUTURE_RESEARCH_AGENDA,
  GLOSSARY_TERMS,
  RESEARCH_CHECKLIST,
} from "@/lib/cht-database";

const fmt = new Intl.NumberFormat("en-US");

const tooltipStyle = {
  backgroundColor: "#ffffff",
  borderColor: "#e7e5e4",
  borderRadius: "12px",
  color: "#1c1917",
  fontSize: "13px",
  boxShadow: "0 12px 28px -8px rgba(0,0,0,0.14)",
};

const FAMILY_FILTERS = [
  { id: "ALL", en: "All 11 Communities", bn: "সকল ১১টি সম্প্রদায়" },
  { id: "Indo-Aryan", en: "Indo-Aryan (2)", bn: "ইন্দো-আর্য (২)" },
  { id: "Arakanese", en: "Arakanese (1)", bn: "আরাকানি (১)" },
  { id: "Tibeto-Burman", en: "Bodo-Garo (1)", bn: "বোডো-গারো (১)" },
  { id: "Kuki-Chin", en: "Kuki-Chin (5)", bn: "কুকি-চিন (৫)" },
  { id: "OTHER", en: "Mru & Luish (2)", bn: "ম্রু ও লুইশ (২)" },
];

const PERSON_FILTERS = [
  { id: "ALL", bn: "সকল ব্যক্তিত্ব (১৬)", en: "All (16)" },
  { id: "customary", bn: "রীতিগত নেতৃত্ব (৪)", en: "Customary Chiefs (4)" },
  { id: "politics", bn: "রাজনীতি ও অধিকার (৪)", en: "Politics & Rights (4)" },
  { id: "spiritual", bn: "আধ্যাত্মিক (২)", en: "Spiritual (2)" },
  { id: "sports", bn: "ক্রীড়া তারকা (৩)", en: "Sports Icons (3)" },
  { id: "arts", bn: "শিল্প ও সাহিত্য (৩)", en: "Arts & Literature (3)" },
];

const PERSON_TONES = {
  customary: {
    avatar: "bg-emerald-900 text-amber-300",
    badge: "bg-emerald-100 text-emerald-900 border-emerald-200",
  },
  politics: {
    avatar: "bg-teal-900 text-white",
    badge: "bg-teal-50 text-teal-900 border-teal-200",
  },
  spiritual: {
    avatar: "bg-amber-700 text-white",
    badge: "bg-amber-100 text-amber-950 border-amber-200",
  },
  sports: {
    avatar: "bg-emerald-700 text-white",
    badge: "bg-emerald-50 text-emerald-900 border-emerald-300",
  },
  arts: {
    avatar: "bg-stone-900 text-amber-300",
    badge: "bg-stone-100 text-stone-800 border-stone-300",
  },
};

const TOURISM_FILTERS = [
  { id: "ALL", bn: "সকল পর্যটন স্থান (১৮)", en: "All Spots (18)" },
  { id: "rangamati", bn: "রাঙামাটি (৬)", en: "Rangamati (6)" },
  { id: "bandarban", bn: "বান্দরবান (৭)", en: "Bandarban (7)" },
  { id: "khagrachhari", bn: "খাগড়াছড়ি (৫)", en: "Khagrachhari (5)" },
];

const DISTRICT_BADGE = {
  rangamati: "bg-emerald-100 text-emerald-900 border-emerald-200",
  bandarban: "bg-amber-100 text-amber-950 border-amber-200",
  khagrachhari: "bg-teal-100 text-teal-900 border-teal-200",
};

export default function ChtDataObservatory({ isEnglish = false }) {
  const [districtChartMode, setDistrictChartMode] = useState("total");
  const [literacyChartMode, setLiteracyChartMode] = useState("sex");
  const [familyFilter, setFamilyFilter] = useState("ALL");
  const [personFilter, setPersonFilter] = useState("ALL");
  const [tourismFilter, setTourismFilter] = useState("ALL");
  const [checkedItems, setCheckedItems] = useState({});

  const filteredSpots =
    tourismFilter === "ALL"
      ? DETAILED_TOURIST_SPOTS
      : DETAILED_TOURIST_SPOTS.filter((s) => s.district === tourismFilter);

  const filteredCommunities =
    familyFilter === "ALL"
      ? ELEVEN_COMMUNITIES
      : familyFilter === "OTHER"
      ? ELEVEN_COMMUNITIES.filter(
          (c) => c.family === "Mruic / Distinct" || c.family === "Luish"
        )
      : ELEVEN_COMMUNITIES.filter((c) => c.family === familyFilter);

  const filteredPeople =
    personFilter === "ALL"
      ? NOTABLE_PERSONALITIES
      : NOTABLE_PERSONALITIES.filter((p) => p.category === personFilter);

  const toggleCheck = (idx) =>
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* ══ SECTION A · GEOGRAPHIC MAP, 26 UPAZILAS & DATA AUDIT ══ */}
      <section id="geography-map" className="scroll-mt-24 space-y-6 sm:space-y-8">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              {isEnglish
                ? "REGIONAL DATABASE (1900–2026) · VERIFIED 5 DEC 2026"
                : "পার্বত্য চট্টগ্রাম গবেষণা ভাণ্ডার (১৯০০–২০২৬) · তথ্য হালনাগাদ: ৫ ডিসেম্বর ২০২৬"}
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-stone-900 sm:text-3xl lg:text-4xl">
              {isEnglish
                ? "Geographic Orientation, 26 Upazilas & Data Audit"
                : "ভৌগোলিক অবস্থান, ২৬টি উপজেলা ও তথ্য-নিরীক্ষা"}
            </h2>
            <p className="mt-2 text-stone-600">
              {isEnglish
                ? "Spanning ~13,295 km² across Rangamati, Bandarban and Khagrachhari, bordering Tripura, Mizoram and Myanmar."
                : "প্রায় ১৩,২৯৫ বর্গকিমি জুড়ে রাঙামাটি, বান্দরবান ও খাগড়াছড়ি — ভারতের ত্রিপুরা ও মিজোরাম এবং মিয়ানমার সীমান্তঘেঁষা বাংলাদেশের প্রধান পাহাড়ি অঞ্চল।"}
            </p>
          </div>
        </Reveal>

        {/* Landscape Banner Photo */}
        <Reveal>
          <figure className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-emerald-950 shadow-sm">
            <div className="relative min-h-[260px] w-full sm:h-80">
              <Image
                src="/cht-misty-hills.jpg"
                alt="পার্বত্য চট্টগ্রামের কুয়াশাচ্ছন্ন পাহাড়শ্রেণি ও উপত্যকা"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/45 to-transparent" />
              <div className="relative z-10 flex min-h-[260px] flex-col justify-end gap-3 p-4 sm:absolute sm:bottom-5 sm:left-5 sm:right-5 sm:min-h-0 sm:flex-row sm:items-end sm:justify-between sm:p-0">
                <div>
                  <span className="inline-block rounded bg-emerald-400 px-2.5 py-0.5 font-mono-folio text-[10px] font-bold uppercase tracking-wider text-emerald-950">
                    ১৩,২৯৫ বর্গকিমি · ২৬টি উপজেলা · ১১টি স্বীকৃত ক্ষুদ্র নৃগোষ্ঠী
                  </span>
                  <p className="font-display mt-2 text-xl font-semibold text-white sm:text-2xl">
                    {isEnglish
                      ? "Folded Sandstone Ridges, Valleys & Three Customary Circles"
                      : "ভাঁজযুক্ত বেলেপাথর পাহাড়, উপত্যকা ও তিন রীতিগত সার্কেল"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 font-mono-folio text-xs text-emerald-100">
                  <span className="rounded-lg border border-emerald-700/80 bg-emerald-950/80 px-3 py-1.5">
                    মোট ১৮,৪২,৮১১
                  </span>
                  <span className="rounded-lg border border-emerald-700/80 bg-emerald-950/80 px-3 py-1.5">
                    সাক্ষরতা ৬৯.৬০% (৭+)
                  </span>
                </div>
              </div>
            </div>
          </figure>
        </Reveal>

        {/* Schematic Orientation Map */}
        <Reveal>
          <ChtSchematicMap isEnglish={isEnglish} />
        </Reveal>

        {/* All 26 Upazilas Table */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-4">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                প্রশাসনিক ভূগোল · বিবিএস ২০২২ মানচিত্র অনুযায়ী ২৬টি উপজেলা
              </p>
              <h3 className="font-display mt-0.5 text-xl font-semibold text-stone-900">
                {isEnglish ? "All 26 Upazilas by District" : "তিন পার্বত্য জেলার ২৬টি উপজেলার তালিকা"}
              </h3>
            </div>
            <div className="divide-y divide-stone-200">
              {DISTRICT_UPAZILAS.map((d) => (
                <div key={d.districtEn} className="grid gap-3 px-6 py-4 sm:grid-cols-[170px_1fr] sm:items-start">
                  <div>
                    <p className="font-display text-lg font-semibold text-stone-900">
                      {isEnglish ? d.districtEn : d.districtBn}
                    </p>
                    <span className="font-mono-folio text-xs text-emerald-800">
                      {isEnglish ? `${d.count} Upazilas` : `${d.count}টি উপজেলা`}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(isEnglish ? d.upazilasEn : d.upazilasBn).map((u) => (
                      <span
                        key={u}
                        className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-800"
                      >
                        {u}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Critical Data Audit & Corrections */}
        <Reveal>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-7">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-amber-900">
              ⚠ গুরুত্বপূর্ণ তথ্য-নিরীক্ষা ও সংশোধনী (Audit &amp; Reconciliation)
            </p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-stone-900">
              {isEnglish
                ? "Verified Corrections & Statistical Reconciliation"
                : "উৎস যাচাইকৃত সংশোধনী ও পরিসংখ্যানগত সমন্বয় নোট"}
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {CRITICAL_AUDITS.map((item) => (
                <div
                  key={item.topicEn}
                  className="rounded-xl border border-amber-200/80 bg-white p-4"
                >
                  <p className="text-sm font-semibold text-stone-900">
                    {isEnglish ? item.topicEn : item.topicBn}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-700">
                    {isEnglish ? item.noteEn : item.noteBn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══ SECTION B · BBS 2022 & 1901–2022 ANIMATED CHARTS ══ */}
      <section id="census-charts" className="scroll-mt-24 space-y-8">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              বিবিএস জনশুমারি ২০২২ ও ১৯০১–২০২২ · ইন্টারেক্টিভ বার ও পাই চার্ট
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              {isEnglish
                ? "Demographic, Historical & Religious Charts"
                : "জনমিতি, ঐতিহাসিক প্রবৃদ্ধি, জাতিগোষ্ঠী ও ধর্মীয় চার্টসমূহ"}
            </h2>
          </div>
        </Reveal>

        {/* Row 1: Fig 1 (District Pop Bar) + Fig 2 (1901–2022 Historical Line/Area) */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Fig 1: District Bar Chart */}
          <Reveal delay={40}>
            <div className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                    চিত্র ১ · বার চার্ট (বিবিএস ২০২২)
                  </span>
                  <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setDistrictChartMode("total")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        districtChartMode === "total"
                          ? "bg-white text-emerald-950 shadow-2xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {isEnglish ? "Total" : "মোট জনসংখ্যা"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDistrictChartMode("split")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        districtChartMode === "split"
                          ? "bg-white text-emerald-950 shadow-2xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {isEnglish ? "Ethnic vs Bengali %" : "ক্ষুদ্র নৃগোষ্ঠী বনাম বাঙালি %"}
                    </button>
                  </div>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold text-stone-900">
                  {isEnglish
                    ? "Population by CHT District (2022)"
                    : "তিন পার্বত্য জেলার জনসংখ্যা তুলনা (২০২২)"}
                </h3>
                <p className="mt-1 text-xs text-stone-600">
                  {districtChartMode === "total"
                    ? "খাগড়াছড়িতে সর্বাধিক (৭,১৪,১১৯), রাঙামাটিতে ৬,৪৭,৫৮৬ এবং বান্দরবানে ৪,৮১,১০৬ জন।"
                    : "রাঙামাটিতে ক্ষুদ্র নৃগোষ্ঠী ৫৭.৫৮%, বান্দরবানে বাঙালি ৫৮.৮৫% ও খাগড়াছড়িতে বাঙালি ৫১.০৭%।"}
                </p>
              </div>

              <div className="mt-5 h-[230px] sm:h-[265px]">
                <ResponsiveContainer width="100%" height="100%">
                  {districtChartMode === "total" ? (
                    <BarChart data={DISTRICT_POPULATION_2022} maxBarSize={50}>
                      <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey={isEnglish ? "district" : "bn"} tick={{ fill: "#44403c", fontSize: 12 }} />
                      <YAxis tickFormatter={(v) => `${Math.round(v / 1000)}k`} tick={{ fill: "#57534e", fontSize: 12 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => [fmt.format(v), "জনসংখ্যা"]} />
                      <Bar dataKey="population" radius={[10, 10, 0, 0]} isAnimationActive animationDuration={850}>
                        {DISTRICT_POPULATION_2022.map((d) => (
                          <Cell key={d.district} fill={d.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  ) : (
                    <BarChart data={DISTRICT_POPULATION_2022} maxBarSize={28}>
                      <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey={isEnglish ? "district" : "bn"} tick={{ fill: "#44403c", fontSize: 12 }} />
                      <YAxis unit="%" domain={[0, 70]} tick={{ fill: "#57534e", fontSize: 12 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [`${v}%`, name]} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Bar dataKey="indigenousPct" name="ক্ষুদ্র নৃগোষ্ঠী (%)" fill="#065f46" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={850} />
                      <Bar dataKey="bengaliPct" name="বাঙালি (%)" fill="#d97706" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={850} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          {/* Fig 2: Historical Population Growth 1901–2022 */}
          <Reveal delay={100}>
            <div className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
              <div>
                <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                  চিত্র ২ · ঐতিহাসিক রেখাচিত্র (১৯০১–২০২২)
                </span>
                <h3 className="font-display mt-2 text-xl font-semibold text-stone-900">
                  {isEnglish
                    ? "CHT Population Growth, 1901–2022"
                    : "পার্বত্য চট্টগ্রামে ঐতিহাসিক জনসংখ্যা বৃদ্ধি (১৯০১–২০২২)"}
                </h3>
                <p className="mt-1 text-xs text-stone-600">
                  ১৯০১ সালে ১.২৫ লক্ষ থেকে ২০২২ সালে ১৮.৪৩ লক্ষ (BIISS ২০২৫ সংকলিত ধারা + ২০২২ বিবিএস সরকারি মোট; ১.৬৫ মিলিয়ন অসংগতি সংশোধিত)।
                </p>
              </div>

              <div className="mt-5 h-[265px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={HISTORICAL_POPULATION_SERIES} margin={{ top: 10, right: 12, left: 0, bottom: 4 }}>
                    <defs>
                      <linearGradient id="popGrowthFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#065f46" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#065f46" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" />
                    <XAxis dataKey={isEnglish ? "yearEn" : "year"} tick={{ fill: "#57534e", fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} tick={{ fill: "#57534e", fontSize: 11 }} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [fmt.format(v), "মোট জনসংখ্যা"]} />
                    <Area
                      type="monotone"
                      dataKey="pop"
                      stroke="#065f46"
                      strokeWidth={2.5}
                      fill="url(#popGrowthFill)"
                      isAnimationActive
                      animationDuration={950}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Fig 3 (Small-Ethnic Pie Chart) + Fig 4 (Religious Pie/Donut Chart) */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Fig 3: Indigenous Community Pie Chart */}
          <Reveal delay={40}>
            <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
              <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                চিত্র ৩ · পাই চার্ট (বিবিএস থিম্যাটিক রিপোর্ট ২০২২)
              </span>
              <h3 className="font-display mt-2 text-xl font-semibold text-stone-900">
                {isEnglish
                  ? "Small-Ethnic Group Composition (n = 920,248)"
                  : "ক্ষুদ্র নৃগোষ্ঠী জনসংখ্যার সম্প্রদায়ভিত্তিক অংশ (৯,২০,২৪৮)"}
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                চাকমা ৪৯.৪৪%, মারমা ২২.৮০%, ত্রিপুরা ১৪.৪৯%, ম্রো ৫.৬২%, তঞ্চঙ্গ্যা ৪.৬৭%, অন্যান্য ১.৬৫% ও বম ১.৩৪%।
              </p>

              <div className="mt-5 grid items-center gap-4 sm:grid-cols-[200px_1fr]">
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={INDIGENOUS_SHARES_2022}
                        dataKey="share"
                        nameKey={isEnglish ? "name" : "bn"}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={88}
                        paddingAngle={2.5}
                        isAnimationActive
                        animationDuration={900}
                      >
                        {INDIGENOUS_SHARES_2022.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "অংশ"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <ul className="space-y-1.5 text-xs">
                  {INDIGENOUS_SHARES_2022.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5"
                    >
                      <span className="flex items-center gap-2 font-medium text-stone-800">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-xs" style={{ backgroundColor: item.color }} />
                        <span>{isEnglish ? item.name : item.bn}</span>
                      </span>
                      <span className="font-mono-folio font-semibold text-stone-900">
                        {item.share.toFixed(2)}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Fig 4: Religious Composition Pie Chart + Exact Breakdown */}
          <Reveal delay={100}>
            <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
              <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                চিত্র ৪ · পাই চার্ট (বিবিএস ২০২২ — আঞ্চলিক মোট)
              </span>
              <h3 className="font-display mt-2 text-xl font-semibold text-stone-900">
                {isEnglish
                  ? "Religious Composition of the CHT (2022)"
                  : "পার্বত্য চট্টগ্রামের ধর্মীয় বিন্যাস (২০২২)"}
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                মুসলিম ৪৪.৫৭%, বৌদ্ধ ৪১.৭৫%, হিন্দু ৯.১৯%, খ্রিস্টান ৩.২৬% এবং অন্যান্য ১.২৩%। (আঞ্চলিক গড়; জাতিসত্তা থেকে একক ধর্ম অনুমান করা উচিত নয়।)
              </p>

              <div className="mt-5 grid items-center gap-4 sm:grid-cols-[200px_1fr]">
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={RELIGION_COMPOSITION_2022}
                        dataKey="share"
                        nameKey={isEnglish ? "name" : "bn"}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={88}
                        paddingAngle={2.5}
                        isAnimationActive
                        animationDuration={900}
                      >
                        {RELIGION_COMPOSITION_2022.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "জনসংখ্যার অংশ"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <ul className="space-y-2 text-xs">
                  {RELIGION_COMPOSITION_2022.map((r) => (
                    <li
                      key={r.name}
                      className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2"
                    >
                      <span className="flex items-center gap-2 font-medium text-stone-800">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-xs" style={{ backgroundColor: r.color }} />
                        <span>{isEnglish ? r.name : r.bn}</span>
                      </span>
                      <span className="font-mono-folio font-semibold text-stone-900">
                        {r.share.toFixed(2)}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Fig 5: Grouped Bar Chart — Major 3 Communities by District */}
        <Reveal>
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
            <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
              চিত্র ৫ · গ্রুপড বার চার্ট (বিবিএস ২০২২ জেলা প্রতিবেদন)
            </span>
            <h3 className="font-display mt-1.5 text-xl font-semibold text-stone-900">
              {isEnglish
                ? "Chakma, Marma & Tripura Distribution Across the Three Districts"
                : "তিন জেলায় চাকমা, মারমা ও ত্রিপুরা জনসংখ্যার তুলনামূলক বণ্টন"}
            </h3>
            <p className="mt-1 text-xs text-stone-600">
              রাঙামাটি (২,৭৬,০৪৮) ও খাগড়াছড়িতে (১,৭৫,১৬৫) চাকমা সর্বাধিক; বান্দরবানে মারমা প্রধান (৮৪,১৭০) এবং খাগড়াছড়িতে দেশের বৃহত্তম ত্রিপুরা জনবসতি (৯৮,৫০০)।
            </p>
            <div className="mt-5 h-[235px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MAJOR_COMMUNITIES_BY_DISTRICT} maxBarSize={28}>
                  <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey={isEnglish ? "community" : "bn"} tick={{ fill: "#1c1917", fontSize: 13, fontWeight: 600 }} />
                  <YAxis tickFormatter={(v) => `${Math.round(v / 1000)}k`} tick={{ fill: "#57534e", fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [fmt.format(v), name]} />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="rangamati" name="রাঙামাটি" fill="#065f46" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={850} />
                  <Bar dataKey="khagrachhari" name="খাগড়াছড়ি" fill="#0d9488" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={850} />
                  <Bar dataKey="bandarban" name="বান্দরবান" fill="#d97706" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={850} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══ SECTION C · LITERACY (AGE 7+) & HOUSEHOLD INFRASTRUCTURE (2022) ══ */}
      <section id="literacy-services" className="scroll-mt-24 space-y-8">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              শিক্ষা, সাক্ষরতা ও মৌলিক খানা সেবা · বিবিএস ২০২২
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              {isEnglish
                ? "Literacy Gaps (Age 7+) & Household Infrastructure"
                : "সাক্ষরতার হার (৭+ বছর) ও খানা-অবকাঠামো সূচক (২০২২)"}
            </h2>
            <p className="mt-2 text-stone-600">
              তিন পার্বত্য জেলার গড় সাক্ষরতা ৬৯.৬০%। বান্দরবানে গ্রামীণ সাক্ষরতা (৫৪.৯৯%) ও শহরের সাক্ষরতার (৭৬.১৮%) মধ্যে ২১ শতাংশেরও বেশি ব্যবধান।
            </p>
          </div>
        </Reveal>

        {/* Row 1: Balanced 2-Column Literacy Chart + Scorecard */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Fig 6: Literacy Grouped Bar Chart */}
          <Reveal delay={40}>
            <div className="flex h-full min-w-0 flex-col rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                    চিত্র ৬ · সাক্ষরতা বার চার্ট (৭+ বছর)
                  </span>
                  <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setLiteracyChartMode("sex")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        literacyChartMode === "sex"
                          ? "bg-white text-emerald-950 shadow-2xs"
                          : "text-stone-600"
                      }`}
                    >
                      পুরুষ বনাম নারী
                    </button>
                    <button
                      type="button"
                      onClick={() => setLiteracyChartMode("area")}
                      className={`rounded-md px-2.5 py-1 transition ${
                        literacyChartMode === "area"
                          ? "bg-white text-emerald-950 shadow-2xs"
                          : "text-stone-600"
                      }`}
                    >
                      গ্রাম বনাম শহর
                    </button>
                  </div>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold text-stone-900">
                  জেলাভিত্তিক সাক্ষরতার হার (২০২২)
                </h3>
                <p className="mt-1 text-xs text-stone-600">
                  {literacyChartMode === "sex"
                    ? "তিন জেলাতেই পুরুষের তুলনায় নারীর সাক্ষরতা ১০–১৩ শতাংশ কম।"
                    : "তিন জেলাতেই শহরাঞ্চলে সাক্ষরতা ৭৫%+ হলেও বান্দরবানের গ্রামীণ হার মাত্র ৫৪.৯৯%।"}
                </p>
              </div>

              <div className="mt-5 h-[255px] flex-1 sm:min-h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  {literacyChartMode === "sex" ? (
                    <BarChart data={DISTRICT_POPULATION_2022} maxBarSize={24}>
                      <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="bn" tick={{ fill: "#44403c", fontSize: 12 }} />
                      <YAxis unit="%" domain={[0, 90]} tick={{ fill: "#57534e", fontSize: 12 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [`${v}%`, name]} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Bar dataKey="literacyAll" name="মোট (%)" fill="#065f46" radius={[5, 5, 0, 0]} isAnimationActive />
                      <Bar dataKey="literacyMale" name="পুরুষ (%)" fill="#0d9488" radius={[5, 5, 0, 0]} isAnimationActive />
                      <Bar dataKey="literacyFemale" name="নারী (%)" fill="#d97706" radius={[5, 5, 0, 0]} isAnimationActive />
                    </BarChart>
                  ) : (
                    <BarChart data={DISTRICT_POPULATION_2022} maxBarSize={28}>
                      <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="bn" tick={{ fill: "#44403c", fontSize: 12 }} />
                      <YAxis unit="%" domain={[0, 90]} tick={{ fill: "#57534e", fontSize: 12 }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [`${v}%`, name]} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Bar dataKey="literacyRural" name="গ্রামীণ (%)" fill="#d97706" radius={[5, 5, 0, 0]} isAnimationActive />
                      <Bar dataKey="literacyUrban" name="শহর (%)" fill="#065f46" radius={[5, 5, 0, 0]} isAnimationActive />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Key Insights Strip */}
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-stone-100 pt-3.5 text-center">
                <div className="rounded-lg bg-stone-50 px-2 py-2">
                  <p className="text-[10px] font-medium text-stone-500">সর্বোচ্চ মোট</p>
                  <p className="font-mono-folio text-xs font-bold text-emerald-900">৭১.৮০%</p>
                  <p className="text-[10px] text-stone-600">খাগড়াছড়ি</p>
                </div>
                <div className="rounded-lg bg-amber-50/80 px-2 py-2">
                  <p className="text-[10px] font-medium text-amber-900">সর্বনিম্ন গ্রামীণ</p>
                  <p className="font-mono-folio text-xs font-bold text-amber-950">৫৪.৯৯%</p>
                  <p className="text-[10px] text-amber-800">বান্দরবান</p>
                </div>
                <div className="rounded-lg bg-emerald-50/70 px-2 py-2">
                  <p className="text-[10px] font-medium text-emerald-800">আঞ্চলিক গড়</p>
                  <p className="font-mono-folio text-xs font-bold text-emerald-950">৬৯.৬০%</p>
                  <p className="text-[10px] text-emerald-800">তিন জেলা</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Table 4: Literacy Visual Scorecard (Zero-Scrollbar Design) */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-stone-50 px-5 py-3">
                <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                  সারণি ৪ · সাক্ষরতার হার (৭+ বছর, বিবিএস ২০২২)
                </p>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono-folio text-[10px] font-semibold text-emerald-900">
                  গড় ৬৯.৬০%
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between divide-y divide-stone-100 p-4 sm:p-5">
                {DISTRICT_POPULATION_2022.map((d) => {
                  const lowRural = d.literacyRural < 60;
                  return (
                    <div
                      key={d.district}
                      className="py-3.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: d.color }}
                          />
                          <span className="font-display text-base font-semibold text-stone-900">
                            {d.bn}
                          </span>
                        </div>
                        <span className="rounded-full bg-emerald-950 px-2.5 py-0.5 font-mono-folio text-xs font-semibold tabular-nums text-amber-300">
                          মোট {d.literacyAll.toFixed(2)}%
                        </span>
                      </div>

                      {/* Overall Literacy Bar */}
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-100">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${d.literacyAll}%`,
                            backgroundColor: d.color,
                          }}
                        />
                      </div>

                      {/* 4-Metric Compact Grid (Never Overflows) */}
                      <dl className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        <div className="rounded-lg border border-stone-200/80 bg-stone-50 px-2.5 py-1.5">
                          <dt className="text-[10px] font-medium text-stone-500">পুরুষ</dt>
                          <dd className="font-mono-folio text-xs font-semibold tabular-nums text-stone-900">
                            {d.literacyMale.toFixed(2)}%
                          </dd>
                        </div>
                        <div className="rounded-lg border border-stone-200/80 bg-stone-50 px-2.5 py-1.5">
                          <dt className="text-[10px] font-medium text-stone-500">নারী</dt>
                          <dd className="font-mono-folio text-xs font-semibold tabular-nums text-stone-900">
                            {d.literacyFemale.toFixed(2)}%
                          </dd>
                        </div>
                        <div
                          className={`rounded-lg border px-2.5 py-1.5 ${
                            lowRural
                              ? "border-amber-200 bg-amber-50/80"
                              : "border-stone-200/80 bg-stone-50"
                          }`}
                        >
                          <dt
                            className={`text-[10px] font-medium ${
                              lowRural ? "text-amber-900" : "text-stone-500"
                            }`}
                          >
                            গ্রাম
                          </dt>
                          <dd
                            className={`font-mono-folio text-xs font-semibold tabular-nums ${
                              lowRural ? "text-amber-950" : "text-stone-900"
                            }`}
                          >
                            {d.literacyRural.toFixed(2)}%
                          </dd>
                        </div>
                        <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/60 px-2.5 py-1.5">
                          <dt className="text-[10px] font-medium text-emerald-800">শহর</dt>
                          <dd className="font-mono-folio text-xs font-semibold tabular-nums text-emerald-950">
                            {d.literacyUrban.toFixed(2)}%
                          </dd>
                        </div>
                      </dl>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Full-Width Household Services & Connectivity Grid (Table 5) */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-stone-50 px-5 py-3.5 sm:px-6">
              <div>
                <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                  সারণি ৫ · পার্বত্য চট্টগ্রামে খানা, জ্বালানি ও যোগাযোগ সূচক (বিবিএস ২০২২)
                </p>
                <h3 className="font-display mt-0.5 text-lg font-semibold text-stone-900 sm:text-xl">
                  বসতঘর, পানীয় জল, স্যানিটেশন, বিদ্যুৎ ও ডিজিটাল সংযোগ
                </h3>
              </div>
              <span className="font-mono-folio text-[11px] text-stone-500">
                ৭টি মৌলিক অবকাঠামো সূচক
              </span>
            </div>

            <div className="grid gap-3.5 p-4 sm:grid-cols-2 sm:p-6">
              {HOUSEHOLD_SERVICES_2022.map((h) => (
                <div
                  key={h.labelEn}
                  className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-3.5 transition hover:border-emerald-300 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded bg-emerald-100 px-1.5 py-0.5 font-mono-folio text-[10px] font-semibold text-emerald-900">
                        {h.groupBn}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-stone-900">
                        {h.labelBn}
                      </p>
                    </div>
                    <span className="font-mono-folio text-base font-bold tabular-nums text-emerald-800">
                      {h.pct.toFixed(2)}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-200/80">
                    <div
                      className="h-full rounded-full bg-emerald-700 transition-all duration-700"
                      style={{ width: `${h.pct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-stone-600">
                    {h.noteBn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══ SECTION D · 2026 DAE JHUM CONTRACTION & 1998–2018 LANDSAT LAND COVER ══ */}
      <section id="agri-landcover" className="scroll-mt-24 space-y-8">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              ২০২৬ কৃষি ও খাদ্য নিরাপত্তা + ১৯৯৮–২০১৮ উপগ্রহ ভূমি-আচ্ছাদন
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              জুম জমি সংকোচন, চালের ঘাটতি ও ভূমি-আচ্ছাদন পরিবর্তন
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Fig 7: Jhum Area Change 2020-21 to 2025-26 */}
          <Reveal delay={40}>
            <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
              <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                চিত্র ৭ · জুম আবাদ এলাকা হ্রাস (২০২০–২১ বনাম ২০২৫–২৬)
              </span>
              <h3 className="font-display mt-1.5 text-xl font-semibold text-stone-900">
                বান্দরবান ও রাঙামাটিতে জুম জমির পরিবর্তন (হেক্টর)
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                ডিএই বরাতে প্রথম আলো (৭ আগস্ট ২০২৬): বান্দরবানে জুম ৯,০২০ → ৮,১৭৪ হে. (ফলবাগান ৪৬,১০৪ → ৫১,৮৩২ হে.) এবং রাঙামাটিতে ৬,৫১০ → ৫,০০২ হে. (ফলবাগান ৩৫,৩১৮ → ৩৬,৯৯০ হে.)।
              </p>
              <div className="mt-5 h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={JHUM_AREA_TREND} maxBarSize={36}>
                    <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="districtBn" tick={{ fill: "#44403c", fontSize: 13, fontWeight: 600 }} />
                    <YAxis tick={{ fill: "#57534e", fontSize: 12 }} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [`${fmt.format(v)} হেক্টর`, name]} />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <Bar dataKey="jhum2020" name="২০২০–২১ (হেক্টর)" fill="#64748b" radius={[6, 6, 0, 0]} isAnimationActive />
                    <Bar dataKey="jhum2025" name="২০২৫–২৬ (হেক্টর)" fill="#d97706" radius={[6, 6, 0, 0]} isAnimationActive />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          {/* Fig 8: Landsat Land-Cover Stacked Bar Chart (1998–2018) */}
          <Reveal delay={100}>
            <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6">
              <span className="font-mono-folio text-[11px] font-semibold text-emerald-800">
                চিত্র ৮ · স্ট্যাকড বার চার্ট (চাকমা প্রমুখ ২০২৩, ল্যান্ডস্যাট)
              </span>
              <h3 className="font-display mt-1.5 text-xl font-semibold text-stone-900">
                পার্বত্য চট্টগ্রামে ভূমি-আচ্ছাদন শ্রেণি (১৯৯৮–২০১৮, বর্গকিমি)
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                মানচিত্রায়িত এলাকা ১৩,১৯৮.১৬ কিমি²। বন-শ্রেণি ৪২.২৫% (১৯৯৮) → ৩৮.২৫% (২০০৮) → ৬২.৭৭% (২০১৮); তবে বাগান ও খণ্ডিত বন থাকায় এটি অক্ষত প্রাকৃতিক বনের প্রমাণ নয়।
              </p>
              <div className="mt-5 h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={LAND_COVER_SERIES} maxBarSize={56}>
                    <CartesianGrid stroke="#e7e5e4" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="year" tick={{ fill: "#44403c", fontSize: 13, fontWeight: 600 }} />
                    <YAxis tick={{ fill: "#57534e", fontSize: 12 }} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [`${fmt.format(Math.round(v))} কিমি²`, name]} />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <Bar dataKey="forest" stackId="a" name="বন-শ্রেণি" fill="#065f46" isAnimationActive />
                    <Bar dataKey="grassland" stackId="a" name="ঘাসভূমি/ঝোপ" fill="#a3a86b" isAnimationActive />
                    <Bar dataKey="water" stackId="a" name="জলাভূমি" fill="#0d9488" isAnimationActive />
                    <Bar dataKey="bare" stackId="a" name="অনাবৃত/বসতি" fill="#b45309" radius={[6, 6, 0, 0]} isAnimationActive />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Table A4: 2026 DAE Agriculture & Food Deficit */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-4">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                সারণি A4 · ২০২৬ সালের কৃষি ও খাদ্যনিরাপত্তা পরিসংখ্যান (ডিএই / টিবিএস ও প্রথম আলো)
              </p>
            </div>
            {/* Mobile Cards (Zero-Scrollbar) */}
            <div className="divide-y divide-stone-200 md:hidden">
              {AGRICULTURE_2026_STATS.map((row) => (
                <div key={row.indicatorEn} className="space-y-1.5 p-4">
                  <p className="text-sm font-semibold text-stone-900">{row.indicatorBn}</p>
                  <p className="font-mono-folio text-xs font-semibold text-emerald-900">{row.valueBn}</p>
                  <p className="text-[11px] leading-relaxed text-stone-600">{row.sourceBn}</p>
                </div>
              ))}
            </div>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold uppercase tracking-wider text-stone-700">
                    <th className="px-5 py-3">কৃষি ও খাদ্য সূচক</th>
                    <th className="px-5 py-3">পরিসংখ্যান (২০২৬)</th>
                    <th className="px-5 py-3">উৎস ও নোট</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-800">
                  {AGRICULTURE_2026_STATS.map((row) => (
                    <tr key={row.indicatorEn} className="hover:bg-stone-50">
                      <td className="px-5 py-3 font-semibold text-stone-900">{row.indicatorBn}</td>
                      <td className="px-5 py-3 font-mono-folio text-xs font-semibold text-emerald-900 sm:text-sm">
                        {row.valueBn}
                      </td>
                      <td className="px-5 py-3 text-xs text-stone-600">{row.sourceBn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Environmental Risks Table */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-4">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                সারণি ৬ · পরিবেশগত ঝুঁকি ও গবেষণার অগ্রাধিকার
              </p>
            </div>
            {/* Mobile Cards */}
            <div className="divide-y divide-stone-200 md:hidden">
              {ENVIRONMENTAL_RISKS.map((r) => (
                <div key={r.riskEn} className="space-y-1.5 p-4">
                  <p className="text-sm font-semibold text-stone-900">{r.riskBn}</p>
                  <p className="text-xs leading-relaxed text-stone-700">{r.impactBn}</p>
                  <p className="rounded-lg bg-stone-50 px-2.5 py-1.5 text-[11px] text-stone-600">
                    <strong className="text-emerald-900">অগ্রাধিকার:</strong> {r.priorityBn}
                  </p>
                </div>
              ))}
            </div>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold uppercase tracking-wider text-stone-700">
                    <th className="px-5 py-3">ঝুঁকির ধরন</th>
                    <th className="px-5 py-3">পার্বত্য চট্টগ্রামে প্রভাব</th>
                    <th className="px-5 py-3">প্রমাণ ও গবেষণার অগ্রাধিকার</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-700">
                  {ENVIRONMENTAL_RISKS.map((r) => (
                    <tr key={r.riskEn} className="hover:bg-stone-50">
                      <td className="px-5 py-3 font-semibold text-stone-900">{r.riskBn}</td>
                      <td className="px-5 py-3">{r.impactBn}</td>
                      <td className="px-5 py-3 text-xs text-stone-600">{r.priorityBn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══ SECTION E · ALL STATISTICAL & COMPARATIVE TABLES (VISIBLE ON HOMEPAGE) ══ */}
      <section id="census-tables" className="scroll-mt-24 space-y-8">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              সম্পূর্ণ পরিসংখ্যান সারণি · বিবিএস ২০২২, ১১ গোষ্ঠী ও তিন জেলার তুলনা
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              জনশুমারি ২০২২, ১১ নৃগোষ্ঠীর জেলাভিত্তিক সংখ্যা ও তুলনামূলক সারণি
            </h2>
          </div>
        </Reveal>

        {/* Table 1: District Demographic Indicators 2022 */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-3.5">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                সারণি ১ · তিন জেলার জনশুমারি সূচক (২০২২)
              </p>
            </div>
            {/* Mobile Cards */}
            <div className="divide-y divide-stone-200 md:hidden">
              {DISTRICT_POPULATION_2022.map((row) => (
                <div key={row.district} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <Link href={row.href} className="font-display text-lg font-semibold text-emerald-950 underline decoration-emerald-300">
                      {row.bn} →
                    </Link>
                    <span className="font-mono-folio text-xs font-semibold text-stone-600">{row.areaBn}</span>
                  </div>
                  <dl className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-stone-50 px-2.5 py-1.5">
                      <dt className="text-[10px] text-stone-500">জনসংখ্যা ২০২২</dt>
                      <dd className="font-mono-folio font-semibold text-stone-900">{fmt.format(row.population)}</dd>
                    </div>
                    <div className="rounded-lg bg-stone-50 px-2.5 py-1.5">
                      <dt className="text-[10px] text-stone-500">খানা / ঘনত্ব</dt>
                      <dd className="font-mono-folio font-semibold text-stone-900">{fmt.format(row.households)} · {row.density}/কিমি²</dd>
                    </div>
                    <div className="rounded-lg bg-emerald-50/70 px-2.5 py-1.5">
                      <dt className="text-[10px] text-emerald-800">ক্ষুদ্র নৃগোষ্ঠী</dt>
                      <dd className="font-mono-folio font-semibold text-emerald-950">{row.indigenousPct.toFixed(2)}%</dd>
                    </div>
                    <div className="rounded-lg bg-stone-50 px-2.5 py-1.5">
                      <dt className="text-[10px] text-stone-500">বাঙালি</dt>
                      <dd className="font-mono-folio font-semibold text-stone-900">{row.bengaliPct.toFixed(2)}%</dd>
                    </div>
                  </dl>
                </div>
              ))}
              <div className="bg-emerald-50/70 p-4 text-xs text-emerald-950">
                <p className="font-semibold">তিন জেলা মোট: ১৮,৪২,৮১১ জন · ১৩,২৯৫ কিমি²</p>
                <p className="mt-0.5 font-mono-folio">ক্ষুদ্র নৃগোষ্ঠী ৪৯.৯৪% · বাঙালি ৫০.০৬% · খানা ৪,২৯,০৭৩*</p>
              </div>
            </div>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold text-stone-700">
                    <th className="px-4 py-3">জেলা</th>
                    <th className="px-4 py-3 text-right">আয়তন (কিমি²)</th>
                    <th className="px-4 py-3 text-right">জনসংখ্যা ২০২২</th>
                    <th className="px-4 py-3 text-right">খানা</th>
                    <th className="px-4 py-3 text-right">ঘনত্ব/কিমি²</th>
                    <th className="px-4 py-3 text-right">ক্ষুদ্র নৃগোষ্ঠী %</th>
                    <th className="px-4 py-3 text-right">বাঙালি %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-800">
                  {DISTRICT_POPULATION_2022.map((row) => (
                    <tr key={row.district} className="hover:bg-emerald-50/40">
                      <td className="px-4 py-3 font-semibold text-stone-900">
                        <Link href={row.href} className="hover:text-emerald-800 hover:underline">
                          {row.bn}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-right font-mono-folio">{row.areaBn}</td>
                      <td className="px-4 py-3 text-right font-mono-folio tabular-nums">{fmt.format(row.population)}</td>
                      <td className="px-4 py-3 text-right font-mono-folio tabular-nums">{fmt.format(row.households)}</td>
                      <td className="px-4 py-3 text-right font-mono-folio tabular-nums">{row.density}</td>
                      <td className="px-4 py-3 text-right font-mono-folio font-semibold text-emerald-800">{row.indigenousPct.toFixed(2)}%</td>
                      <td className="px-4 py-3 text-right font-mono-folio">{row.bengaliPct.toFixed(2)}%</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-stone-300 bg-emerald-50/70 font-semibold text-emerald-950">
                    <td className="px-4 py-3">তিন জেলা মোট</td>
                    <td className="px-4 py-3 text-right font-mono-folio">১৩,২৯৫ কিমি²</td>
                    <td className="px-4 py-3 text-right font-mono-folio">1,842,811</td>
                    <td className="px-4 py-3 text-right font-mono-folio">429,073*</td>
                    <td className="px-4 py-3 text-right font-mono-folio">138 (BBS)</td>
                    <td className="px-4 py-3 text-right font-mono-folio">49.94%</td>
                    <td className="px-4 py-3 text-right font-mono-folio">50.06%</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="border-t border-stone-200 bg-stone-50 px-5 py-2.5 text-xs text-stone-600">
              * জেলা সারণির খানা যোগফল ৪,২৯,০৭৩; বিবিএস থিম্যাটিক সারসংক্ষেপে ৪,২৯,১৬৩ (৯০ খানার পার্থক্য সমন্বয় সাপেক্ষ)। [১, ২, ১৭]
            </p>
          </div>
        </Reveal>

        {/* Table 2 (Appendix A1): Full 11 Communities × 3 Districts */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-3.5">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                সারণি ২ (পরিশিষ্ট A1) · ১১টি স্বীকৃত ক্ষুদ্র নৃগোষ্ঠীর জেলাভিত্তিক জনসংখ্যা (২০২২)
              </p>
            </div>
            {/* Mobile Compact Directory */}
            <div className="divide-y divide-stone-200 md:hidden">
              {ELEVEN_COMMUNITIES.map((c) => (
                <div key={c.id} className="p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-semibold text-stone-900">
                      {c.bn} <span className="text-xs font-normal text-stone-500">({c.name})</span>
                    </p>
                    <span className="font-mono-folio text-xs font-bold text-emerald-900 tabular-nums">
                      {fmt.format(c.total)}
                    </span>
                  </div>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-[11px] text-stone-600">
                    <span>রাঙামাটি: <strong className="font-mono-folio text-stone-800">{fmt.format(c.rangamati)}</strong></span>
                    <span>বান্দরবান: <strong className="font-mono-folio text-stone-800">{fmt.format(c.bandarban)}</strong></span>
                    <span>খাগড়াছড়ি: <strong className="font-mono-folio text-stone-800">{fmt.format(c.khagrachhari)}</strong></span>
                  </div>
                </div>
              ))}
              <div className="bg-emerald-50/70 p-3.5 text-xs font-semibold text-emerald-950">
                ১১টি গোষ্ঠীর যোগফল: ৯,১৬,৯৬৪ (মোট ক্ষুদ্র নৃগোষ্ঠী ৯,২০,২৪৮)
              </div>
            </div>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold text-stone-700">
                    <th className="px-4 py-3">সম্প্রদায়</th>
                    <th className="px-4 py-3 text-right">রাঙামাটি</th>
                    <th className="px-4 py-3 text-right">বান্দরবান</th>
                    <th className="px-4 py-3 text-right">খাগড়াছড়ি</th>
                    <th className="px-4 py-3 text-right">তিন জেলা মোট</th>
                    <th className="px-4 py-3">ভাষা-পরিবার</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-800">
                  {ELEVEN_COMMUNITIES.map((c) => (
                    <tr key={c.id} className="hover:bg-emerald-50/40">
                      <td className="px-4 py-2.5 font-semibold text-stone-900">
                        {c.bn} <span className="text-xs font-normal text-stone-500">({c.name})</span>
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-folio tabular-nums">{fmt.format(c.rangamati)}</td>
                      <td className="px-4 py-2.5 text-right font-mono-folio tabular-nums">{fmt.format(c.bandarban)}</td>
                      <td className="px-4 py-2.5 text-right font-mono-folio tabular-nums">{fmt.format(c.khagrachhari)}</td>
                      <td className="px-4 py-2.5 text-right font-mono-folio font-semibold text-emerald-900 tabular-nums">
                        {fmt.format(c.total)}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-stone-600">{c.familyBn}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-stone-300 bg-emerald-50/70 font-semibold text-emerald-950">
                    <td className="px-4 py-3">১১টি গোষ্ঠীর যোগফল</td>
                    <td className="px-4 py-3 text-right font-mono-folio">370,925</td>
                    <td className="px-4 py-3 text-right font-mono-folio">197,915</td>
                    <td className="px-4 py-3 text-right font-mono-folio">348,124</td>
                    <td className="px-4 py-3 text-right font-mono-folio">916,964</td>
                    <td className="px-4 py-3 text-xs">মোট ক্ষুদ্র নৃগোষ্ঠী ৯,২০,২৪৮ (অবশিষ্ট ৩,২৮৪ অন্যান্য)</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Table 3: Complete 3-District Comparative Matrix */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-3.5">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                সারণি ৩ · তিন পার্বত্য জেলার পূর্ণাঙ্গ তুলনামূলক বিশ্লেষণ
              </p>
            </div>
            {/* Mobile Comparison Cards */}
            <div className="divide-y divide-stone-200 md:hidden">
              {DISTRICT_POPULATION_2022.map((d) => (
                <div key={d.district} className="space-y-1.5 p-4 text-xs">
                  <p className="font-display text-base font-semibold text-emerald-950">{d.bn} · {d.circleBn}</p>
                  <p><strong className="text-stone-700">জনসংখ্যা ও আয়তন:</strong> {fmt.format(d.population)} ({d.areaBn}, ঘনত্ব {d.density}/কিমি²)</p>
                  <p><strong className="text-stone-700">সাক্ষরতা:</strong> {d.literacyAll}% · <strong className="text-stone-700">প্রধান গোষ্ঠী:</strong> {d.largestIndigenousBn}</p>
                  <p><strong className="text-stone-700">ভূগোল:</strong> {d.geographyBn}</p>
                  <p><strong className="text-stone-700">জীবিকা:</strong> {d.livelihoodBn}</p>
                  <p><strong className="text-stone-700">প্রধান ইস্যু:</strong> {d.conflictIssueBn}</p>
                </div>
              ))}
            </div>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold text-stone-700">
                    <th className="px-4 py-3">তুলনার মাত্রা</th>
                    <th className="px-4 py-3">রাঙামাটি</th>
                    <th className="px-4 py-3">বান্দরবান</th>
                    <th className="px-4 py-3">খাগড়াছড়ি</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-700">
                  {[
                    { label: "আয়তন ও ঘনত্ব", vals: DISTRICT_POPULATION_2022.map((d) => `${d.areaBn} (${d.density}/কিমি²)`) },
                    { label: "জনসংখ্যা (২০২২)", vals: DISTRICT_POPULATION_2022.map((d) => fmt.format(d.population)) },
                    { label: "সাক্ষরতা (৭+ বছর)", vals: DISTRICT_POPULATION_2022.map((d) => `${d.literacyAll}%`) },
                    { label: "প্রধান ক্ষুদ্র নৃগোষ্ঠী", vals: DISTRICT_POPULATION_2022.map((d) => d.largestIndigenousBn) },
                    { label: "রীতিগত সার্কেল", vals: DISTRICT_POPULATION_2022.map((d) => d.circleBn) },
                    { label: "ভৌগোলিক বৈশিষ্ট্য", vals: DISTRICT_POPULATION_2022.map((d) => d.geographyBn) },
                    { label: "প্রধান জীবিকা", vals: DISTRICT_POPULATION_2022.map((d) => d.livelihoodBn) },
                    { label: "পর্যটন ও ঐতিহ্য", vals: DISTRICT_POPULATION_2022.map((d) => d.tourismBn) },
                    { label: "প্রধান গবেষণা ও বিরোধ-ইস্যু", vals: DISTRICT_POPULATION_2022.map((d) => d.conflictIssueBn) },
                  ].map((r) => (
                    <tr key={r.label} className="hover:bg-stone-50">
                      <td className="px-4 py-3 font-semibold text-stone-900">{r.label}</td>
                      {r.vals.map((v, i) => (
                        <td key={i} className="px-4 py-3">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Table A2: Historical Population Series Table (1901–2022) */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-3.5">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                সারণি A2 · ১৯০১–২০২২ সালের ঐতিহাসিক জনসংখ্যা ধারা (BIISS ২০২৫ ও বিবিএস ২০২২)
              </p>
            </div>
            <div className="grid grid-cols-2 divide-y divide-stone-200 sm:grid-cols-4 xl:grid-cols-7 xl:divide-y-0">
              {HISTORICAL_POPULATION_SERIES.map((h) => (
                <div key={h.yearEn} className="border-r border-stone-200 p-3.5 last:border-r-0">
                  <p className="font-mono-folio text-xs font-bold text-emerald-800">{h.year}</p>
                  <p className="font-display mt-1 text-base font-semibold text-stone-900">
                    {fmt.format(h.pop)}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-snug text-stone-500">{h.sourceBn}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══ SECTION F · THE 11 RECOGNISED COMMUNITIES EXPLORER ══ */}
      <section id="communities" className="scroll-mt-24 space-y-6">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              নৃতাত্ত্বিক মানচিত্র · ১১টি স্বীকৃত ক্ষুদ্র নৃগোষ্ঠী
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              পার্বত্য চট্টগ্রামের এগারোটি সম্প্রদায়ের বিস্তারিত পরিচিতি
            </h2>
            <p className="mt-2 text-stone-600">
              ভাষা-পরিবার অনুযায়ী ফিল্টার করুন: তঞ্চঙ্গ্যা ইন্দো-আর্য (চাকমার ঘনিষ্ঠ), চাক লুইশ শাখার এবং ম্রো স্বতন্ত্র সিনো-তিব্বতান।
            </p>
          </div>
        </Reveal>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {FAMILY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFamilyFilter(f.id)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                familyFilter === f.id
                  ? "border-emerald-900 bg-emerald-900 text-white shadow-2xs"
                  : "border-stone-200 bg-white text-stone-700 hover:border-emerald-600 hover:text-emerald-900"
              }`}
            >
              {isEnglish ? f.en : f.bn}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCommunities.map((c, idx) => (
            <Reveal key={c.id} delay={(idx % 3) * 50}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition duration-300 hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-stone-900">
                        {c.bn} <span className="text-sm font-normal text-stone-500">· {c.name}</span>
                      </h3>
                      <p className="mt-0.5 font-mono-folio text-xs font-semibold text-emerald-800">
                        ২০২২ শুমারি: {fmt.format(c.total)} জন
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono-folio text-[10px] font-semibold text-stone-700">
                      {c.familyBn}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {isEnglish ? c.summaryEn : c.summaryBn}
                  </p>
                </div>

                <dl className="mt-4 space-y-1.5 border-t border-stone-100 pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-stone-500">ভাষা</dt>
                    <dd className="text-right font-medium text-stone-800">{c.languageBn}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-stone-500">ধর্ম</dt>
                    <dd className="text-right font-medium text-stone-800">{c.religionBn}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-stone-500">উৎসব</dt>
                    <dd className="text-right font-medium text-stone-800">{c.festival}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-stone-500">বস্ত্র ও ঐতিহ্য</dt>
                    <dd className="text-right font-medium text-stone-800">{c.textile}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══ SECTION G · CULTURE, TOURISM SITES & 1997–2026 PEACE ACCORD ══ */}
      <section id="culture" className="scroll-mt-24 space-y-8">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              সংস্কৃতি, পর্যটন ঐতিহ্য ও শান্তিচুক্তি (১৯৯৭–২০২৬)
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              জীবন্ত ঐতিহ্য, পর্যটন স্থান ও শান্তিচুক্তির প্রতিদ্বন্দ্বী মূল্যায়ন
            </h2>
          </div>
        </Reveal>

        {/* Documentary Images */}
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal delay={40}>
            <figure className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src="/cht-weaving-heritage.jpg"
                  alt="পার্বত্য চট্টগ্রামের ঐতিহ্যবাহী কোমর-তাঁত বস্ত্র ও বাঁশ শিল্প"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-md bg-emerald-950/90 px-2.5 py-1 font-mono-folio text-[10px] font-semibold text-amber-300">
                  ঐতিহ্যবাহী বস্ত্র · কোমর-তাঁত
                </span>
              </div>
              <figcaption className="p-5">
                <h3 className="font-display text-lg font-semibold text-stone-900">
                  পিনোন-হাদি, রিনাই-রিকুতু ও বাঁশ-বেত শিল্প
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                  কোমর-তাঁতে বোনা জ্যামিতিক নকশা ত্রিপুরা, চাকমা, মারমা ও বম সমাজের গোত্র-পরিচয় ও সৃজনশীলতার বাহক; সৃজনশীল স্বত্ব ও নির্মাতার স্বীকৃতি রক্ষা জরুরি।
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100}>
            <figure className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src="/cht-stilt-village.jpg"
                  alt="পার্বত্য চট্টগ্রামের পাহাড়ি ঢালে ঐতিহ্যবাহী মাচাং ঘর"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-md bg-emerald-950/90 px-2.5 py-1 font-mono-folio text-[10px] font-semibold text-amber-300">
                  বসতি ও পরিবেশ · মাচাং ঘর
                </span>
              </div>
              <figcaption className="p-5">
                <h3 className="font-display text-lg font-semibold text-stone-900">
                  মাচাং ঘর ও পাহাড়ের উল্লম্ব বসতি বিন্যাস
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                  বাঁশ-কাঠের মাচাং ঘর বর্ষার ঢল ও ঢালের অস্থিরতার সঙ্গে খাপ খাইয়ে তৈরি; উপত্যকায় বৌদ্ধ বিহার (ক্যাং) এবং উঁচু পাহাড়ে ম্রো, বম ও খুমি পাড়া গড়ে উঠেছে।
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* 6 Cultural Pillars */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CULTURAL_PILLARS.map((item, idx) => (
            <Reveal key={item.tag} delay={(idx % 3) * 40}>
              <div className="h-full rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
                <span className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
                  {item.tag}
                </span>
                <h3 className="font-display mt-1.5 text-lg font-semibold text-stone-900">
                  {item.titleBn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">{item.descBn}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ══ DETAILED TOURIST SPOTS GUIDE (18 SPOTS + MARKETS + RESPONSIBLE TRAVEL) ══ */}
        <div id="tourism-guide" className="scroll-mt-24 space-y-6 pt-4">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  বিস্তারিত পর্যটন ও ঐতিহ্য গাইড · ১৮টি প্রধান স্থান (রাঙামাটি · বান্দরবান · খাগড়াছড়ি)
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-stone-900 sm:text-3xl">
                  পার্বত্য চট্টগ্রামের দর্শনীয় স্থানসমূহ: অবস্থান, যাতায়াত, সময় ও সতর্কতা
                </h3>
                <p className="mt-1.5 text-sm text-stone-600">
                  উপজেলা, উচ্চতা/আয়তন, যাওয়ার পথ, উপযুক্ত মৌসুম, স্থানীয় জনগোষ্ঠী ও দায়িত্বশীল ভ্রমণ নির্দেশিকাসহ পূর্ণাঙ্গ তথ্য।
                </p>
              </div>
              <Link
                href="/research/13-tourism-heritage"
                className="font-mono-folio text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:underline"
              >
                পূর্ণাঙ্গ গবেষণা অধ্যায় ১৩ →
              </Link>
            </div>
          </Reveal>

          {/* District Filter Pills */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {TOURISM_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTourismFilter(f.id)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  tourismFilter === f.id
                    ? "border-emerald-950 bg-emerald-950 text-white shadow-2xs"
                    : "border-stone-200 bg-white text-stone-700 hover:border-emerald-600 hover:text-emerald-900"
                }`}
              >
                {isEnglish ? f.en : f.bn}
              </button>
            ))}
          </div>

          {/* 18 Detailed Tourist Spot Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {filteredSpots.map((spot, idx) => (
              <Reveal key={spot.id} delay={(idx % 2) * 45}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition duration-300 hover:border-emerald-600 hover:shadow-md sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            DISTRICT_BADGE[spot.district]
                          }`}
                        >
                          {spot.districtBn}
                        </span>
                        <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono-folio text-[10px] font-medium text-stone-700">
                          {spot.typeBn}
                        </span>
                      </div>
                      <span className="font-mono-folio text-[11px] text-stone-500">
                        {spot.upazilaBn}
                      </span>
                    </div>

                    <h4 className="font-display mt-3 text-xl font-semibold text-stone-900">
                      {spot.nameBn}{" "}
                      <span className="text-sm font-normal text-stone-500">
                        · {spot.nameEn}
                      </span>
                    </h4>

                    <p className="mt-1 font-mono-folio text-xs font-semibold text-emerald-800">
                      {spot.metricBn}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-stone-700">
                      {spot.descBn}
                    </p>
                  </div>

                  <dl className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-xs">
                    <div className="rounded-lg bg-stone-50 px-3 py-2">
                      <dt className="font-semibold text-stone-900">যাতায়াত পথ:</dt>
                      <dd className="mt-0.5 leading-relaxed text-stone-700">{spot.routeBn}</dd>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div className="rounded-lg bg-emerald-50/70 px-3 py-2">
                        <dt className="font-semibold text-emerald-950">উপযুক্ত সময়:</dt>
                        <dd className="mt-0.5 leading-relaxed text-emerald-900">{spot.seasonBn}</dd>
                      </div>
                      <div className="rounded-lg bg-amber-50/80 px-3 py-2">
                        <dt className="font-semibold text-amber-950">শিষ্টাচার ও সতর্কতা:</dt>
                        <dd className="mt-0.5 leading-relaxed text-amber-900">{spot.etiquetteBn}</dd>
                      </div>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Traditional Weekly Haats & Handicrafts Table */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
              <div className="border-b border-stone-200 bg-stone-50 px-6 py-4">
                <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                  সারণি ৭ · ঐতিহ্যবাহী সাপ্তাহিক হাট-বাজার, মেলা ও হস্তশিল্প (বাংলাপিডিয়া ও বিবিএস)
                </p>
              </div>
              {/* Mobile Cards */}
              <div className="divide-y divide-stone-200 md:hidden">
                {NOTED_MARKETS_CRAFTS.map((m) => (
                  <div key={m.districtBn} className="space-y-1.5 p-4 text-xs leading-relaxed">
                    <p className="font-display text-base font-semibold text-emerald-900">
                      {m.districtBn} <span className="font-sans text-xs font-normal text-stone-600">({m.upazilaBn})</span>
                    </p>
                    <p><strong className="text-stone-900">হাট-বাজার ও মেলা:</strong> {m.marketsBn}</p>
                    <p><strong className="text-stone-900">হস্তশিল্প:</strong> {m.craftBn}</p>
                  </div>
                ))}
              </div>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold text-stone-700">
                      <th className="w-28 px-5 py-3">জেলা</th>
                      <th className="w-48 px-5 py-3">প্রধান উপজেলা</th>
                      <th className="px-5 py-3">উল্লেখযোগ্য হাট-বাজার ও মেলা</th>
                      <th className="px-5 py-3">স্থানীয় হস্তশিল্প ও পণ্য</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-xs leading-relaxed text-stone-700 sm:text-sm">
                    {NOTED_MARKETS_CRAFTS.map((m) => (
                      <tr key={m.districtBn} className="hover:bg-stone-50">
                        <td className="px-5 py-3 font-semibold text-emerald-900">{m.districtBn}</td>
                        <td className="px-5 py-3 font-medium text-stone-900">{m.upazilaBn}</td>
                        <td className="px-5 py-3">{m.marketsBn}</td>
                        <td className="px-5 py-3">{m.craftBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Tourism Controversies, Security & Responsible Travel */}
          <Reveal>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/65 p-6 sm:p-7">
              <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-amber-900">
                পর্যটনের প্রভাব, ভূমি-বিতর্ক, নিরাপত্তা বিধি ও দায়িত্বশীল ভ্রমণ
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {TOURISM_ETHICS_ISSUES.map((issue) => (
                  <div key={issue.titleBn} className="rounded-xl border border-amber-200 bg-white p-4">
                    <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 font-mono-folio text-[10px] font-semibold text-amber-950">
                      {issue.badgeBn}
                    </span>
                    <h4 className="font-display mt-2 text-base font-semibold text-stone-900">
                      {issue.titleBn}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
                      {issue.bodyBn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Peace Accord 1997–2026 Competing Assessments Table & Summary */}
        <Reveal>
          <div className="topo-pattern rounded-2xl border border-emerald-900 bg-emerald-950 p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-amber-300">
                  পার্বত্য চট্টগ্রাম শান্তিচুক্তি (২ ডিসেম্বর ১৯৯৭ – ডিসেম্বর ২০২৬)
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-white">
                  ৭২টি ধারা (অংশ ক-৪, খ-৩৫, গ-১৪, ঘ-১৯) — প্রতিদ্বন্দ্বী বাস্তবায়ন মূল্যায়ন
                </h3>
              </div>
              <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 font-mono-folio text-[11px] font-semibold text-amber-200">
                ২৯তম বর্ষপূর্তি (২০২৬)
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-emerald-800 bg-emerald-900/65 p-4">
                <p className="font-display text-3xl font-semibold text-emerald-300">৬৫ / ৭২</p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100">
                  সরকারি হিসাব (নভে ২০২৬): ৭২টি ধারার মধ্যে ৬৫টি পূর্ণ বাস্তবায়িত বলে দাবি।
                </p>
              </div>
              <div className="rounded-xl border border-emerald-800 bg-emerald-900/65 p-4">
                <p className="font-display text-3xl font-semibold text-amber-300">~২/৩ বাকি</p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100">
                  পিসিজেএসএস প্রতিবেদন (২ ডিসে ২০২৬): প্রায় দুই-তৃতীয়াংশ ধারা এখনও পূর্ণ বাস্তবায়িত হয়নি।
                </p>
              </div>
              <div className="rounded-xl border border-emerald-800 bg-emerald-900/65 p-4">
                <p className="font-display text-3xl font-semibold text-amber-300">২২,৪৬৮</p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100">
                  ভূমি কমিশনে বিচারাধীন আবেদন (অবজারভার, ২ ডিসে ২০২৬); ২৭ বছরে ০টি আবেদন নিষ্পত্তি।
                </p>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="mt-5 space-y-2.5 md:hidden">
              {ACCORD_ASSESSMENTS.map((a) => (
                <div key={a.sourceEn} className="rounded-xl border border-emerald-800 bg-emerald-900/50 p-3.5 text-xs">
                  <p className="font-semibold text-white">{a.sourceBn}</p>
                  <p className="mt-1 font-medium text-amber-200">{a.claimBn}</p>
                  <p className="mt-1 leading-relaxed text-emerald-100/90">{a.meaningBn}</p>
                </div>
              ))}
            </div>
            {/* Desktop Table */}
            <div className="mt-6 hidden overflow-x-auto rounded-xl border border-emerald-800 bg-emerald-900/40 md:block">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-emerald-800 text-amber-300">
                    <th className="px-4 py-3">উৎস ও তারিখ</th>
                    <th className="px-4 py-3">প্রকাশিত মূল্যায়ন</th>
                    <th className="px-4 py-3">বিশ্লেষণী তাৎপর্য</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-800/70 text-emerald-50">
                  {ACCORD_ASSESSMENTS.map((a) => (
                    <tr key={a.sourceEn}>
                      <td className="px-4 py-3 font-semibold text-white">{a.sourceBn}</td>
                      <td className="px-4 py-3 font-medium text-amber-200">{a.claimBn}</td>
                      <td className="px-4 py-3 text-emerald-100/90">{a.meaningBn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══ SECTION G2 · NOTABLE & POPULAR PERSONALITIES OF THE CHT ══ */}
      <section id="personalities" className="scroll-mt-24 space-y-6">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              {isEnglish
                ? "NOTABLE & POPULAR FIGURES · LEADERSHIP, SPIRITUALITY, SPORTS & ARTS"
                : "পার্বত্য চট্টগ্রামের বরেণ্য ও জনপ্রিয় ব্যক্তিত্ব · নেতৃত্ব, ধর্ম, ক্রীড়া ও শিল্প-সাহিত্য"}
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              {isEnglish
                ? "Prominent Personalities of the Chittagong Hill Tracts"
                : "পার্বত্য চট্টগ্রামের বিশিষ্ট ও জনপ্রিয় ব্যক্তিত্বসমূহ"}
            </h2>
            <p className="mt-2 text-stone-600">
              {isEnglish
                ? "Customary circle chiefs, political and human-rights leaders, revered spiritual teachers, SAFF champion footballers, and Ekushey Padak artists representing Rangamati, Bandarban, and Khagrachhari."
                : "রাঙামাটি, বান্দরবান ও খাগড়াছড়ির রীতিগত সার্কেল প্রধান, রাজনৈতিক ও মানবাধিকার নেতা, বৌদ্ধ ধর্মগুরু, সাফ চ্যাম্পিয়ন ফুটবলার এবং একুশে পদকপ্রাপ্ত শিল্পী ও সাহিত্যিক।"}
            </p>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {PERSON_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setPersonFilter(f.id)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                personFilter === f.id
                  ? "border-emerald-900 bg-emerald-900 text-white shadow-2xs"
                  : "border-stone-200 bg-white text-stone-700 hover:border-emerald-600 hover:text-emerald-900"
              }`}
            >
              {isEnglish ? f.en : f.bn}
            </button>
          ))}
        </div>

        {/* Personalities Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPeople.map((p, idx) => {
            const tone = PERSON_TONES[p.category] || PERSON_TONES.customary;
            return (
              <Reveal key={p.id} delay={(idx % 3) * 45}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition duration-300 hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md">
                  <div>
                    <div className="flex items-start gap-4">
                      {p.image ? (
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-xs ring-2 ring-transparent transition group-hover:ring-emerald-600/30">
                          <Image
                            src={p.image}
                            alt={isEnglish ? p.nameEn : p.nameBn}
                            fill
                            sizes="64px"
                            className={`object-cover ${p.imagePos || "object-top"} transition-transform duration-500 group-hover:scale-105`}
                          />
                        </div>
                      ) : (
                        <div
                          className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl font-display text-xl font-bold shadow-xs ${tone.avatar}`}
                          aria-label={isEnglish ? p.nameEn : p.nameBn}
                        >
                          <span>{p.initials}</span>
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <span
                          className={`inline-block rounded-full border px-2 py-0.5 font-mono-folio text-[10px] font-semibold ${tone.badge}`}
                        >
                          {isEnglish ? p.categoryEn : p.categoryBn}
                        </span>
                        <h3 className="font-display mt-1 text-lg font-semibold leading-snug text-stone-900">
                          {isEnglish ? p.nameEn : p.nameBn}
                        </h3>
                        <p className="text-xs font-medium text-emerald-800">
                          {isEnglish ? p.roleEn : p.roleBn}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-stone-700">
                      {isEnglish ? p.bioEn : p.bioBn}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3 font-mono-folio text-[11px] text-stone-600">
                    <span>
                      {p.districtBn} · {p.communityBn}
                    </span>
                    <span className="font-semibold text-stone-800">{p.eraBn}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="text-xs text-stone-500">
          {isEnglish
            ? "Portrait credits: Verified public-domain and Creative Commons photographs sourced from Wikimedia Commons and the Press Information Department (PID), Bangladesh. Monograms are retained where no verified free-license portrait is publicly archived."
            : "আলোকচিত্র সূত্র: যাচাইকৃত পাবলিক ডোমেইন ও ক্রিয়েটিভ কমন্স (CC BY-SA / CC0) পোর্ট্রেটসমূহ Wikimedia Commons এবং তথ্য অধিদফতর (PID), বাংলাদেশ থেকে সংগৃহীত। যেসব ঐতিহাসিক বা বিশিষ্ট ব্যক্তিত্বের মুক্ত-লাইসেন্সযুক্ত আর্কাইভ ছবি নেই, সেখানে মনোগ্রাম রাখা হয়েছে।"}
        </p>
      </section>

      {/* ══ SECTION H · FULL CHRONOLOGY, FUTURE RESEARCH AGENDA, GLOSSARY & CHECKLIST ══ */}
      <section id="full-chronology" className="scroll-mt-24 space-y-8">
        <Reveal>
          <div className="border-b border-stone-200 pb-4">
            <p className="font-mono-folio text-xs font-semibold uppercase tracking-widest text-emerald-800">
              সম্পূর্ণ কালানুক্রম ও ভবিষ্যৎ গবেষণা সূচি (১৭৬০ পূর্ব – ৫ ডিসেম্বর ২০২৬)
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-stone-900 sm:text-4xl">
              ঐতিহাসিক কালানুক্রম সারণি ও থিসিস-স্তরের গবেষণা অগ্রাধিকার
            </h2>
          </div>
        </Reveal>

        {/* Master 1900–2026 Chronology Table */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            {/* Mobile Timeline List */}
            <div className="divide-y divide-stone-200 md:hidden">
              {FULL_CHRONOLOGY.map((row) => (
                <div key={row.date} className={`space-y-1 p-4 ${row.highlight ? "bg-amber-50/75" : ""}`}>
                  <span className="font-mono-folio text-xs font-bold text-emerald-900">{row.bnDate}</span>
                  <p className="text-sm font-semibold text-stone-900">{row.bnEvent}</p>
                  <p className="text-xs leading-relaxed text-stone-700">{row.bnNote}</p>
                </div>
              ))}
            </div>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold text-stone-700">
                    <th className="w-36 px-5 py-3.5">সময়কাল</th>
                    <th className="px-5 py-3.5">ঘটনা</th>
                    <th className="px-5 py-3.5">ঐতিহাসিক তাৎপর্য</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {FULL_CHRONOLOGY.map((row) => (
                    <tr key={row.date} className={row.highlight ? "bg-amber-50/75" : "hover:bg-stone-50"}>
                      <td className="px-5 py-3 font-mono-folio text-xs font-bold text-emerald-900">{row.bnDate}</td>
                      <td className="px-5 py-3 font-semibold text-stone-900">{row.bnEvent}</td>
                      <td className="px-5 py-3 text-stone-700">{row.bnNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Future Thesis Research Priorities Table */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="border-b border-stone-200 bg-stone-50 px-6 py-4">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                সারণি ৮ · ভবিষ্যৎ থিসিস-স্তরের অগ্রাধিকার গবেষণার ক্ষেত্রসমূহ
              </p>
            </div>
            {/* Mobile Cards */}
            <div className="divide-y divide-stone-200 md:hidden">
              {FUTURE_RESEARCH_AGENDA.map((item) => (
                <div key={item.topicBn} className="space-y-1.5 p-4 text-xs">
                  <p className="text-sm font-semibold text-stone-900">{item.topicBn}</p>
                  <p className="text-stone-700"><strong className="text-emerald-900">পদ্ধতি:</strong> {item.methodBn}</p>
                  <p className="text-stone-600"><strong className="text-stone-800">উপাত্ত:</strong> {item.dataBn}</p>
                </div>
              ))}
            </div>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-semibold text-stone-700">
                    <th className="px-5 py-3">গবেষণার বিষয়</th>
                    <th className="px-5 py-3">প্রস্তাবিত পদ্ধতি ও একক</th>
                    <th className="px-5 py-3">প্রয়োজনীয় উপাত্ত</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-700">
                  {FUTURE_RESEARCH_AGENDA.map((item) => (
                    <tr key={item.topicBn} className="hover:bg-stone-50">
                      <td className="px-5 py-3 font-semibold text-stone-900">{item.topicBn}</td>
                      <td className="px-5 py-3 text-xs sm:text-sm">{item.methodBn}</td>
                      <td className="px-5 py-3 text-xs text-stone-600">{item.dataBn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ══ GLOSSARY & INTERACTIVE RECONCILIATION CHECKLIST ══ */}
      <section id="glossary" className="scroll-mt-24 grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="h-full rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8">
            <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
              পরিশিষ্ট ক · পরিভাষা কোষ
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-stone-900">
              পার্বত্য চট্টগ্রাম গবেষণার মূল পরিভাষাসমূহ
            </h2>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {GLOSSARY_TERMS.map((g) => (
                <div key={g.term} className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
                  <dt className="font-semibold text-emerald-950">
                    {g.bn} <span className="text-xs font-normal text-stone-500">({g.term})</span>
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-stone-700">{g.defBn}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={90} className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8">
            <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
              পরিশিষ্ট খ · পরিসংখ্যান সমন্বয় ও থিসিস চেকলিস্ট
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-stone-900">
              থিসিস জমা দেওয়ার পূর্বে যাচাই তালিকা
            </h2>
            <p className="mt-1 text-xs text-stone-600">
              প্রতিটি ধাপ সম্পন্ন হলে ক্লিক করে টিক দিন:
            </p>
            <ul className="mt-4 space-y-2.5">
              {RESEARCH_CHECKLIST.map((item, idx) => {
                const done = !!checkedItems[idx];
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-xs leading-relaxed transition ${
                        done
                          ? "border-emerald-300 bg-emerald-50 text-emerald-950 line-through opacity-80"
                          : "border-stone-200 bg-stone-50 text-stone-800 hover:border-emerald-500"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                          done
                            ? "border-emerald-700 bg-emerald-700 text-white"
                            : "border-stone-400 bg-white text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span>{item.bn}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
