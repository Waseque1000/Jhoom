import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Markdown, { TAG_STYLES } from "../components/Markdown";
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
    title: doc ? `${doc.title} | CHT Research Knowledge Base` : "Not found",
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
            aria-label="Breadcrumb"
            className="font-mono-folio flex flex-wrap items-center gap-2 text-xs text-emerald-200"
          >
            <Link href="/" className="hover:text-white">
              Monograph
            </Link>
            <span>/</span>
            <Link href="/research" className="hover:text-white">
              Knowledge Base
            </Link>
            <span>/</span>
            <span className="text-amber-300">{doc.slug}</span>
          </nav>

          <h1 className="font-display mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {doc.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono-folio rounded-full border border-emerald-700 bg-emerald-900/70 px-3 py-1 text-emerald-100">
              ~{doc.words.toLocaleString("en-US")} words
            </span>
            {tagSummary.map(([tag, n]) => (
              <span
                key={tag}
                className={`font-mono-folio rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-5 ${TAG_STYLES[`[${tag}]`]}`}
              >
                {tag} × {n}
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
              <summary className="font-mono-folio cursor-pointer text-xs font-semibold uppercase tracking-widest text-emerald-900">
                Chapter Contents ({toc.length})
              </summary>
              <TocList toc={toc} />
            </details>

            {/* Desktop sticky TOC */}
            <nav
              aria-label="Contents"
              className="hidden rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs lg:block"
            >
              <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
                Chapter Contents
              </p>
              <TocList toc={toc} />
              <div className="mt-5 border-t border-stone-200 pt-3">
                <Link
                  href="/research"
                  className="font-mono-folio text-[11px] font-semibold text-emerald-800 hover:text-emerald-950 hover:underline"
                >
                  ← All 17 Chapters
                </Link>
              </div>
            </nav>
          </aside>
        )}

        <article className="min-w-0 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-10 lg:p-12">
          <Markdown>{doc.body}</Markdown>

          <nav
            className="mt-14 grid gap-4 border-t border-stone-200 pt-8 sm:grid-cols-2"
            aria-label="Chapter navigation"
          >
            {doc.prev ? (
              <Link
                href={`/research/${doc.prev.slug}`}
                className="group rounded-xl border border-stone-200 bg-stone-50 p-4 transition hover:border-emerald-600 hover:bg-white"
              >
                <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-500 group-hover:text-emerald-800">
                  ← Previous Chapter
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-stone-900">
                  {doc.prev.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
            {doc.next && (
              <Link
                href={`/research/${doc.next.slug}`}
                className="group rounded-xl border border-stone-200 bg-stone-50 p-4 text-right transition hover:border-emerald-600 hover:bg-white"
              >
                <p className="font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-500 group-hover:text-emerald-800">
                  Next Chapter →
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-stone-900">
                  {doc.next.title}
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
