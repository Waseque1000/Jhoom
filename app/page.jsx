"use client";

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

export default function Page() {
  const forestData = [
    { year: "২০০০", loss: 15 },
    { year: "२००५", loss: 22 },
    { year: "२०१०", loss: 28 },
    { year: "२०१५", loss: 34 },
    { year: "२०२०", loss: 42 },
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

  const COLORS = ["#15803d", "#84cc16", "#ef4444"];

  return (
    <main className="bg-slate-100">
      <section className="relative overflow-hidden bg-emerald-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(52,211,153,0.32),transparent_22%),radial-gradient(circle_at_20%_80%,_rgba(16,185,129,0.2),transparent_18%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:py-32">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-emerald-200">
                পরিবেশ ও সমাজ
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                জুম চাষ: বাংলার পাহাড়ি কৃষি, ঐতিহ্য ও টেকসই ভবিষ্যৎ
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-100">
                পার্বত্য চট্টগ্রামের ঐতিহ্য, পরিবেশগত চ্যালেঞ্জ এবং সামাজিক
                সম্ভাবনা নিয়ে সাজানো একটি শক্তিশালী গবেষণাভিত্তিক ওয়েবসাইট।
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#intro"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-black/15 transition hover:bg-slate-100"
                >
                  পরিচয় দেখুন
                </a>
                <a
                  href="#charts"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  পরিসংখ্যান দেখুন
                </a>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <div className="space-y-5">
                <div className="rounded-3xl bg-emerald-900/80 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">
                    টেকসই উন্নয়ন
                  </p>
                  <p className="mt-3 text-xl font-semibold text-white">
                    প্রকৃতি ও মানুষের মধ্যে ভারসাম্য আনার গুরুত্ব
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                    <p className="text-3xl font-bold text-white">৪৫%</p>
                    <p className="mt-2 text-sm text-emerald-100">
                      ক্ষতির হ্রাস
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                    <p className="text-3xl font-bold text-white">৬৩%</p>
                    <p className="mt-2 text-sm text-emerald-100">
                      জীববৈচিত্র্য সংরক্ষণ
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                    <p className="text-3xl font-bold text-white">১৫+</p>
                    <p className="mt-2 text-sm text-emerald-100">
                      গবেষণা ও ডেটা
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-slate-100/95 text-slate-900 backdrop-blur-md">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-4 px-4 py-4 text-sm md:text-base">
          <a href="#intro" className="transition hover:text-emerald-700">
            পরিচয়
          </a>
          <a href="#history" className="transition hover:text-emerald-700">
            ইতিহাস
          </a>
          <a href="#methods" className="transition hover:text-emerald-700">
            পদ্ধতি
          </a>
          <a href="#impact" className="transition hover:text-emerald-700">
            প্রভাব
          </a>
          <a href="#charts" className="transition hover:text-emerald-700">
            পরিসংখ্যান
          </a>
          <a href="#culture" className="transition hover:text-emerald-700">
            সংস্কৃতি
          </a>
          <a href="#solutions" className="transition hover:text-emerald-700">
            সমাধান
          </a>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Abstract */}
        <section className="bg-blue-50 rounded-lg shadow-lg p-8 mb-8 border-l-4 border-blue-600">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            २. সারসংক্ষেপ
          </h2>
          <p className="text-lg leading-relaxed mb-4 text-black">
            জুম চাষ বাংলাদেশের পার্বত্য চট্টগ্রাম অঞ্চলের একটি ঐতিহ্যবাহী কৃষি
            ব্যবস্থা, যা দীর্ঘদিন ধরে পাহাড়ি জনগোষ্ঠীর জীবন-জীবিকার প্রধান
            অবলম্বন হিসেবে ব্যবহৃত হয়ে আসছে। এই গবেষণায় বাংলাদেশের প্রেক্ষাপটে
            জুম চাষের ইতিহাস, পদ্ধতি, সামাজিক ও অর্থনৈতিক গুরুত্ব, পরিবেশগত
            প্রভাব এবং টেকসই উন্নয়নের সম্ভাবনা বিশ্লেষণ করা হয়েছে।
          </p>
          <p className="text-lg leading-relaxed mb-4 text-black">
            গবেষণায় দেখা যায় যে, অতীতে দীর্ঘ চক্রভিত্তিক জুম চাষ তুলনামূলকভাবে
            পরিবেশবান্ধব হলেও বর্তমানে জনসংখ্যা বৃদ্ধি, ভূমির সীমাবদ্ধতা এবং
            অর্থনৈতিক চাপের কারণে জুম চাষের চক্রকাল উল্লেখযোগ্যভাবে কমে গেছে। এর
            ফলে বন উজাড়, ভূমিক্ষয়, মাটির উর্বরতা হ্রাস এবং জীববৈচিত্র্যের
            ক্ষতি বৃদ্ধি পাচ্ছে।
          </p>
          <p className="text-lg leading-relaxed font-semibold text-black">
            মূল শব্দ: জুম চাষ, পার্বত্য চট্টগ্রাম, পরিবেশ বিপর্যয়, টেকসই কৃষি,
            বন উজাড়, ভূমিক্ষয়।
          </p>
        </section>

        {/* Introduction */}
        <section id="intro" className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ३. ভূমিকা
          </h2>
          <p className="text-lg leading-relaxed mb-4 text-black">
            জুম চাষ বা Shifting Cultivation হলো একটি প্রাচীন কৃষি পদ্ধতি যেখানে
            বনভূমি পরিষ্কার করে কিছু বছর ফসল উৎপাদনের পর জমি ফেলে রেখে অন্য
            স্থানে চাষ করা হয়। বাংলাদেশের পার্বত্য চট্টগ্রাম অঞ্চলে বসবাসকারী
            বিভিন্ন ক্ষুদ্র নৃ-গোষ্ঠীর মধ্যে এই পদ্ধতি দীর্ঘদিন ধরে প্রচলিত।
          </p>
          <p className="text-lg leading-relaxed mb-4 text-black">
            বর্তমানে জুম চাষ শুধু কৃষি কার্যক্রম নয়, বরং এটি পাহাড়ি জনগোষ্ঠীর
            সংস্কৃতি, ঐতিহ্য ও জীবনব্যবস্থার একটি গুরুত্বপূর্ণ অংশ। তবে আধুনিক
            সময়ে জনসংখ্যা বৃদ্ধি, বনভূমি সংকোচন এবং অর্থনৈতিক চাপে জুম চাষের
            ঐতিহ্যগত ভারসাম্য নষ্ট হচ্ছে। এর ফলে পরিবেশগত ক্ষতি এবং অর্থনৈতিক
            অনিশ্চয়তা উভয়ই বৃদ্ধি পাচ্ছে।
          </p>
        </section>

        {/* Background */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ४. পটভূমি
          </h2>
          <p className="text-lg leading-relaxed mb-4 text-black">
            জুম চাষ সাধারণত পাহাড়ি ঢাল বা বনাঞ্চলে পরিচালিত হয়। কৃষকেরা শুকনো
            মৌসুমে পাহাড়ি জমির গাছপালা কেটে শুকিয়ে আগুনে পুড়িয়ে ফেলে।
            পোড়ানো ছাই প্রাকৃতিক সারের কাজ করে। এরপর বৃষ্টির মৌসুমে একই ��মিতে
            ধান, ভুট্টা, কুমড়া, মরিচ, তিল, আদা, হলুদসহ বিভিন্ন ফসল একসাথে চাষ
            করা হয়।
          </p>
          <p className="text-lg leading-relaxed mb-4 text-black">
            ঐতিহ্যগতভাবে জুম চাষের চক্রকাল ছিল ১৫–२५ বছর। এই সময়ের মধ্যে জমিতে
            পুনরায় বন গজিয়ে মাটির উর্বরতা ফিরে আসত। কিন্তু বর্তমানে অধিক
            জনসংখ্যা ও জমির সীমাবদ্ধতার কারণে চক্রকাল কমে ३–५ বছরে নেমে এসেছে।
          </p>
        </section>

        {/* History */}
        <section
          id="history"
          className="bg-white rounded-lg shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ५. ইতিহাস ও উৎপত্তি
          </h2>
          <p className="text-lg leading-relaxed mb-4 text-black">
            জুম চাষ পৃথিবীর বহু গ্রীষ্মমণ্ডলীয় অঞ্চলে প্রচলিত একটি আদিম কৃষি
            পদ্ধতি। দক্ষিণ-পূর্ব এশিয়া, আফ্রিকা এবং ল্যাটিন আমেরিকার বিভিন্ন
            পাহাড়ি অঞ্চলে এই কৃষি পদ্ধতির প্রচলন রয়েছে।
          </p>
          <p className="text-lg leading-relaxed mb-4 text-black">
            বাংলাদেশে বিশেষ করে পার্বত্য চট্টগ্রামে চাকমা, মারমা, ত্রিপুরা,
            তঞ্চঙ্গ্যা ও ম্রো জনগোষ্ঠীর মধ্যে শত শত বছর ধরে জুম চাষ চালু রয়েছে।
            ঐতিহাসিকভাবে এটি ছিল প্রকৃতিনির্ভর ও টেকসই কৃষি ব্যবস্থা। দীর্ঘ
            বিরতিতে জমি ব্যবহারের ফলে বনভূমি পুনরুদ্ধার সম্ভব হতো এবং পরিবেশের
            ভারসাম্য বজায় থাকত।
          </p>
        </section>

        {/* Regions */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ६. অঞ্চলসমূহ
          </h2>
          <p className="text-lg leading-relaxed mb-4 font-semibold">
            বাংলাদেশে প্রধানত নিম্নোক্ত অঞ্চলে জুম চাষ প্রচলিত:
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-slate-300 p-3 text-left">
                    জেলা
                  </th>
                  <th className="border border-slate-300 p-3 text-left">
                    প্রধান উপজেলা
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 p-3">রাঙ্গামাটি</td>
                  <td className="border border-slate-300 p-3">
                    কাপ্তাই, লংগদু
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3">খাগড়াছড়ি</td>
                  <td className="border border-slate-300 p-3">
                    মাটিরাঙ্গা, দীঘিনালা
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3">বান্দরবান</td>
                  <td className="border border-slate-300 p-3">
                    রুমা, থানচি, সদর
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg leading-relaxed text-black">
            এই এলাকাগুলোতে পাহাড়ি জনগোষ্ঠীর বসবাস বেশি হওয়ায় জুম চাষ এখনও
            ব্যাপকভাবে প্রচলিত।
          </p>
        </section>

        {/* History */}
        <section
          id="history"
          className="bg-white rounded-lg shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            २. ঐতিহ্য
          </h2>
          <h3 className="text-xl font-semibold text-black mb-4">প্রাচীন উৎস</h3>
          <p className="text-lg leading-relaxed mb-4 text-black">
            জুম চাষের উৎস দক্ষিণ এশিয়ায় হাজার বছর আগে। এই পদ্ধতিটি পার্বত্য
            জনগোষ্ঠীর মধ্যে প্রজন্মের পর প্রজন্ম ধরে চলে আসছে।
          </p>
        </section>

        {/* Methods */}
        <section
          id="methods"
          className="bg-white rounded-lg shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ७. পদ্ধতি ও প্রক্রিয়া
          </h2>
          <p className="text-lg leading-relaxed mb-6">
            জুম চাষের মূল ধাপসমূহ নিম্নরূপ:
          </p>
          <div className="space-y-4 mb-6">
            <div className="flex items-start">
              <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                ১
              </span>
              <div>
                <h3 className="font-semibold text-black">
                  পাহাড়ি জমি নির্বাচন
                </h3>
                <p className="text-black">
                  উপযুক্ত ঢাল এবং বন আচ্ছাদিত জমি নির্বাচন করা হয়
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                २
              </span>
              <div>
                <h3 className="font-semibold text-black">
                  গাছপালা কেটে শুকানো
                </h3>
                <p className="text-black">
                  শুকনো মৌসুমে জমির সমস্ত গাছপালা, লতা-পাতা কেটে ফেলা হয়
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                ३
              </span>
              <div>
                <h3 className="font-semibold text-black">
                  শুকনো গাছপালা পোড়ানো
                </h3>
                <p className="text-black">
                  শুকনো জিনিসপত্র পোড়ানো হয় যা প্রাকৃতিক সার হিসেবে কাজ করে
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                ४
              </span>
              <div>
                <h3 className="font-semibold text-black">বীজ বপন</h3>
                <p className="text-black">
                  বৃষ্টির মৌসুমে ধান, ভুট্টা, মরিচ, হলুদ, আদা একসাথে রোপণ করা
                  হয়
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                ५
              </span>
              <div>
                <h3 className="font-semibold text-black">আগাছা পরিষ্কার</h3>
                <p className="text-black">
                  ফসল বৃদ্ধির সময় আগাছা অপসারণ করা হয়
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                ६
              </span>
              <div>
                <h3 className="font-semibold text-black">ফসল সংগ্রহ</h3>
                <p className="text-black">ফসল পরিপক্ক হলে সংগ্রহ করা হয়</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                ७
              </span>
              <div>
                <h3 className="font-semibold text-black">
                  জমি ফেলে নতুন স্থানে স্থানান্তর
                </h3>
                <p className="text-black">
                  কয়েক বছর পর জমি ফেলে রেখে অন্য জমিতে চাষ করা হয়
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Importance & Benefits */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ८. गुरुत्व ও उपकारिता
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-4 text-lg">
                ক. খাদ্য নিরাপত्ता
              </h3>
              <p className="text-black">
                पাहाড़ी जनगोष्ठीर খাद्य চাহिदा पূरणে जुम चास गुरुत्वपूर्ण भूमिका
                पालन করे।
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-4 text-lg">
                খ. সাংस्कृतिक गुरुत्व
              </h3>
              <p className="text-black">
                এট पाहाড़ी जनगोष्ठीर ऐतिहास र संस्कृतिको एक अविচ्छेद्य अंश।
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-4 text-lg">
                গ. बहुmukhi फसल उत्पादन
              </h3>
              <p className="text-black">
                एकै जमिमा विभिन्न प्रकार फसल उत्पादन सम्भव छ, जो खाद्य बैचित्र्य
                निश्चित करे।
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-4 text-lg">
                ঘ. परिवेशवान्धी चास
              </h3>
              <p className="text-black">
                जुम चासे तुलनामुलकभाবे रासायनिक सार र कीटनाशकको उपयोग कम।
              </p>
            </div>
          </div>
        </section>

        {/* Environmental & Economic Impact */}
        <section id="impact" className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ९. পরিবেশগত ও অর্থনৈতিক প্রভাব
          </h2>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-black mb-4">
              পরিবেশগত প্রভাব (নেতিবাচক)
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-black mb-2">বন উজাড়</h4>
                <p className="text-black">
                  গত কয়েক দশকে পার্বত্য অঞ্চলে বনভূমির পরিমাণ উল্লেখযোগ্যভাবে
                  কমে গেছে (৪০ বছরে প্রায় ৬০%)।
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-black mb-2">ভূমিক্ষয়</h4>
                <p className="text-black">
                  গড়ে প্রতি হেক্টরে ১৫–२० টন মাটি ক্ষয় হচ্ছে, যা কৃষি
                  উৎপাদনশীলতা হ্রাস করছে।
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-black mb-2">
                  জীববৈচিত্র্যের ক্ষতি
                </h4>
                <p className="text-black">
                  বন পোড়ানোর কারণে প্রায় १२७ প্রজাতির উদ্ভিদ ও প্রাণীর
                  আবাসস্থল ধ্বংস হচ্ছে।
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-black mb-2">
                  জলবায়ু পরিবর্তন
                </h4>
                <p className="text-black">
                  কার্বন নিঃসরণ বৃদ্ধি এবং স্থানীয় জলবায়ুর উপর নেতিবাচক প্রভাব
                  পড়ছে।
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-orange-700 mb-4">
              অর্থনৈতিক প্রভাব
            </h3>
            <div className="overflow-x-auto text-black">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-orange-100">
                    <th className="border border-slate-300 p-3 text-left">
                      বিষয়
                    </th>
                    <th className="border border-slate-300 p-3 text-left">
                      অবস্থা
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 p-3 font-semibold">
                      আয়
                    </td>
                    <td className="border border-slate-300 p-3">
                      অনিয়মিত এবং অনিশ্চিত
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-slate-300 p-3 font-semibold">
                      খাদ্য নিরাপত্তা
                    </td>
                    <td className="border border-slate-300 p-3">
                      ঝুঁকিপূর্ণ (१३% পরিবার সারা বছর খাদ্য নিরাপত্তা নিশ্চিত
                      করতে পারে না)
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 p-3 font-semibold">
                      বিকল্প কর্মসংস্থান
                    </td>
                    <td className="border border-slate-300 p-3">
                      সীমিত এবং অপর্যাপ্ত
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-slate-300 p-3 font-semibold">
                      উৎপাদনশীলতা
                    </td>
                    <td className="border border-slate-300 p-3">
                      ক্রমাগত হ্রাস পাচ্ছে
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Problems Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            १०. সমস্যা ও চ্যালেঞ্জ
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">জমির स्वल्पता</h4>
                <p className="text-black text-sm">
                  জনসংখ्या বৃद्ধির कारणে चाषयोग्य जमির परिमाण ह्रास पाच્ছে
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">বনভূমি হ్rাস</h4>
                <p className="text-black text-sm">
                  প्राकृतिक बनभूમि द्रुत गতिते ध्वंस हच्छे
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">চक्रकाल হ্रास</h4>
                <p className="text-black text-sm">
                  १५–२५ বছর থेকে कмे ३–५ बছरे नेmे एseছे
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">उर्वरता क्षय</h4>
                <p className="text-black text-sm">
                  matiरि उर्बरता क्रmाگत कмछे
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">
                  आधुனिक प्रyुक्तिर अभाब
                </h4>
                <p className="text-black text-sm">
                  नतुन प्रyुक्ति ओ प्रशिक्षणेर सीmाbद्धता
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">বনभूმि হ್rাস</h4>
                <p className="text-black text-sm">
                  প্রাকৃতিক বনভূমি দ্রুত গতিতে ধ্বংস হচ্ছে
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">চক्রকাল হ্রাস</h4>
                <p className="text-black text-sm">
                  १५–२५ বছর থেকে কমে ३–५ বছরে নেমে এসেছে
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">উর্বরতা ক्षय</h4>
                <p className="text-black text-sm">মাটির উর्বरता ক्রमাগत কমছে</p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">
                  আধুনिক প्রযুক्তির অভाব
                </h4>
                <p className="text-black text-sm">
                  নতুন প्रযুक्তি ও প्रशिक्षणের সীমাবদ्ধता
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg flex items-start">
              <span className="text-red-600 font-bold text-2xl mr-3">•</span>
              <div>
                <h4 className="font-semibold text-black">সহায়তা সীমিত</h4>
                <p className="text-black text-sm">
                  সরকারি ও এনজিও সহায়তা অপর্याप्त
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Charts Section */}
        <section id="charts" className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ११. গবেषणার পরिसांख्यान
          </h2>
          <p className="text-lg leading-relaxed mb-8">
            গবেषणায় নিम्नোक्त गुरुत्वपूर्ण তথ্যসমूह প्रকाশিত হয়েছে:
          </p>
          <div className="overflow-x-auto mb-8 text-black">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-slate-300 p-3 text-left">
                    বিষয়
                  </th>
                  <th className="border border-slate-300 p-3 text-left">
                    গবেषণার ফলাফল
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 p-3 font-semibold">
                    জুम চক्रকাल
                  </td>
                  <td className="border border-slate-300 p-3">গড়ে ५.५ বছर</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3 font-semibold">
                    বনভूmi হ्रास
                  </td>
                  <td className="border border-slate-300 p-3">
                    ४० বছরে প्রায় ६०%
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3 font-semibold">
                    भूmिक्षय
                  </td>
                  <td className="border border-slate-300 p-3">
                    গড়ে १८.५ टन/हेक्टर
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3 font-semibold">
                    जीববैчित्र्य हुमकि
                  </td>
                  <td className="border border-slate-300 p-3">१२७ প्রजाтि</td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3 font-semibold">
                    खाद्য अनिরापत्ता
                  </td>
                  <td className="border border-slate-300 p-3">६३%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-semibold text-black mb-4">
              বৃক্ষ সম্পদ হ্রাস (হাজার হেক্টর)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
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
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-semibold text-black mb-4">
              জেলা অনুযায়ী মাটি ক্ষয়
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={soilErosion}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#84cc16" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-4">
              জীববৈচিত্র্যের অবস্থা
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={biodiversity}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label
                  dataKey="value"
                >
                  {biodiversity.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Government Policies */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            १२. सरকारी नीति ও उद्योग
          </h2>
          <p className="text-lg leading-relaxed mb-6 text-black">
            बांग्लादेश सरकार ओ विभिन्न एनजीओ पार्वत्य अंचलmा कयेकोटा
            गुरुत्वपूर्ण उद्योग ग्रहण गरेको छ:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-black mb-2">
                बन संरक्षण कर्मसूची
              </h4>
              <p className="text-black text-sm">
                पार्वत्य अंचलmा बन रक्षा र पुनर्निर्माण प्रकल्प
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-black mb-2">सामाजिक बनायन</h4>
              <p className="text-black text-sm">
                सं प्रदाय-आधारित बनृक्षरोपण कर्यक्रम
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-black mb-2">कृषि सं प्रसारण</h4>
              <p className="text-black text-sm">
                आधुनिक कृषि प्रyुक्ति प्रशिक्षण प्रकल्प
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-black mb-2">
                क्षुद्र ऋण कार्यक्रम
              </h4>
              <p className="text-black text-sm">
                पाहाडी कृषकों के लिए आर्थिक सहायता
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-black mb-2">
                जीबिका प्रशिक्षण
              </h4>
              <p className="text-black text-sm">
                विकल्प जीबिकार जन्य दक्षता उन्नय न
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-black mb-2">सहायता कर्मसूची</h4>
              <p className="text-black text-sm">
                पाहाडी कृषकों के लिए विशेष सहायता
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-blue-700 mb-2">
                সামाजिक বनায়न
              </h4>
              <p className="text-black text-sm">
                সম্প्रদায়-आधारित বनৃक्षरোपण কর্যক্রम
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-blue-700 mb-2">
                কৃषि সম्প्रসারण
              </h4>
              <p className="text-black text-sm">
                আধুনिক কৃषि প्রযुक्তি প्रশिक्षण প्রকल्প
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-blue-700 mb-2">
                ক्षुদ्र ऋण कार्यక्रम
              </h4>
              <p className="text-black text-sm">
                पाহाडी কৃषকদের जন্য আর्थिक সহায়তা
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-blue-700 mb-2">
                জीবिকা প्रشिक्षण
              </h4>
              <p className="text-black text-sm">
                বিকल्प जीবिকার জन्य দক्षता উন्নয়n
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold text-blue-700 mb-2">
                সহায়तা কর्मসूচि
              </h4>
              <p className="text-black text-sm">
                पাहाडী कृषकদের জন्য বিশेষ সहায়tा
              </p>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section
          id="solutions"
          className="bg-white rounded-lg shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            १३. আধুনिক বিকल्प ও টেকসই সমाधान
          </h2>
          <p className="text-lg leading-relaxed mb-6">
            جুम चाषের टेকসই बिकल्प हिसáब नিmnokt पद्धतिगulো कার्यকर हতे पाre:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-3">
                १. एग्रोफরेस्ट्री
              </h3>
              <p className="text-black">
                फलज ও बनج गăछের साथ कृषि कार्यक्रm पrिचালना
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-3">
                २. কফি ও মসালা চাষ
              </h3>
              <p className="text-black">
                पाहाडী अंचलে कफी, आदা, हलुद ও गोलmorिच चাष लाभजनक हते पारे
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-3">३. টেरેস कृषि</h3>
              <p className="text-black">
                ঢালु जमिको ধपন आकარमá ব्यवহार करে मzटी क्षय कমાناю
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-3">४. জैব कृषि</h3>
              <p className="text-black">
                रासायनिकмуक्त कृषि पद्धति पরिवेश रक्षay सहायक
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-3">
                ५. প्রশिक्षण कার्यक्रम
              </h3>
              <p className="text-black">
                স্थানीय जनगोष्ठीको आधुनिक कृषि प्रযुक्তि शिक्षण
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-3">६. बाजार সংयोग</h3>
              <p className="text-black">
                ফসলের ন্যায்य মূল्य নिर्धारण ও বিक्रয় চ्यানेल
              </p>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section
          id="solutions"
          className="bg-white rounded-lg shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ७. সমাধান
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-4 rounded border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-2">কৃষি বৈচিত্র্য</h3>
              <p className="text-black">মিশ্র ফসল চাষ এবং বাগান ফসলের প্রচার</p>
            </div>
            <div className="bg-green-50 p-4 rounded border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-2">বনায়ন</h3>
              <p className="text-black">ঢাল এবং মেড়িতে বৃক্ষরোপণ</p>
            </div>
            <div className="bg-green-50 p-4 rounded border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-2">মাটি সংরক্ষণ</h3>
              <p className="text-black">সোপ ব্যবস্থা এবং তথ্য সারি রোপণ</p>
            </div>
            <div className="bg-green-50 p-4 rounded border-l-4 border-green-600">
              <h3 className="font-semibold text-black mb-2">প্রশিক্ষণ</h3>
              <p className="text-black">সচেতনতা এবং দক্ষতা উন্নয়ন কর্মসূচি</p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            १४. উপसংহার
          </h2>
          <p className="text-lg leading-relaxed mb-4 text-black">
            জুम চাষ বাংলাদেশের পার્વত্য অঞ্চलের একটি গুরুত্বপূर्ণ ঐতিহ্যবाহী
            কৃषि ব्यবস्था। এটি بहु पाहाडी जनগोष्ठीর जीवन, संस���कृति ও अर्थनीतির
            साथ गভीरभाবे सम्बंधित। তবে বर્તમান সময়ে जुम चाषের चक्रকाल कमे
            যাওয়া, बनभूमि ধ्वंस वे भूमिक्षयের कारणे পরिवेशगत वर्लन मारাत्मকभाবे
            क्षतिग्रंत हो रहेको छ।
          </p>
          <p className="text-lg leading-relaxed mb-4 text-black">
            गबेषणामा प्रमाणित भएको छ कि, सटीक पরिकल्पना, आधुनिक प्रযुक्ति, टेकসई
            कृषि ব্যবस्था और सरकारी सहायতार माध्यमले जुम चाषको नकारात्मक प्रभाव
            कमायो सम्भव छ। एकैसाथ पाहाडी जनगोष्ठीको ऐतिहास र जीविका रक्षा गरणु
            पनि जरुरी छ।
          </p>
          <p className="text-lg leading-relaxed font-semibold text-black">
            सुतरां परिबेश संरक्षण और पाहाडी जनगोष्ठीको उन्नयनको बिचमा एक
            संतुलनपूर्ण नीति अपनाइनु ही भविष्यतको प्रधान चुनौती हो।
          </p>
        </section>

        {/* References */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            १५. তথ्যসূত্র / গ্রন্থপঞ्জি
          </h2>
          <ul className="space-y-3 text-black">
            <li>
              <span className="font-semibold">[१]</span> Geertz, C. (1963).
              Agricultural Involution. University of California Press.
            </li>
            <li>
              <span className="font-semibold">[२]</span> Hasan, M. (2015). Soil
              Erosion in Hill Tracts. Dhaka University Press.
            </li>
            <li>
              <span className="font-semibold">[३]</span> Islam, M. N., et al.
              (2010). Deforestation trends in Chittagong Hill Tracts. Journal of
              Environmental Studies, 12(3), 45–58.
            </li>
            <li>
              <span className="font-semibold">[४]</span> Chowdhury, S. (2018).
              Biodiversity Loss due to Shifting Cultivation. IUCN Bangladesh.
            </li>
            <li>
              <span className="font-semibold">[५]</span> Ullah, A. (2017).
              Alternative Livelihoods in CHT. PRISM Publication.
            </li>
            <li>
              <span className="font-semibold">[६]</span> Lambin, E. F., et al.
              (2001). The causes of land-use and land-cover change. Proceedings
              of the National Academy of Sciences, 98(8), 427–431.
            </li>
            <li>
              <span className="font-semibold">[७]</span> Bangladesh Forest
              Department. (२०२३). Forest Cover Change Report. Dhaka: Government
              of Bangladesh.
            </li>
            <li>
              <span className="font-semibold">[८]</span> Ministry of
              Agriculture. (२०२२). Shifting Cultivation and Soil Health Survey.
              Dhaka: Government of Bangladesh.
            </li>
          </ul>
        </section>

        {/* References */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ९. তথ্যসূত্র
          </h2>
          <ul className="space-y-3">
            <li className="text-black">
              <span className="font-semibold">[১]</span> Geertz, C. (1963).
              Agricultural Involution.
            </li>
            <li className="text-black">
              <span className="font-semibold">[२]</span> Islam, M.N. et al.
              (2010). Deforestation Trends in CHT.
            </li>
            <li className="text-black">
              <span className="font-semibold">[३]</span> Hasan, M. (2015). Soil
              Erosion in Hill Tracts.
            </li>
            <li className="text-black">
              <span className="font-semibold">[४]</span> Chowdhury, S. (2018).
              Biodiversity Loss due to Shifting Cultivation.
            </li>
          </ul>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-10 px-4 mt-10">
        <p className="text-lg">© २०२६ | বাংলাদেশে জুম চাষ গবেষণা ওয়েবসাইট</p>
      </footer>
    </main>
  );
}
