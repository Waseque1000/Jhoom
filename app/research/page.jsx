import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ResearchSearch from "./components/ResearchSearch";
import { TAG_STYLES } from "./components/Markdown";
import { getResearchGroups } from "@/lib/research";

export const metadata = {
  title: "গবেষণা জ্ঞানভাণ্ডার | CHT Research Knowledge Base",
  description:
    "A sourced 17-chapter knowledge base on Rangamati, Bandarban and Khagrachhari: history, indigenous communities, religion, culture, jhum agriculture, environment, politics and statistics.",
};

const TAG_HELP = {
  "[Verified]":
    "Official statistics, primary legal or government texts, or two or more independent scholarly sources that agree.",
  "[Estimate]":
    "A modelled, projected, approximate or single-source figure. The basis is stated.",
  "[Disputed]":
    "Credible sources disagree. Each position is attributed.",
  "[Allegation]":
    "Reported by a party or rights group and not independently established.",
  "[Unverified]":
    "Widely repeated, but no primary source was found. Check it before citing.",
  "[Data gap]": "No reliable data was found.",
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
          <div className="flex flex-wrap items-center gap-2.5 font-mono-folio text-xs text-amber-300">
            <span className="rounded-full border border-emerald-700 bg-emerald-900/70 px-3.5 py-1">
              গবেষণা জ্ঞানভাণ্ডার
            </span>
            <span className="text-emerald-200">
              · {totalChapters} SOURCED DOCUMENTS · EVIDENCE-GRADED
            </span>
          </div>

          <h1 className="font-display mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
            Chittagong Hill Tracts Research Knowledge Base
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-emerald-50/90">
            Comprehensive reference chapters covering Rangamati, Bandarban, and
            Khagrachhari — history, indigenous communities, religion, culture,
            jhum agroecology, environment, politics, and BBS 2022 census tables.
            Every factual claim is tagged by strength of evidence.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Search Observatory */}
        <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
                FULL-TEXT ARCHIVE INDEX
              </p>
              <h2 className="font-display mt-0.5 text-2xl font-semibold text-stone-900">
                Search across every chapter &amp; section
              </h2>
            </div>
            <span className="font-mono-folio text-xs text-stone-600">
              Instant section-level lookup
            </span>
          </div>
          <ResearchSearch />
        </section>

        {/* Thematic Chapter Directory */}
        <section>
          <div className="mb-6 flex items-baseline justify-between border-b border-stone-200 pb-3">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              Archive Directory
            </h2>
            <span className="font-mono-folio text-xs text-stone-600">
              {groups.length} Thematic Volumes
            </span>
          </div>

          {groups.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-stone-600">
              No chapters have been added yet.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {groups.map((group, gIdx) => (
                <div
                  key={group.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-3.5">
                      <div>
                        <p className="text-xs font-semibold text-emerald-800">
                          {group.bn}
                        </p>
                        <h3 className="font-display mt-0.5 text-2xl font-semibold text-stone-900">
                          {group.en}
                        </h3>
                      </div>
                      <span className="font-mono-folio rounded-md bg-stone-100 px-2.5 py-1 text-[10px] font-semibold text-stone-700">
                        VOL 0{gIdx + 1}
                      </span>
                    </div>

                    <ul className="mt-4 divide-y divide-stone-100">
                      {group.files.map((f) => {
                        const numMatch = f.slug.match(/^(\d{2})-/);
                        const folio = numMatch ? numMatch[1] : "DOC";
                        return (
                          <li key={f.slug}>
                            <Link
                              href={`/research/${f.slug}`}
                              className="group flex items-center justify-between gap-3 py-3 text-sm text-stone-800 transition hover:text-emerald-900"
                            >
                              <span className="flex items-baseline gap-3">
                                <span className="font-mono-folio w-7 shrink-0 text-xs font-semibold text-stone-500 group-hover:text-emerald-800">
                                  {folio}
                                </span>
                                <span className="font-medium group-hover:underline decoration-emerald-400 underline-offset-3">
                                  {f.title}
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
          <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-600">
            METHODOLOGICAL STANDARD
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold text-stone-900">
            How to read the evidence tags
          </h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(TAG_HELP).map(([tag, help]) => (
              <div
                key={tag}
                className="rounded-xl border border-stone-200 bg-white p-4"
              >
                <dt>
                  <span
                    className={`font-mono-folio inline-block whitespace-nowrap rounded-full border px-2.5 text-xs font-semibold leading-6 ${TAG_STYLES[tag]}`}
                  >
                    {tag.slice(1, -1)}
                  </span>
                </dt>
                <dd className="mt-2 text-xs leading-relaxed text-stone-700">
                  {help}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-stone-600">
            Source chapters live as Markdown in the repository&apos;s{" "}
            <code className="font-mono-folio rounded border border-stone-200 bg-white px-1.5 py-0.5 text-emerald-900">
              research/
            </code>{" "}
            directory. Always verify primary figures before citing in formal
            publications.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
