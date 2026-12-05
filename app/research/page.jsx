import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ResearchSearch from "./components/ResearchSearch";
import { TAG_STYLES } from "./components/Markdown";
import { getResearchGroups } from "@/lib/research";

export const metadata = {
  title: "গবেষণা জ্ঞানভাণ্ডার | CHT Research Knowledge Base",
  description:
    "A sourced knowledge base on Rangamati, Bandarban and Khagrachhari: history, indigenous communities, religion, culture, jhum agriculture, environment, politics and statistics.",
};

const TAG_HELP = {
  "[Verified]": "Official statistics, primary legal or government texts, or two or more independent scholarly sources that agree.",
  "[Estimate]": "A modelled, projected, approximate or single-source figure. The basis is stated.",
  "[Disputed]": "Credible sources disagree. Each position is attributed.",
  "[Allegation]": "Reported by a party or rights group and not independently established.",
  "[Unverified]": "Widely repeated, but no primary source was found. Check it before citing.",
  "[Data gap]": "No reliable data was found.",
};

export default function ResearchIndexPage() {
  const groups = getResearchGroups();

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar activePage="/research" />

      <section className="relative overflow-hidden bg-[#021f15] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_40%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
            গবেষণা জ্ঞানভাণ্ডার
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Chittagong Hill Tracts Research Knowledge Base
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-emerald-50/70">
            Rangamati, Bandarban and Khagrachhari: history, indigenous communities, religion, culture, jhum
            agriculture, environment, politics and statistics. Every claim is sourced and tagged by strength
            of evidence, to support the thesis.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Search every chapter</h2>
          <ResearchSearch />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        {groups.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-slate-600 shadow-sm">
            No chapters have been added yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {groups.map((group) => (
              <div key={group.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold text-emerald-700">{group.bn}</p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">{group.en}</h2>
                <ul className="mt-4 space-y-1">
                  {group.files.map((f) => (
                    <li key={f.slug}>
                      <Link
                        href={`/research/${f.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                      >
                        <span>{f.title}</span>
                        <span aria-hidden="true" className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-emerald-600">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-xl font-bold text-slate-900">How to read the evidence tags</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {Object.entries(TAG_HELP).map(([tag, help]) => (
              <div key={tag} className="flex gap-3">
                <dt>
                  <span className={`inline-block whitespace-nowrap rounded-full border px-2.5 text-xs font-semibold leading-6 ${TAG_STYLES[tag]}`}>
                    {tag.slice(1, -1)}
                  </span>
                </dt>
                <dd className="text-sm leading-relaxed text-slate-600">{help}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-slate-500">
            The source files are Markdown in the repository&apos;s <code className="rounded bg-slate-100 px-1">research/</code> folder.
            Re-check every figure against the primary source before it goes into the final thesis.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
