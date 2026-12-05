import Link from "next/link";
import Image from "next/image";
import Navbar from "./Navbar";
import Footer from "./Footer";
import DistrictCharts from "./DistrictCharts";
import Reveal from "./Reveal";
import Markdown, { TAG_STYLES, TAG_LABELS_BN } from "../research/components/Markdown";

const fmt = new Intl.NumberFormat("en-US");

const DISTRICT_TABS = [
  { slug: "rangamati", en: "Rangamati", bn: "রাঙামাটি", circle: "চাকমা সার্কেল" },
  { slug: "khagrachhari", en: "Khagrachhari", bn: "খাগড়াছড়ি", circle: "মং সার্কেল" },
  { slug: "bandarban", en: "Bandarban", bn: "বান্দরবান", circle: "বোমাং সার্কেল" },
];

function Tag({ tag }) {
  if (!tag) return null;
  const key = `[${tag}]`;
  return (
    <span
      className={`font-mono-folio inline-block whitespace-nowrap rounded-full border px-2 text-[10px] font-semibold normal-case tracking-normal leading-5 ${TAG_STYLES[key]}`}
    >
      {TAG_LABELS_BN[key] || tag}
    </span>
  );
}

function ShareBars({ data, accent = "#065f46" }) {
  const max = Math.max(...data.rows.map((r) => r.value));
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-7">
      <h3 className="font-display text-xl font-semibold text-stone-900">
        {data.title}
      </h3>
      <ul className="mt-5 space-y-3">
        {data.rows.map((r, idx) => (
          <li key={r.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-stone-800">{r.label}</span>
              <span className="font-mono-folio text-xs font-semibold tabular-nums text-stone-900">
                {r.value.toFixed(2)}%
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max((r.value / max) * 100, 1)}%`,
                  backgroundColor:
                    idx === 0 ? accent : idx === 1 ? "#0d9488" : "#64748b",
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-5 border-t border-stone-200 pt-3.5">
        <Markdown lang="bn" className="kb-prose-sm">{data.source}</Markdown>
      </div>
    </div>
  );
}

function UnionTable({ title, groups, columns, officialTotal }) {
  let grand = 0;
  const colTotals = Object.fromEntries(columns.map((c) => [c.key, 0]));

  const rows = groups.flatMap((g) =>
    g.unions.map((u, i) => {
      const vals = columns.map((c) => u.values[c.key]);
      const known = vals.filter((v) => typeof v === "number");
      const total = known.reduce((a, b) => a + b, 0);
      const maxVal = Math.max(...known);
      columns.forEach((c) => {
        if (typeof u.values[c.key] === "number")
          colTotals[c.key] += u.values[c.key];
      });
      grand += total;
      return {
        upazila: i === 0 ? g.upazila : null,
        span: g.unions.length,
        name: u.name,
        vals,
        total,
        maxVal,
      };
    })
  );

  const diff = grand - officialTotal;
  const pct = ((diff / officialTotal) * 100).toFixed(2);

  return (
    <details className="group rounded-2xl border border-stone-200 bg-white shadow-2xs">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 sm:px-7">
        <span>
          <span className="font-display block text-xl font-semibold text-stone-900">
            {title}
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-600">
            <span>
              ওয়েবসাইটের পূর্ববর্তী সংস্করণ থেকে সংগৃহীত ইউনিয়নভিত্তিক গণনা
            </span>
            <Tag tag="Unverified" />
          </span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-sm text-stone-700 transition group-open:rotate-180"
        >
          ▾
        </span>
      </summary>
      <div className="border-t border-stone-200 px-4 pb-6 pt-5 sm:px-7">
        <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          এই ইউনিয়ন সারণিগুলোর মূল উৎস নথিভুক্ত নেই এবং এগুলো সরকারি জেলা
          মোটের সঙ্গে সম্পূর্ণ মেলে না। সারির যোগফল{" "}
          <strong>{fmt.format(grand)}</strong>, যেখানে বিবিএস ২০২২-এর সরকারি
          গণনাকৃত মোট <strong>{fmt.format(officialTotal)}</strong> (
          {diff >= 0 ? "+" : ""}
          {fmt.format(diff)}, {diff >= 0 ? "+" : ""}
          {pct}%)। উদ্ধৃত করার আগে বিবিএস ২০২২ <em>জেলা প্রতিবেদন</em> থেকে
          যাচাই করুন। হাইলাইট করা ঘরটি সংশ্লিষ্ট ইউনিয়নের বৃহত্তম গোষ্ঠী নির্দেশ
          করে; “—” অর্থ উৎসে মানটি অস্পষ্ট ছিল।
        </p>
        <div className="kb-prose kb-union-table">
          <div className="kb-table-wrap">
            <table className="w-full whitespace-nowrap">
              <thead>
                <tr>
                  <th className="text-left">উপজেলা</th>
                  <th className="text-left">ইউনিয়ন / পৌরসভা</th>
                  {columns.map((c) => (
                    <th key={c.key} className="text-right">
                      {c.label}
                    </th>
                  ))}
                  <th className="text-right">মোট</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={`${r.upazila ?? ""}-${r.name}`}>
                    {r.upazila && (
                      <td
                        rowSpan={r.span}
                        className="align-top font-semibold text-stone-900"
                      >
                        {r.upazila}
                      </td>
                    )}
                    <td>{r.name}</td>
                    {r.vals.map((v, i) => (
                      <td
                        key={columns[i].key}
                        className={`text-right tabular-nums ${
                          v === r.maxVal && v > 0 ? "is-max" : ""
                        }`}
                      >
                        {typeof v === "number" ? fmt.format(v) : "—"}
                      </td>
                    ))}
                    <td className="text-right font-semibold tabular-nums">
                      {fmt.format(r.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={2} className="text-left">
                    সকল সারির যোগফল
                  </th>
                  {columns.map((c) => (
                    <th key={c.key} className="text-right tabular-nums">
                      {fmt.format(colTotals[c.key])}
                    </th>
                  ))}
                  <th className="text-right tabular-nums">
                    {fmt.format(grand)}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </details>
  );
}

export default function DistrictProfile({ district: d }) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar activePage={`/${d.slug}`} />

      {/* ── Topographic District Gazetteer Hero ── */}
      <section className="topo-pattern relative overflow-hidden border-b border-emerald-900 bg-emerald-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Quick District Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-800/80 pb-6">
            <div className="flex items-center gap-2 font-mono-folio text-xs text-emerald-200">
              <Link href="/" className="hover:text-white">
                মূল পাতা
              </Link>
              <span>/</span>
              <span className="text-amber-300">জেলা প্রোফাইল</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DISTRICT_TABS.map((tab) => {
                const active = tab.slug === d.slug;
                return (
                  <Link
                    key={tab.slug}
                    href={`/${tab.slug}`}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-emerald-400 text-emerald-950"
                        : "border border-emerald-800 bg-emerald-900/60 text-emerald-100 hover:bg-emerald-800 hover:text-white"
                    }`}
                  >
                    {tab.bn}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700 bg-emerald-900/70 px-3.5 py-1 font-mono-folio text-xs font-semibold text-amber-300">
                  {d.en}
                </span>
                {d.coords && (
                  <span className="font-mono-folio text-xs text-emerald-200/80">
                    {d.coords}
                  </span>
                )}
              </div>
              <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {d.bn}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-emerald-50/90 sm:mt-4 sm:text-lg">
                {d.tagline}
              </p>
              <div className="mt-6 flex flex-col gap-2.5 text-sm sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
                <Link
                  href={`/research/${d.researchSlug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 font-semibold text-emerald-950 transition hover:bg-emerald-300 sm:w-auto"
                >
                  <span>সম্পূর্ণ গবেষণা অধ্যায় পড়ুন</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                  <a
                    href="#gallery"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-emerald-900/70 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-800 sm:px-5"
                  >
                    আলোকচিত্র গ্যালারি
                  </a>
                  <a
                    href="#sources"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-700/80 bg-transparent px-4 py-2.5 font-semibold text-emerald-100 transition hover:bg-emerald-900/60 sm:px-5"
                  >
                    তথ্যসূত্র
                  </a>
                </div>
              </div>
            </div>

            {d.heroImage && (
              <figure className="overflow-hidden rounded-2xl border border-emerald-800 bg-emerald-900/70 shadow-2xl lg:col-span-5">
                <div className="relative h-60 w-full sm:h-72">
                  <Image
                    src={d.heroImage.src}
                    alt={d.heroImage.alt}
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-md bg-emerald-950/85 px-2.5 py-1 font-mono-folio text-[10px] font-semibold text-amber-300 backdrop-blur-xs">
                    {d.heroImage.label}
                  </span>
                  <figcaption className="absolute bottom-3 left-4 right-4 text-xs leading-relaxed text-emerald-50">
                    {d.heroImage.caption}
                  </figcaption>
                </div>
              </figure>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Evidence Key Strip */}
        <div className="rounded-2xl border border-stone-200 bg-white p-4 text-sm leading-relaxed text-stone-700 shadow-2xs sm:px-6">
          <span className="font-mono-folio mr-2 text-xs font-semibold uppercase tracking-wider text-emerald-900">
            প্রমাণ-মান নির্দেশিকা:
          </span>
          গবেষণা জ্ঞানভাণ্ডারের জেলা অধ্যায়ের সারসংক্ষেপ। প্রতিটি তথ্যের প্রমাণের
          শক্তি ট্যাগ দিয়ে দেখানো হয়েছে: <Tag tag="Verified" />{" "}
          <Tag tag="Estimate" /> <Tag tag="Disputed" /> <Tag tag="Allegation" />{" "}
          <Tag tag="Unverified" /> <Tag tag="Data gap" />। আলাদাভাবে উল্লেখ না
          থাকলে জনসংখ্যার সকল সংখ্যা বিবিএস ২০২২-এর গণনাকৃত হিসাব।
        </div>

        {/* Key Facts Ledger */}
        <section>
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              একনজরে জেলা তথ্য
            </h2>
            <span className="font-mono-folio text-xs text-stone-600">
              বিবিএস ২০২২ ও সরকারি নথি
            </span>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.facts.map((f) => (
              <div
                key={f.label}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
              >
                <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-600">
                  <span>{f.label}</span>
                  <Tag tag={f.tag} />
                </dt>
                <dd className="font-display mt-2.5 text-2xl font-semibold text-stone-900 sm:text-[1.65rem]">
                  {f.value}
                </dd>
                {f.note && (
                  <dd className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    {f.note}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </section>

        {/* District Photo Gallery */}
        {d.gallery && d.gallery.length > 0 && (
          <section id="gallery" className="scroll-mt-24">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
              <div>
                <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                  ভিজ্যুয়াল আর্কাইভ · {d.bn}
                </p>
                <h2 className="font-display mt-0.5 text-2xl font-semibold text-stone-900 sm:text-3xl">
                  প্রকৃতি, ঐতিহ্য ও জনজীবনের আলোকচিত্র
                </h2>
              </div>
              <span className="font-mono-folio text-xs text-stone-600">
                {d.gallery.length}টি নির্বাচিত দৃশ্যপট
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {d.gallery.map((img, idx) => (
                <Reveal key={img.title} delay={idx * 70}>
                  <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs transition hover:border-emerald-600 hover:shadow-md">
                    <div className="relative h-56 w-full overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-md bg-emerald-950/85 px-2.5 py-0.5 font-mono-folio text-[10px] font-semibold text-amber-300 backdrop-blur-xs">
                        {img.tag}
                      </span>
                    </div>
                    <figcaption className="flex-1 p-4">
                      <h3 className="font-display text-lg font-semibold text-stone-900">
                        {img.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600">
                        {img.caption}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Pie & Bar Charts */}
        <section>
          <DistrictCharts ethnicity={d.ethnicity} religion={d.religion} />
        </section>

        {/* Demographic Share Bars */}
        <section className="grid gap-6 lg:grid-cols-2">
          <ShareBars data={d.ethnicity} accent="#065f46" />
          <ShareBars data={d.religion} accent="#0d9488" />
        </section>

        {/* Two-Column Gazetteer Sections with Sticky Index */}
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                এই পাতায় যা আছে
              </p>
              <nav className="mt-3 space-y-1 border-l border-stone-200">
                {d.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-3.5 text-xs font-medium text-stone-600 transition hover:border-emerald-700 hover:text-stone-900"
                  >
                    {s.bn}
                  </a>
                ))}
                {d.unions && (
                  <a
                    href="#unions"
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-3.5 text-xs font-medium text-stone-600 transition hover:border-emerald-700 hover:text-stone-900"
                  >
                    ইউনিয়নভিত্তিক সারণি
                  </a>
                )}
                <a
                  href="#sources"
                  className="-ml-px block border-l-2 border-transparent py-1.5 pl-3.5 text-xs font-medium text-stone-600 transition hover:border-emerald-700 hover:text-stone-900"
                >
                  তথ্যসূত্র
                </a>
              </nav>
            </div>
          </aside>

          <div className="min-w-0 space-y-8">
            {/* Mobile & Tablet Horizontal Quick-Jump Bar */}
            <div className="-mx-4 border-y border-stone-200 bg-white/95 px-4 py-2.5 sm:-mx-6 sm:px-6 lg:hidden">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
                {d.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="shrink-0 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-emerald-600 hover:text-emerald-950"
                  >
                    {s.bn}
                  </a>
                ))}
                {d.unions && (
                  <a
                    href="#unions"
                    className="shrink-0 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-emerald-600 hover:text-emerald-950"
                  >
                    ইউনিয়ন সারণি
                  </a>
                )}
                <a
                  href="#sources"
                  className="shrink-0 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-emerald-600 hover:text-emerald-950"
                >
                  তথ্যসূত্র
                </a>
              </div>
            </div>

            {d.sections.map((s, idx) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-8 lg:p-9"
              >
                <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">
                      {s.bn}
                    </p>
                    <h2 className="font-display mt-0.5 text-2xl font-semibold text-stone-900 sm:text-3xl">
                      {s.en}
                    </h2>
                  </div>
                  <span className="font-mono-folio text-xs text-stone-500">
                    অংশ {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-5">
                  <Markdown lang="bn">{s.md}</Markdown>
                </div>
              </article>
            ))}

            {d.unions && (
              <section id="unions" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-stone-900">
                  ইউনিয়নভিত্তিক পরিসংখ্যান সারণি
                </h2>
                <UnionTable
                  title="সম্প্রদায় অনুযায়ী ইউনিয়নভিত্তিক জনসংখ্যা"
                  groups={d.unions.ethnicity}
                  columns={d.unionColumns.ethnicity}
                  officialTotal={d.officialTotal}
                />
                <UnionTable
                  title="ধর্ম অনুযায়ী ইউনিয়নভিত্তিক জনসংখ্যা"
                  groups={d.unions.religion}
                  columns={d.unionColumns.religion}
                  officialTotal={d.officialTotal}
                />
              </section>
            )}

            <section id="sources" className="scroll-mt-24">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs sm:p-8 lg:p-9">
                <h2 className="font-display text-2xl font-semibold text-stone-900">
                  তথ্যসূত্র ও দলিলপত্র
                </h2>
                <div className="mt-4">
                  <Markdown lang="bn">{d.sources}</Markdown>
                </div>
                <p className="mt-6 border-t border-stone-200 pt-4 text-sm text-stone-600">
                  বিস্তারিত তথ্যসূত্র, পৃষ্ঠা নম্বর ও সীমাবদ্ধতা জানতে দেখুন{" "}
                  <Link
                    href={`/research/${d.researchSlug}`}
                    className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-3 hover:text-emerald-950"
                  >
                    জেলা গবেষণা অধ্যায়
                  </Link>{" "}
                  এবং{" "}
                  <Link
                    href="/research/14-statistics"
                    className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-3 hover:text-emerald-950"
                  >
                    পরিসংখ্যান অধ্যায়
                  </Link>
                  ।
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
