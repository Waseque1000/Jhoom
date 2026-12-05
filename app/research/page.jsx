import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ResearchSearch from "./components/ResearchSearch";
import { TAG_STYLES, TAG_LABELS_BN } from "./components/Markdown";
import { getResearchGroups } from "@/lib/research";

export const metadata = {
  title: "গবেষণা জ্ঞানভাণ্ডার | পার্বত্য চট্টগ্রাম তথ্যভিত্তিক আর্কাইভ",
  description:
    "রাঙামাটি, বান্দরবান ও খাগড়াছড়ি বিষয়ক ১৮টি তথ্যভিত্তিক অধ্যায়ের গবেষণা জ্ঞানভাণ্ডার: ইতিহাস, এগারোটি ক্ষুদ্র নৃগোষ্ঠী, ধর্ম, সংস্কৃতি, জুম চাষ, পরিবেশ, রাজনীতি ও বিবিএস ২০২২ পরিসংখ্যান।",
};

const TAG_HELP_BN = {
  "[Verified]":
    "সরকারি পরিসংখ্যান, মূল আইন বা সরকারি দলিল, অথবা দুই বা ততোধিক স্বাধীন একাডেমিক উৎসে সমর্থিত তথ্য।",
  "[Estimate]":
    "মডেলভিত্তিক, প্রক্ষেপিত, আনুমানিক অথবা একক সূত্রের সংখ্যা — যার ভিত্তি উল্লেখ করা হয়েছে।",
  "[Disputed]":
    "নির্ভরযোগ্য উৎসগুলোর মধ্যে মতভেদ রয়েছে; প্রতিটি অবস্থান তার উৎসসহ উপস্থাপিত।",
  "[Allegation]":
    "কোনো পক্ষ বা মানবাধিকার সংস্থার প্রতিবেদনকৃত দাবি, যা স্বাধীনভাবে নিরূপিত হয়নি।",
  "[Unverified]":
    "বহুল প্রচলিত তথ্য, তবে মূল প্রাথমিক উৎস পাওয়া যায়নি। উদ্ধৃতির আগে যাচাই করুন।",
  "[Data gap]": "এই বিষয়ে নির্ভরযোগ্য বা হালনাগাদ সরকারি তথ্য পাওয়া যায়নি।",
};

