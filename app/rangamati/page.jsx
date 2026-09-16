"use client";

import { useState } from "react";
import Link from "next/link";

export default function RangamatiPage() {
  const [language, setLanguage] = useState("bn");
  const isEnglish = language === "en";

  const content = {
    title: isEnglish ? "Rangamati District" : "রাঙ্গামাটি জেলা",
    subtitle: isEnglish 
      ? "The largest district of Bangladesh, known for its scenic beauty, Kaptai Lake, and rich indigenous culture." 
      : "বাংলাদেশের বৃহত্তম জেলা, যা এর প্রাকৃতিক সৌন্দর্য, কাপ্তাই হ্রদ এবং সমৃদ্ধ আদিবাসী সংস্কৃতির জন্য পরিচিত।",
    back: isEnglish ? "Back to Home" : "নীড়ে ফিরে যান",
    sections: [
      {
        id: "geography",
        title: isEnglish ? "Geography & Demographics" : "ভৌগলিক অবস্থান ও জনসংখ্যা",
        details: isEnglish 
          ? "Rangamati spans 6,116.11 sq km in the Chittagong Division. It is bounded by Tripura (India) to the north, Bandarban to the south, Mizoram (India) and Chin State (Myanmar) to the east, and Khagrachhari/Chittagong to the west. The total population is 595,979 (Male: 313,076, Female: 282,903). Religious demographics include Buddhist (347,038), Muslim (209,465), Hindu (30,244), and Christian (8,663). It is home to diverse indigenous communities such as Santal, Chakma, Marma, Manipuri, Tanchangya, Tripura, Bome, Chak, Khumi, Kheyang, Lushei, Mro, Murang, and Pankho. Main rivers include Karnafuli, Kassalong, Chengi, and Myani."
          : "রাঙ্গামাটি চট্টগ্রাম বিভাগের ৬,১১৬.১১ বর্গ কিমি জুড়ে বিস্তৃত। এর উত্তরে ত্রিপুরা, দক্ষিণে বান্দরবান, পূর্বে মিজোরাম ও মিয়ানমার এবং পশ্চিমে খাগড়াছড়ি ও চট্টগ্রাম। মোট জনসংখ্যা ৫৯৫,৯৭৯ (পুরুষ: ৩১৩,০৭৬, নারী: ২৮২,৯০৩)। ধর্মের ভিত্তিতে বৌদ্ধ (৩৪৭,০৩৮), মুসলিম (২০৯,৪৬৫), হিন্দু (৩০,২৪৪) এবং খ্রিষ্টান (৮,৬৬৩)। এখানে সাঁওতাল, চাকমা, মারমা, মণিপুরী, তঞ্চঙ্গ্যা, ত্রিপুরা, বম, চাক, খুমী, খিয়াং, লুসাই, মুরং ও পাংখোয়াদের বসবাস। প্রধান নদী: কর্ণফুলী, কাসালং, চেঙ্গী ও মাইনী।"
      },
      {
        id: "administration",
        title: isEnglish ? "Administration" : "প্রশাসন",
        details: isEnglish 
          ? "Rangamati was turned into a district in 1983. It has 10 upazilas, 2 municipalities, and 49 unions. Baghaichhari is the largest upazila (1931.28 sq km) and Rajasthali is the smallest (145.04 sq km). The upazilas are: Kawkhali, Kaptai, Juraichhari, Naniarchar, Barkal, Baghaichhari, Belaichhari, Rangamati Sadar, Rajasthali, and Langadu."
          : "১৯৮৩ সালে রাঙ্গামাটি জেলা গঠিত হয়। এতে ১০টি উপজেলা, ২টি পৌরসভা এবং ৪৯টি ইউনিয়ন রয়েছে। বাঘাইছড়ি বৃহত্তম (১৯৩১.২৮ বর্গ কিমি) এবং রাজস্থলী ক্ষুদ্রতম (১৪৫.০৪ বর্গ কিমি) উপজেলা। উপজেলাগুলো হলো: কাউখালী, কাপ্তাই, জুরাছড়ি, নানিয়ারচর, বরকল, বাঘাইছড়ি, বিলাইছড়ি, রাঙ্গামাটি সদর, রাজস্থলী এবং লংগদু।"
      },
      {
        id: "liberation",
        title: isEnglish ? "War of Liberation & Heritage" : "মুক্তিযুদ্ধ ও ঐতিহ্য",
        details: isEnglish 
          ? "During the 1971 War of Liberation, Rangamati was under Sector 1. Lance Naik Munshi Abdur Rauf (Bir Srestha) heroically sacrificed his life on April 20 after destroying 2 gunboats. The district was liberated on December 14. Archaeological relics include the Palace of Raja Jan Baksh Khan, the remnants of Raja Harish Chandra Roy's residence (1873), and the Deputy Commissioner's residence (1868)."
          : "১৯৭১ সালের মুক্তিযুদ্ধে রাঙ্গামাটি ১নং সেক্টরের অধীনে ছিল। বীর শ্রেষ্ঠ ল্যান্স নায়েক মুন্সী আবদুর রউফ ২০ এপ্রিল ২টি গানবোট ধ্বংস করে শহীদ হন। ১৪ ডিসেম্বর জেলাটি শত্রুমুক্ত হয়। প্রত্নতাত্ত্বিক নিদর্শনের মধ্যে রাজা জান বকশ খানের রাজবাড়ি, রাজা হরিশ চন্দ্র রায়ের বাসভবনের ধ্বংসাবশেষ (১৮৭৩) এবং জেলা প্রশাসকের বাসভবন (১৮৬৮) উল্লেখযোগ্য।"
      },
      {
        id: "economy",
        title: isEnglish ? "Economy & Education" : "অর্থনীতি ও শিক্ষা",
        details: isEnglish 
          ? "Agriculture is the main source of income (59.08%), followed by service (13.48%) and commerce (10.70%). The average literacy rate is 49.7%. Notable educational institutions include Rangamati Government College, Kachal Degree College, Kawkhali College, and several primary teacher's and technical training institutes."
          : "আয়ের প্রধান উৎস কৃষি (৫৯.০৮%), এরপর চাকরি (১৩.৪৮%) এবং ব্যবসা (১০.৭০%)। গড় সাক্ষরতার হার ৪৯.৭%। উল্লেখযোগ্য শিক্ষাপ্রতিষ্ঠানের মধ্যে রাঙ্গামাটি সরকারি কলেজ, কাচাল ডিগ্রি কলেজ, কাউখালী কলেজ এবং বেশ কয়েকটি পলিটেকনিক ও কারিগরি প্রতিষ্ঠান রয়েছে।"
      },
      {
        id: "culture",
        title: isEnglish ? "Culture & Tourism" : "সংস্কৃতি ও পর্যটন",
        details: isEnglish 
          ? "Folk culture revolves around Biju, Sangrai, Baisabi, and Hal Palani festivals, along with traditional Jhum and Bamboo dances. Key tourist attractions include Kaptai Lake, Chakma Rajbari, Rajban Vihara, Hanging Bridge, Shuvolong Waterfall, Furaman Hill, Satellite Ground Station at Betbunia, Kaptai Hydro-electric Power Centre, and Karnafuli Paper Mill."
          : "বিজু, সাংগ্রাই, বৈসাবি এবং হাল পালানি উৎসব, সাথে জুম ও বাঁশ নৃত্য এখানকার প্রধান লোকসংস্কৃতি। পর্যটকদের প্রধান আকর্ষণের মধ্যে কাপ্তাই হ্রদ, চাকমা রাজবাড়ি, রাজবন বিহার, ঝুলন্ত সেতু, শুভলং ঝর্ণা, ফুরামন পাহাড়, বেতবুনিয়া ভূ-উপগ্রহ কেন্দ্র, কাপ্তাই জলবিদ্যুৎ কেন্দ্র এবং কর্ণফুলী কাগজ কল অন্যতম।"
      }
    ]
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-emerald-100/60">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 opacity-90" />
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            <span className="font-semibold text-sm">{content.back}</span>
          </Link>
          
          <button
            type="button"
            className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
            onClick={() => setLanguage(isEnglish ? "bn" : "en")}
          >
            {isEnglish ? "বাংলা" : "English"}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-emerald-950 text-white py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(167,243,208,0.15),transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.15),transparent_30%)]" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-200 mb-6">
            {isEnglish ? "District Profile" : "জেলা পরিচিতি"}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            {content.title}
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-emerald-100/90 leading-relaxed">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* Content Sections */}
      <section className="mx-auto max-w-4xl px-6 py-16 -mt-10 relative z-10">
        <div className="grid gap-8">
          {content.sections.map((section, idx) => (
            <div key={section.id} className="rounded-3xl border border-slate-200/80 bg-white p-8 md:p-10 shadow-xl shadow-slate-200/40 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 font-bold text-xl">
                  {idx + 1}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.title}</h2>
                  <p className="text-lg leading-relaxed text-slate-600">
                    {section.details}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center text-sm text-slate-500">
          Source: Banglapedia (National Encyclopedia of Bangladesh)
        </div>
      </section>
    </main>
  );
}
