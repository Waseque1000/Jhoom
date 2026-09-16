"use client";

import { useState } from "react";
import Link from "next/link";

export default function KhagrachhariPage() {
  const [language, setLanguage] = useState("bn");
  const isEnglish = language === "en";

  const content = {
    title: isEnglish ? "Khagrachhari District" : "খাগড়াছড়ি জেলা",
    subtitle: isEnglish 
      ? "A prominent district in the Chittagong Hill Tracts, home to diverse indigenous communities and scenic landscapes." 
      : "পার্বত্য চট্টগ্রামের একটি অন্যতম জেলা, যা বৈচিত্র্যময় আদিবাসী সম্প্রদায় এবং প্রাকৃতিক সৌন্দর্যের জন্য পরিচিত।",
    back: isEnglish ? "Back to Home" : "নীড়ে ফিরে যান",
    sections: [
      {
        id: "geography",
        title: isEnglish ? "Geography & Demographics" : "ভৌগলিক অবস্থান ও জনসংখ্যা",
        details: isEnglish 
          ? "According to the 2022 Census, Khagrachhari District has a population of 714,119 with an average of 4.14 people per household (total 169,526 households). The population density is 260 people per sq km. The literacy rate is 71.80%, and there is a sex ratio of 100.27 males to 100 females. About 41.74% of the population lives in urban areas."
          : "২০২২ সালের আদমশুমারি অনুযায়ী, খাগড়াছড়ি জেলার মোট জনসংখ্যা ৭১৪,১১৯ জন, যেখানে পরিবার প্রতি গড় সদস্য সংখ্যা ৪.১৪ (মোট ১৬৯,৫২৬টি পরিবার)। জনসংখ্যার ঘনত্ব প্রতি বর্গ কিলোমিটারে ২৬০ জন। জেলার সাক্ষরতার হার ৭১.৮০% এবং নারী-পুরুষের অনুপাত ১০০:১০০.২৭। জনসংখ্যার প্রায় ৪১.৭৪% শহরাঞ্চলে বাস করে।"
      },
      {
        id: "ethnicity",
        title: isEnglish ? "Ethnic Diversity" : "জাতিগত বৈচিত্র্য",
        details: isEnglish 
          ? "As per the 2022 Census, 48.93% (349,390) of the population are indigenous people, while Bengalis form the largest group at 51.07%. The major ethnic minorities include Chakma (175,165 / 24.5%), Tripura (98,500 / 13.8%), and Marma (74,210 / 10.4%). Smaller communities account for the remaining 0.21%."
          : "২০২২ সালের আদমশুমারি অনুযায়ী, জেলার মোট জনসংখ্যার ৪৮.৯৩% (৩৪৯,৩৯০ জন) আদিবাসী এবং বাঙালিরা সবচেয়ে বড় গোষ্ঠী (৫১.০৭%)। প্রধান ক্ষুদ্র নৃগোষ্ঠীগুলোর মধ্যে রয়েছে চাকমা (১৭৫,১৬৫ জন / ২৪.৫%), ত্রিপুরা (৯৮,৫০০ জন / ১৩.৮%) এবং মারমা (৭৪,২১০ জন / ১০.৪%)। অন্যান্য ছোট সম্প্রদায়গুলোর পরিমাণ ০.২১%।"
      },
      {
        id: "administration",
        title: isEnglish ? "Administration (Upazilas)" : "প্রশাসন (উপজেলা)",
        details: isEnglish 
          ? "The district is divided into several Upazilas (sub-districts). The major ones include Khagrachhari Sadar, Dighinala, Guimara, Lakshmichhari, Mahalchhari, Manikchhari, Matiranga, Panchhari, and Ramgarh. Matiranga has the highest percentage of Bengalis (76.10%), while Dighinala has a significant Chakma majority (53.38%), and Guimara has the highest Marma population percentage."
          : "জেলাটি কয়েকটি উপজেলায় বিভক্ত। এর মধ্যে প্রধানগুলো হলো খাগড়াছড়ি সদর, দীঘিনালা, গুইমারা, লক্ষ্মীছড়ি, মহালছড়ি, মানিকছড়ি, মাটিরাঙ্গা, পানছড়ি এবং রামগড়। মাটিরাঙ্গায় সবচেয়ে বেশি বাঙালি বসবাস করে (৭৬.১০%), দীঘিনালায় চাকমাদের সংখ্যাগরিষ্ঠতা (৫৩.৩৮%) এবং গুইমারায় মারমাদের হার সর্বোচ্চ।"
      },
      {
        id: "history",
        title: isEnglish ? "History & Heritage" : "ইতিহাস ও ঐতিহ্য",
        details: isEnglish 
          ? "The Chittagong Hill Tracts came under the control of the British East India Company in 1760. The Mong Circle (Marma) was formed here in 1860. The area was upgraded to a district (zila) in 1983. The Khagrachhari Hill District Council is the focal point of administration following the 1997 Peace Accord. Notable heritage sites include the Rajbari of the Mong Circle and the large Dighi in Dighinala."
          : "১৭৬০ সালে পার্বত্য চট্টগ্রাম ব্রিটিশ ইস্ট ইন্ডিয়া কোম্পানির নিয়ন্ত্রণে আসে। ১৮৬০ সালে এখানে মং সার্কেল (মারমা) গঠিত হয়। ১৯৮৩ সালে এটি জেলায় উন্নীত হয়। ১৯৯৭ সালের শান্তি চুক্তির পর থেকে খাগড়াছড়ি পার্বত্য জেলা পরিষদ প্রশাসনের মূল কেন্দ্র। মং সার্কেলের রাজবাড়ি এবং দীঘিনালার বড় দীঘি এখানকার উল্লেখযোগ্য ঐতিহ্যবাহী স্থান।"
      },
      {
        id: "economy",
        title: isEnglish ? "Economy & Education" : "অর্থনীতি ও শিক্ষা",
        details: isEnglish 
          ? "Most people rely on agriculture (59.92%), particularly traditional Jhum cultivation, followed by commerce (10.67%) and services (7.94%). Tourism is also a growing income source. The district has a school-going student rate of 44.07% with institutions like Khagrachhari Government College."
          : "অধিকাংশ মানুষ কৃষি (৫৯.৯২%), বিশেষ করে ঐতিহ্যবাহী জুম চাষের ওপর নির্ভরশীল, এরপরে রয়েছে ব্যবসা (১০.৬৭%) এবং চাকরি (৭.৯৪%)। পর্যটনও একটি ক্রমবর্ধমান আয়ের উৎস। জেলায় স্কুলে যাওয়া শিক্ষার্থীর হার ৪৪.০৭% এবং খাগড়াছড়ি সরকারি কলেজ এর মতো প্রতিষ্ঠান রয়েছে।"
      },
      {
        id: "geography_extra",
        title: isEnglish ? "Rivers & Climate" : "নদী ও জলবায়ু",
        details: isEnglish 
          ? "The district features prominent rivers such as the Chengi (the longest), Feni, and Maini. The annual temperature ranges from 13°C to 34.6°C, with an average annual rainfall of 3,031 mm."
          : "জেলায় চেঙ্গী (দীর্ঘতম), ফেনী এবং মাইনী এর মতো উল্লেখযোগ্য নদী রয়েছে। বার্ষিক তাপমাত্রা ১৩°C থেকে ৩৪.৬°C এর মধ্যে থাকে এবং গড় বার্ষিক বৃষ্টিপাত ৩,০৩১ মিমি।"
      }
    ]
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-emerald-100/60 shadow-sm">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 opacity-90" />
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 transition-colors group">
            <svg className="transform transition-transform group-hover:-translate-x-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            <span className="font-semibold text-sm tracking-wide">{content.back}</span>
          </Link>
          
          <button
            type="button"
            className="rounded-full border border-emerald-200 bg-emerald-50 px-5 py-2 text-xs font-bold uppercase tracking-wider text-emerald-700 shadow-sm transition hover:bg-emerald-100 hover:shadow"
            onClick={() => setLanguage(isEnglish ? "bn" : "en")}
          >
            {isEnglish ? "বাংলা" : "English"}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-emerald-950 text-white py-24 md:py-32 shadow-inner">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(167,243,208,0.15),transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.15),transparent_40%)]" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-900/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-300 mb-8 backdrop-blur-sm shadow-sm">
            {isEnglish ? "District Profile" : "জেলা পরিচিতি"}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-r from-emerald-100 to-white bg-clip-text text-transparent">
            {content.title}
          </h1>
          <p className="max-w-3xl mx-auto text-xl md:text-2xl text-emerald-100/80 leading-relaxed font-light">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* Content Sections */}
      <section className="mx-auto max-w-5xl px-6 py-16 -mt-16 relative z-10">
        <div className="grid gap-8">
          {content.sections.map((section, idx) => (
            <div key={section.id} className="group rounded-3xl border border-slate-200/60 bg-white/80 p-8 md:p-12 shadow-xl shadow-emerald-900/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-900/10 hover:bg-white">
              <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 text-emerald-700 font-extrabold text-2xl shadow-sm border border-emerald-100/50 group-hover:scale-110 transition-transform duration-300">
                  {idx + 1}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight group-hover:text-emerald-900 transition-colors">{section.title}</h2>
                  <p className="text-lg leading-relaxed text-slate-600 font-medium">
                    {section.details}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
