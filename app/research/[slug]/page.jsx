import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Markdown, { TAG_STYLES, TAG_LABELS_BN } from "../components/Markdown";
import { getResearchDoc, getResearchFiles } from "@/lib/research";

export const dynamicParams = false;

function TocList({ toc }) {
  return (
    <ol className="mt-3 space-y-1 border-l border-stone-200 text-xs">
      {toc.map((h, i) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className="-ml-px flex items-baseline gap-2 border-l-2 border-transparent py-1.5 pl-3 pr-2 text-stone-600 transition hover:border-emerald-700 hover:text-stone-900"
          >
            <span className="font-mono-folio text-[10px] text-stone-500">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="leading-snug">{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function generateStaticParams() {
  return getResearchFiles().map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = getResearchDoc(slug);
  return {
    title: doc ? `${doc.titleBn} | গবেষণা জ্ঞানভাণ্ডার` : "পাওয়া যায়নি",
  };
}

export default async function ResearchDocPage({ params }) {
  const { slug } = await params;
  const doc = getResearchDoc(slug);
  if (!doc) notFound();

  const tagSummary = Object.entries(doc.counts).filter(([, n]) => n > 0);
  const toc = doc.headings.filter((h) => h.depth === 2);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar activePage="/research" />

      {/* ── Chapter Masthead ── */}
      <section className="topo-pattern relative overflow-hidden border-b border-emerald-900 bg-emerald-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav
            aria-label="ব্রেডক্রাম্ব"
            className="flex flex-wrap items-center gap-2 text-xs text-emerald-200"
          >
            <Link href="/" className="hover:text-white">
              মূল পাতা
            </Link>
            <span>/</span>
            <Link href="/research" className="hover:text-white">
              গবেষণা জ্ঞানভাণ্ডার
            </Link>
            <span>/</span>
            <span className="font-mono-folio text-amber-300">{doc.slug}</span>
          </nav>

          <h1 className="font-display mt-4 max-w-4xl text-2xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.18]">
            {doc.titleBn}
          </h1>
          {doc.title !== doc.titleBn && (
            <p className="mt-2 font-mono-folio text-xs text-emerald-200/85">
              {doc.title}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono-folio rounded-full border border-emerald-700 bg-emerald-900/70 px-3 py-1 text-emerald-100">
              ≈{doc.words.toLocaleString("en-US")} শব্দ
            </span>
            {tagSummary.map(([tag, n]) => (
              <span
                key={tag}
                className={`font-mono-folio rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-5 ${TAG_STYLES[`[${tag}]`]}`}
              >
                {TAG_LABELS_BN[`[${tag}]`] || tag} × {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Two-Column Chapter Reader ── */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8 lg:py-14">
        {toc.length > 0 && (
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            {/* Mobile collapsible TOC */}
            <details className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs lg:hidden">
              <summary className="cursor-pointer text-xs font-semibold text-emerald-900">
                অধ্যায়ের সূচিপত্র ({toc.length})
              </summary>
              <TocList toc={toc} />
            </details>

            {/* Desktop sticky TOC */}
            <nav
              aria-label="অধ্যায়ের সূচিপত্র"
              className="hidden rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs lg:block"
            >
              <p className="text-xs font-semibold text-emerald-800">
                অধ্যায়ের সূচিপত্র
              </p>
              <TocList toc={toc} />
              <div className="mt-5 border-t border-stone-200 pt-3">
                <Link
                  href="/research"
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:underline"
                >
                  ← সকল অধ্যায় দেখুন
                </Link>
              </div>
            </nav>
          </aside>
        )}

        <article className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-8 lg:p-12">
          <Markdown lang="bn">{doc.body}</Markdown>

          <nav
            className="mt-14 grid gap-4 border-t border-stone-200 pt-8 sm:grid-cols-2"
            aria-label="অধ্যায় পরিবর্তন"
          >
            {doc.prev ? (
              <Link
                href={`/research/${doc.prev.slug}`}
                className="group rounded-xl border border-stone-200 bg-stone-50 p-4 transition hover:border-emerald-600 hover:bg-white"
              >
                <p className="text-xs font-semibold text-stone-500 group-hover:text-emerald-800">
                  ← পূর্ববর্তী অধ্যায়
                </p>
                <p className="font-display mt-1 text-base font-semibold text-stone-900">
                  {doc.prev.titleBn}
                </p>
              </Link>
            ) : (
              <span />
            )}
            {doc.next && (
              <Link
                href={`/research/${doc.next.slug}`}
                className="group rounded-xl border border-stone-200 bg-stone-50 p-4 text-left transition hover:border-emerald-600 hover:bg-white sm:text-right"
              >
                <p className="text-xs font-semibold text-stone-500 group-hover:text-emerald-800">
                  পরবর্তী অধ্যায় →
                </p>
                <p className="font-display mt-1 text-base font-semibold text-stone-900">
                  {doc.next.titleBn}
                </p>
              </Link>
            )}
          </nav>
        </article>
      </div>

      <Footer />
    </div>
  );
}