export default function ResearchIndexPage() {
  const groups = getResearchGroups();
  const totalChapters = groups.reduce((sum, g) => sum + g.files.length, 0);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar activePage="/research" />

      {/* ── Archival Knowledge Base Hero ── */}
      <section className="topo-pattern relative overflow-hidden border-b border-emerald-900 bg-emerald-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-amber-300">
            <span className="rounded-full border border-emerald-700 bg-emerald-900/70 px-3.5 py-1 font-semibold">
              গবেষণা জ্ঞানভাণ্ডার
            </span>
            <span className="font-mono-folio text-emerald-200">
              · {totalChapters}টি তথ্যভিত্তিক নথি · প্রমাণ-মান চিহ্নিত
            </span>
          </div>

          <h1 className="font-display mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.14]">
            পার্বত্য চট্টগ্রাম গবেষণা জ্ঞানভাণ্ডার
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
            রাঙামাটি, বান্দরবান ও খাগড়াছড়ি জেলার ইতিহাস, এগারোটি ক্ষুদ্র নৃগোষ্ঠী,
            ধর্ম, সংস্কৃতি, জুম কৃষি, পরিবেশ, রাজনীতি, পর্যটন এবং বিবিএস ২০২২
            জনশুমারি নিয়ে পূর্ণাঙ্গ রেফারেন্স আর্কাইভ। প্রতিটি তথ্য তার প্রমাণের
            শক্তি অনুযায়ী ট্যাগ করা হয়েছে।
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold">
            <Link
              href="/"
              className="rounded-xl bg-emerald-400 px-4 py-2 text-emerald-950 transition hover:bg-emerald-300"
            >
              ← মূল থিসিস ও চার্ট দেখুন
            </Link>
            <Link
              href="/rangamati"
              className="rounded-xl border border-emerald-700 bg-emerald-900/60 px-4 py-2 text-emerald-100 transition hover:bg-emerald-800 hover:text-white"
            >
              রাঙামাটি প্রোফাইল
            </Link>
            <Link
              href="/bandarban"
              className="rounded-xl border border-emerald-700 bg-emerald-900/60 px-4 py-2 text-emerald-100 transition hover:bg-emerald-800 hover:text-white"
            >
              বান্দরবান প্রোফাইল
            </Link>
            <Link
              href="/khagrachhari"
              className="rounded-xl border border-emerald-700 bg-emerald-900/60 px-4 py-2 text-emerald-100 transition hover:bg-emerald-800 hover:text-white"
            >
              খাগড়াছড়ি প্রোফাইল
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Search Observatory */}
        <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6 lg:p-8">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                পূর্ণাঙ্গ আর্কাইভ অনুসন্ধান
              </p>
              <h2 className="font-display mt-0.5 text-2xl font-semibold text-stone-900">
                সকল অধ্যায় ও অনুচ্ছেদ জুড়ে খুঁজুন
              </h2>
            </div>
            <span className="font-mono-folio text-xs text-stone-600">
              তাৎক্ষণিক অনুচ্ছেদ-ভিত্তিক সার্চ
            </span>
          </div>
          <ResearchSearch />
        </section>

        {/* Thematic Chapter Directory */}
        <section>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              অধ্যায় সূচিপত্র
            </h2>
            <span className="font-mono-folio text-xs text-stone-600">
              {groups.length}টি বিষয়ভিত্তিক খণ্ড · মোট {totalChapters}টি নথি
            </span>
          </div>

          {groups.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-stone-600">
              এখনও কোনো অধ্যায় যুক্ত করা হয়নি।
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {groups.map((group, gIdx) => (
                <div
                  key={group.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-3.5">
                      <div>
                        <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                          {group.en}
                        </p>
                        <h3 className="font-display mt-0.5 text-2xl font-semibold text-stone-900">
                          {group.bn}
                        </h3>
                      </div>
                      <span className="font-mono-folio rounded-md bg-stone-100 px-2.5 py-1 text-[11px] font-semibold text-stone-700">
                        খণ্ড ০{gIdx + 1}
                      </span>
                    </div>

                    <ul className="mt-4 divide-y divide-stone-100">
                      {group.files.map((f) => {
                        const numMatch = f.slug.match(/^(\d{2})-/);
                        const folio = numMatch ? numMatch[1] : "নথি";
                        return (
                          <li key={f.slug}>
                            <Link
                              href={`/research/${f.slug}`}
                              className="group flex items-center justify-between gap-3 py-3 text-sm text-stone-800 transition hover:text-emerald-900"
                            >
                              <span className="flex items-baseline gap-3">
                                <span className="font-mono-folio w-8 shrink-0 text-xs font-semibold text-stone-500 group-hover:text-emerald-800">
                                  {folio}
                                </span>
                                <span className="font-medium leading-snug group-hover:underline decoration-emerald-400 underline-offset-3">
                                  {f.titleBn}
                                </span>
                              </span>
                              <span
                                aria-hidden="true"
                                className="font-mono-folio text-xs text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-800"
                              >
                                →
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Evidence Tag Key */}
        <section className="rounded-2xl border border-stone-200 bg-stone-100/80 p-6 sm:p-9">
          <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-stone-600">
            পদ্ধতিগত মানদণ্ড
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold text-stone-900">
            প্রমাণ-মান ট্যাগগুলো যেভাবে পড়বেন
          </h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(TAG_HELP_BN).map(([tag, help]) => (
              <div
                key={tag}
                className="rounded-xl border border-stone-200 bg-white p-4"
              >
                <dt className="flex items-center gap-2">
                  <span
                    className={`font-mono-folio inline-block whitespace-nowrap rounded-full border px-2.5 text-xs font-semibold leading-6 ${TAG_STYLES[tag]}`}
                  >
                    {TAG_LABELS_BN[tag]}
                  </span>
                  <span className="font-mono-folio text-[11px] text-stone-500">
                    {tag.slice(1, -1)}
                  </span>
                </dt>
                <dd className="mt-2 text-xs leading-relaxed text-stone-700">
                  {help}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs leading-relaxed text-stone-600">
            মূল গবেষণা অধ্যায়গুলো রিপোজিটরির{" "}
            <code className="font-mono-folio rounded border border-stone-200 bg-white px-1.5 py-0.5 text-emerald-900">
              research/
            </code>{" "}
            ফোল্ডারে মার্কডাউন আকারে সংরক্ষিত আছে। আনুষ্ঠানিক থিসিস বা প্রকাশনায়
            ব্যবহারের পূর্বে প্রতিটি সংখ্যা মূল প্রাথমিক উৎস থেকে পুনঃযাচাই করে
            নিন।
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
