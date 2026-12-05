"use client";

import Link from "next/link";

export default function ChtSchematicMap({ isEnglish = false }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
        <div>
          <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
            {isEnglish ? "FIG. 0 · GEOGRAPHIC ORIENTATION" : "চিত্র ০ · ভৌগোলিক দিকনির্দেশক মানচিত্র"}
          </p>
          <h3 className="font-display mt-0.5 text-xl font-semibold text-stone-900">
            {isEnglish
              ? "The Three Districts of the Chittagong Hill Tracts"
              : "পার্বত্য চট্টগ্রামের তিনটি জেলা ও সীমান্ত অবস্থান"}
          </h3>
        </div>
        <span className="font-mono-folio text-[11px] text-stone-500">
          {isEnglish ? "Click any district to open profile" : "যেকোনো জেলায় ক্লিক করে প্রোফাইল দেখুন"}
        </span>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 p-2 sm:p-4">
        <svg
          viewBox="0 0 900 540"
          className="h-auto w-full"
          role="img"
          aria-label={
            isEnglish
              ? "Schematic orientation map of Khagrachhari, Rangamati and Bandarban"
              : "খাগড়াছড়ি, রাঙামাটি ও বান্দরবানের প্রতীকী দিকনির্দেশক মানচিত্র"
          }
        >
          <rect x="0" y="0" width="900" height="540" rx="16" fill="#f7f9f7" />

          {/* Neighboring labels */}
          <text x="58" y="66" fill="#57534e" fontSize="15" fontWeight="700" letterSpacing="1">
            {isEnglish ? "TRIPURA, INDIA" : "ত্রিপুরা, ভারত"}
          </text>
          <text x="655" y="66" fill="#57534e" fontSize="15" fontWeight="700" letterSpacing="1">
            {isEnglish ? "MIZORAM, INDIA" : "মিজোরাম, ভারত"}
          </text>
          <text
            x="64"
            y="340"
            fill="#57534e"
            fontSize="15"
            fontWeight="700"
            letterSpacing="1"
            transform="rotate(-90 64 340)"
          >
            {isEnglish ? "CHATTOGRAM" : "চট্টগ্রাম"}
          </text>
          <text x="58" y="486" fill="#57534e" fontSize="14" fontWeight="700">
            {isEnglish ? "COX'S BAZAR" : "কক্সবাজার"}
          </text>
          <text
            x="735"
            y="435"
            fill="#57534e"
            fontSize="15"
            fontWeight="700"
            letterSpacing="1"
            transform="rotate(-90 735 435)"
          >
            {isEnglish ? "MYANMAR" : "মিয়ানমার"}
          </text>

          {/* North arrow */}
          <g transform="translate(815, 110)">
            <line x1="0" y1="36" x2="0" y2="0" stroke="#064e3b" strokeWidth="2.5" />
            <polygon points="0,-6 -6,8 6,8" fill="#064e3b" />
            <text x="0" y="56" textAnchor="middle" fill="#064e3b" fontSize="15" fontWeight="700">
              {isEnglish ? "N" : "উ"}
            </text>
          </g>

          {/* Khagrachhari Polygon */}
          <Link href="/khagrachhari" className="group cursor-pointer">
            <polygon
              points="126,188 242,102 384,132 390,235 190,242"
              fill="#a7c4a0"
              fillOpacity="0.88"
              stroke="#3f6a46"
              strokeWidth="2.8"
              className="transition-all duration-200 hover:fill-[#8cb884]"
            />
            <text x="255" y="185" textAnchor="middle" fill="#14331d" fontSize="18" fontWeight="700">
              {isEnglish ? "KHAGRACHHARI" : "খাগড়াছড়ি"}
            </text>
            <text x="255" y="206" textAnchor="middle" fill="#1e462a" fontSize="12" fontWeight="600">
              {isEnglish ? "714,119 · 9 Upazilas" : "৭,১৪,১১৯ · ৯ উপজেলা"}
            </text>
          </Link>

          {/* Rangamati Polygon */}
          <Link href="/rangamati" className="group cursor-pointer">
            <polygon
              points="268,230 386,172 582,188 668,248 568,348 416,386 314,316"
              fill="#9dbcd0"
              fillOpacity="0.88"
              stroke="#2c5d78"
              strokeWidth="2.8"
              className="transition-all duration-200 hover:fill-[#83adc8]"
            />
            <text x="480" y="264" textAnchor="middle" fill="#133447" fontSize="19" fontWeight="700">
              {isEnglish ? "RANGAMATI" : "রাঙামাটি"}
            </text>
            <text x="480" y="285" textAnchor="middle" fill="#1b4761" fontSize="12" fontWeight="600">
              {isEnglish ? "647,586 · 10 Upazilas" : "৬,৪৭,৫৮৬ · ১০ উপজেলা"}
            </text>
          </Link>

          {/* Bandarban Polygon */}
          <Link href="/bandarban" className="group cursor-pointer">
            <polygon
              points="418,354 574,318 704,358 728,434 624,492 484,474 414,412"
              fill="#d4aa81"
              fillOpacity="0.9"
              stroke="#8f5a2b"
              strokeWidth="2.8"
              className="transition-all duration-200 hover:fill-[#c79563]"
            />
            <text x="568" y="416" textAnchor="middle" fill="#47280d" fontSize="19" fontWeight="700">
              {isEnglish ? "BANDARBAN" : "বান্দরবান"}
            </text>
            <text x="568" y="437" textAnchor="middle" fill="#5c3513" fontSize="12" fontWeight="600">
              {isEnglish ? "481,106 · 7 Upazilas" : "৪,৮১,১০৬ · ৭ উপজেলা"}
            </text>
          </Link>

          {/* Rivers: Chengi / Karnaphuli & Sangu */}
          <polyline
            points="332,134 388,176 446,208 492,282 518,308"
            fill="none"
            stroke="#1e6b94"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="364" y="114" fill="#1e5a7a" fontSize="12" fontWeight="600" transform="rotate(20 364 114)">
            {isEnglish ? "Chengi / Karnaphuli system" : "চেঙ্গি / কর্ণফুলী নদী-ব্যবস্থা"}
          </text>

          <polyline
            points="626,332 652,374 636,418 670,458"
            fill="none"
            stroke="#1e6b94"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="665" y="388" fill="#1e5a7a" fontSize="12" fontWeight="600" transform="rotate(-75 665 388)">
            {isEnglish ? "Sangu River" : "সাঙ্গু নদী"}
          </text>

          {/* Reference Landmarks */}
          {[
            { cx: 288, cy: 218, bn: "আলুটিলা", en: "Alutila", dx: 10, dy: 14 },
            { cx: 512, cy: 230, bn: "সাজেক", en: "Sajek", dx: 10, dy: 4 },
            { cx: 472, cy: 292, bn: "কাপ্তাই হ্রদ", en: "Kaptai Lake", dx: 10, dy: 6 },
            { cx: 590, cy: 306, bn: "নীলগিরি / চিম্বুক", en: "Nilgiri / Chimbuk", dx: 10, dy: 6 },
            { cx: 610, cy: 392, bn: "বগালেক", en: "Boga Lake", dx: 10, dy: 5 },
          ].map((pt) => (
            <g key={pt.en}>
              <circle cx={pt.cx} cy={pt.cy} r="5" fill="#064e3b" stroke="#ffffff" strokeWidth="1.5" />
              <text
                x={pt.cx + pt.dx}
                y={pt.cy + pt.dy}
                fill="#1c1917"
                fontSize="12.5"
                fontWeight="600"
              >
                {isEnglish ? pt.en : pt.bn}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-stone-600">
        {isEnglish
          ? "* Schematic relative-location diagram only; not a surveyed boundary or navigation map. For exact administrative boundaries, consult the official BBS 2022 CHT administrative map (26 upazilas)."
          : "* এটি কেবল প্রতীকী ভৌগোলিক দিকনির্দেশক চিত্র; জরিপকৃত সীমানা বা দূরত্ব পরিমাপের মানচিত্র নয়। সরকারি সীমানার জন্য বিবিএস ২০২২-এর ২৬ উপজেলার প্রশাসনিক মানচিত্র দেখুন।"}
      </p>
    </div>
  );
}
