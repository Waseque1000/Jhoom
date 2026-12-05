import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import DistrictCharts from "./DistrictCharts";
import Markdown, { TAG_STYLES } from "../research/components/Markdown";

const fmt = new Intl.NumberFormat("en-US");

const DISTRICT_TABS = [
  { slug: "rangamati", en: "Rangamati", bn: "রাঙ্গামাটি", circle: "Chakma Circle" },
  { slug: "khagrachhari", en: "Khagrachhari", bn: "খাগড়াছড়ি", circle: "Mong Circle" },
  { slug: "bandarban", en: "Bandarban", bn: "বান্দরবান", circle: "Bohmong Circle" },
];

function Tag({ tag }) {
  if (!tag) return null;
  const key = `[${tag}]`;
  return (
    <span
      className={`font-mono-folio inline-block whitespace-nowrap rounded-full border px-2 text-[10px] font-semibold normal-case tracking-normal leading-5 ${TAG_STYLES[key]}`}
    >
      {tag}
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
        <Markdown className="kb-prose-sm">{data.source}</Markdown>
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
              Union-level counts carried over from the earlier version of this
              site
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
          The original source of these union tables is not documented, and they
          do not reconcile with the official district total. Rows sum to{" "}
          <strong>{fmt.format(grand)}</strong>, against the BBS 2022 enumerated
          total of <strong>{fmt.format(officialTotal)}</strong> (
          {diff >= 0 ? "+" : ""}
          {fmt.format(diff)}, {diff >= 0 ? "+" : ""}
          {pct}%). Check them against the BBS 2022 <em>District Report</em>{" "}
          before citing. The highlighted cell is the largest group in each
          union. “—” means the value was unreadable in the source.
        </p>
        <div className="kb-prose kb-union-table">
          <div className="kb-table-wrap">
            <table className="w-full whitespace-nowrap">
              <thead>
                <tr>
                  <th className="text-left">Upazila</th>
                  <th className="text-left">Union / municipality</th>
                  {columns.map((c) => (
                    <th key={c.key} className="text-right">
                      {c.label}
                    </th>
                  ))}
                  <th className="text-right">Total</th>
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
                    Sum of rows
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
                Monograph
              </Link>
              <span>/</span>
              <span className="text-amber-300">District Gazetteer</span>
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
                    {tab.en}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700 bg-emerald-900/70 px-3.5 py-1 text-xs font-semibold text-amber-300">
              {d.bn}
            </span>
            <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {d.en}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-emerald-50/90">
              {d.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <Link
                href={`/research/${d.researchSlug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 font-semibold text-emerald-950 transition hover:bg-emerald-300"
              >
                <span>Full research chapter</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#sources"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-emerald-900/70 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-800"
              >
                Sources &amp; Citations
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Evidence Key Strip */}
        <div className="rounded-2xl border border-stone-200 bg-white p-4 text-sm leading-relaxed text-stone-700 shadow-2xs sm:px-6">
          <span className="font-mono-folio mr-2 text-xs font-semibold uppercase tracking-wider text-emerald-900">
            Evidence Key:
          </span>
          A sourced summary from the CHT knowledge base. Tags denote strength of
          documentation: <Tag tag="Verified" /> <Tag tag="Estimate" />{" "}
          <Tag tag="Disputed" /> <Tag tag="Allegation" />{" "}
          <Tag tag="Unverified" /> <Tag tag="Data gap" />. Population figures
          are BBS 2022 enumerated counts unless noted.
        </div>

        {/* Key Facts Ledger */}
        <section>
          <div className="mb-5 flex items-baseline justify-between border-b border-stone-200 pb-3">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              Key Gazetteer Facts
            </h2>
            <span className="font-mono-folio text-xs text-stone-600">
              BBS 2022 &amp; Statutory Records
            </span>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.facts.map((f) => (
              <div
                key={f.label}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
              >
                <dt className="flex items-center justify-between gap-2 font-mono-folio text-[11px] font-semibold uppercase tracking-wider text-stone-600">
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
                On This Page
              </p>
              <nav className="mt-3 space-y-1 border-l border-stone-200">
                {d.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-3.5 text-xs font-medium text-stone-600 transition hover:border-emerald-700 hover:text-stone-900"
                  >
                    {s.en}
                  </a>
                ))}
                {d.unions && (
                  <a
                    href="#unions"
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-3.5 text-xs font-medium text-stone-600 transition hover:border-emerald-700 hover:text-stone-900"
                  >
                    Union-level tables
                  </a>
                )}
                <a
                  href="#sources"
                  className="-ml-px block border-l-2 border-transparent py-1.5 pl-3.5 text-xs font-medium text-stone-600 transition hover:border-emerald-700 hover:text-stone-900"
                >
                  Sources
                </a>
              </nav>
            </div>
          </aside>

          <div className="min-w-0 space-y-8">
            {d.sections.map((s, idx) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-9"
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
                    SEC {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-5">
                  <Markdown>{s.md}</Markdown>
                </div>
              </article>
            ))}

            {d.unions && (
              <section id="unions" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-stone-900">
                  Union-Level Reference Tables
                </h2>
                <UnionTable
                  title="Population by community, by union"
                  groups={d.unions.ethnicity}
                  columns={d.unionColumns.ethnicity}
                  officialTotal={d.officialTotal}
                />
                <UnionTable
                  title="Population by religion, by union"
                  groups={d.unions.religion}
                  columns={d.unionColumns.religion}
                  officialTotal={d.officialTotal}
                />
              </section>
            )}

            <section id="sources" className="scroll-mt-24">
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-9">
                <h2 className="font-display text-2xl font-semibold text-stone-900">
                  Sources &amp; Documentation
                </h2>
                <div className="mt-4">
                  <Markdown>{d.sources}</Markdown>
                </div>
                <p className="mt-6 border-t border-stone-200 pt-4 text-sm text-stone-600">
                  Full references, page-level detail and limitations are in the{" "}
                  <Link
                    href={`/research/${d.researchSlug}`}
                    className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-3 hover:text-emerald-950"
                  >
                    district research chapter
                  </Link>{" "}
                  and the{" "}
                  <Link
                    href="/research/14-statistics"
                    className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-3 hover:text-emerald-950"
                  >
                    census statistics chapter
                  </Link>
                  .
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
