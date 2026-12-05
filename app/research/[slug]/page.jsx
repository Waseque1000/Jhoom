import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Markdown, { TAG_STYLES } from "../components/Markdown";
import { getResearchDoc, getResearchFiles } from "@/lib/research";

export const dynamicParams = false;

function TocList({ toc }) {
  return (
    <ol className="mt-3 space-y-1 text-sm">
      {toc.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} className="block rounded-lg px-2 py-1 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800">
            {h.text}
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
  return { title: doc ? `${doc.title} | CHT Research Knowledge Base` : "Not found" };
}

export default async function ResearchDocPage({ params }) {
  const { slug } = await params;
  const doc = getResearchDoc(slug);
  if (!doc) notFound();

  const tagSummary = Object.entries(doc.counts).filter(([, n]) => n > 0);
  const toc = doc.headings.filter((h) => h.depth === 2);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar activePage="/research" />

      <section className="relative overflow-hidden bg-[#021f15] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-emerald-200/70">
            <Link href="/research" className="hover:text-white">
              Research knowledge base
            </Link>
            <span className="mx-2">/</span>
            <span className="text-emerald-100">{doc.slug}</span>
          </nav>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl">{doc.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-emerald-100/70">
            <span>~{doc.words.toLocaleString("en-US")} words</span>
            {tagSummary.map(([tag, n]) => (
              <span key={tag} className={`rounded-full border px-2.5 text-xs font-semibold leading-6 ${TAG_STYLES[`[${tag}]`]}`}>
                {tag} × {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        {toc.length > 0 && (
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            {/* Phones: collapsed; desktop: always-open sidebar */}
            <details className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
              <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Contents ({toc.length})
              </summary>
              <TocList toc={toc} />
            </details>
            <nav aria-label="Contents" className="hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Contents</p>
              <TocList toc={toc} />
            </nav>
          </aside>
        )}

        <article className="min-w-0 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <Markdown>{doc.body}</Markdown>

          <nav className="mt-12 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2" aria-label="Chapter navigation">
            {doc.prev ? (
              <Link href={`/research/${doc.prev.slug}`} className="rounded-2xl border border-slate-200 p-4 transition hover:border-emerald-300 hover:bg-emerald-50/50">
                <p className="text-xs uppercase tracking-wider text-slate-400">← Previous</p>
                <p className="mt-1 font-semibold text-slate-800">{doc.prev.title}</p>
              </Link>
            ) : (
              <span />
            )}
            {doc.next && (
              <Link href={`/research/${doc.next.slug}`} className="rounded-2xl border border-slate-200 p-4 text-right transition hover:border-emerald-300 hover:bg-emerald-50/50">
                <p className="text-xs uppercase tracking-wider text-slate-400">Next →</p>
                <p className="mt-1 font-semibold text-slate-800">{doc.next.title}</p>
              </Link>
            )}
          </nav>
        </article>
      </div>

      <Footer />
    </main>
  );
}
