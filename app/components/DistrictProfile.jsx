import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Markdown, { TAG_STYLES } from "../research/components/Markdown";

const fmt = new Intl.NumberFormat("en-US");

function Tag({ tag }) {
  if (!tag) return null;
  const key = `[${tag}]`;
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border px-2 text-[11px] font-semibold normal-case tracking-normal leading-5 ${TAG_STYLES[key]}`}>
      {tag}
    </span>
  );
}

function ShareBars({ data }) {
  const max = Math.max(...data.rows.map((r) => r.value));
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-lg font-bold text-slate-900">{data.title}</h3>
      <ul className="mt-5 space-y-3">
        {data.rows.map((r) => (
          <li key={r.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-slate-700">{r.label}</span>
              <span className="font-semibold tabular-nums text-slate-900">{r.value.toFixed(2)}%</span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-emerald-600" style={{ width: `${Math.max((r.value / max) * 100, 0.8)}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-5">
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
        if (typeof u.values[c.key] === "number") colTotals[c.key] += u.values[c.key];
      });
      grand += total;
      return { upazila: i === 0 ? g.upazila : null, span: g.unions.length, name: u.name, vals, total, maxVal };
    })
  );

  const diff = grand - officialTotal;
  const pct = ((diff / officialTotal) * 100).toFixed(2);

  return (
    <details className="group rounded-[2rem] border border-slate-200 bg-white shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 sm:px-8">
        <span>
          <span className="block text-lg font-bold text-slate-900">{title}</span>
          <span className="mt-1 block text-sm text-slate-500">
            Union-level counts carried over from the earlier version of this site <Tag tag="Unverified" />
          </span>
        </span>
        <span aria-hidden="true" className="text-slate-400 transition group-open:rotate-180">▾</span>
      </summary>
      <div className="border-t border-slate-200 px-4 pb-6 pt-4 sm:px-8">
        <p className="mb-4 rounded-xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          The original source of these union tables is not documented, and they do not reconcile with the official
          district total. Rows sum to <strong>{fmt.format(grand)}</strong>, against the BBS 2022 enumerated total of{" "}
          <strong>{fmt.format(officialTotal)}</strong> ({diff >= 0 ? "+" : ""}
          {fmt.format(diff)}, {diff >= 0 ? "+" : ""}
          {pct}%). Check them against the BBS 2022 <em>District Report</em> before citing. The highlighted cell is the
          largest group in each union. “—” means the value was unreadable in the source.
        </p>
        <div className="kb-prose kb-union-table">
          <div className="kb-table-wrap">
          <table className="w-full whitespace-nowrap">
            <thead>
              <tr>
                <th className="text-left">Upazila</th>
                <th className="text-left">Union / municipality</th>
                {columns.map((c) => (
                  <th key={c.key} className="text-right">{c.label}</th>
                ))}
                <th className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={`${r.upazila ?? ""}-${r.name}`}>
                  {r.upazila && (
                    <td rowSpan={r.span} className="align-top font-semibold text-slate-800">
                      {r.upazila}
                    </td>
                  )}
                  <td>{r.name}</td>
                  {r.vals.map((v, i) => (
                    <td
                      key={columns[i].key}
                      className={`text-right tabular-nums ${v === r.maxVal && v > 0 ? "is-max" : ""}`}
                    >
                      {typeof v === "number" ? fmt.format(v) : "—"}
                    </td>
                  ))}
                  <td className="text-right font-semibold tabular-nums">{fmt.format(r.total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan={2} className="text-left">Sum of rows</th>
                {columns.map((c) => (
                  <th key={c.key} className="text-right tabular-nums">{fmt.format(colTotals[c.key])}</th>
                ))}
                <th className="text-right tabular-nums">{fmt.format(grand)}</th>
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
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar activePage={`/${d.slug}`} />

      <section className="relative overflow-hidden bg-[#021f15] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_40%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[13px] font-semibold text-emerald-300">
            {d.bn}
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{d.en}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-emerald-50/70">{d.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link
              href={`/research/${d.researchSlug}`}
              className="rounded-full bg-emerald-500 px-5 py-2.5 font-semibold text-[#021f15] transition hover:bg-emerald-400"
            >
              Full research chapter →
            </Link>
            <a href="#sources" className="rounded-full border border-white/20 px-5 py-2.5 font-semibold text-white/90 transition hover:bg-white/10">
              Sources
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10">
        <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-600 shadow-sm">
          A summary of the sourced district chapter in the research knowledge base. Labels show the strength of the
          evidence: <Tag tag="Verified" /> <Tag tag="Estimate" /> <Tag tag="Disputed" /> <Tag tag="Allegation" />{" "}
          <Tag tag="Unverified" /> <Tag tag="Data gap" />. Population figures are the BBS 2022 enumerated counts unless
          stated otherwise.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-5 text-2xl font-bold text-slate-900">Key facts</h2>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <dt className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {f.label}
                <Tag tag={f.tag} />
              </dt>
              <dd className="mt-2 text-2xl font-bold text-slate-900">{f.value}</dd>
              {f.note && <dd className="mt-1 text-sm leading-relaxed text-slate-500">{f.note}</dd>}
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-10 lg:grid-cols-2">
        <ShareBars data={d.ethnicity} />
        <ShareBars data={d.religion} />
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-4 pb-10">
        {d.sections.map((s) => (
          <article key={s.id} id={s.id} className="scroll-mt-24 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <p className="text-sm font-semibold text-emerald-700">{s.bn}</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">{s.en}</h2>
            <div className="mt-4">
              <Markdown>{s.md}</Markdown>
            </div>
          </article>
        ))}
      </section>

      {d.unions && (
        <section className="mx-auto max-w-6xl space-y-4 px-4 pb-10">
          <h2 className="text-2xl font-bold text-slate-900">Union-level tables</h2>
          <UnionTable title="Population by community, by union" groups={d.unions.ethnicity} columns={d.unionColumns.ethnicity} officialTotal={d.officialTotal} />
          <UnionTable title="Population by religion, by union" groups={d.unions.religion} columns={d.unionColumns.religion} officialTotal={d.officialTotal} />
        </section>
      )}

      <section id="sources" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-2xl font-bold text-slate-900">Sources</h2>
          <div className="mt-4">
            <Markdown>{d.sources}</Markdown>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Full references, page-level detail and limitations are in the{" "}
            <Link href={`/research/${d.researchSlug}`} className="font-semibold text-emerald-700 hover:underline">
              research chapter
            </Link>{" "}
            and the{" "}
            <Link href="/research/14-statistics" className="font-semibold text-emerald-700 hover:underline">
              statistics chapter
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
