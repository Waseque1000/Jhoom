import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { rehypeHeadingIds } from "@/lib/research-slug";

const ANCHOR_PREFIX = "#__anchor__";

const TAG_STYLES = {
  "[Verified]": "bg-emerald-100 text-emerald-800 border-emerald-200",
  "[Estimate]": "bg-sky-100 text-sky-800 border-sky-200",
  "[Disputed]": "bg-amber-100 text-amber-900 border-amber-200",
  "[Allegation]": "bg-orange-100 text-orange-900 border-orange-200",
  "[Unverified]": "bg-rose-100 text-rose-800 border-rose-200",
  "[Data gap]": "bg-slate-200 text-slate-700 border-slate-300",
};

// Links between knowledge-base files ("02-history.md#kaptai") become site routes.
function resolveHref(href = "") {
  const m = href.match(/^(?:\.\/)?([\w-]+)\.md(#.*)?$/);
  if (!m) return href;
  return m[1] === "README" ? `/research${m[2] || ""}` : `/research/${m[1]}${m[2] || ""}`;
}

const components = {
  a({ href, children }) {
    if (href && href.startsWith(ANCHOR_PREFIX)) {
      return <span id={href.slice(ANCHOR_PREFIX.length)} className="kb-anchor" />;
    }
    const target = resolveHref(href);
    if (target.startsWith("/") || target.startsWith("#")) {
      return <Link href={target}>{children}</Link>;
    }
    return (
      <a href={target} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  },
  strong({ children }) {
    const text = Array.isArray(children) ? children.join("") : children;
    if (typeof text === "string" && TAG_STYLES[text]) {
      return (
        <span
          className={`inline-block rounded-full border px-2 py-0 text-[0.72em] font-semibold align-middle leading-5 whitespace-nowrap ${TAG_STYLES[text]}`}
        >
          {text.slice(1, -1)}
        </span>
      );
    }
    return <strong>{children}</strong>;
  },
  table({ children }) {
    return (
      <div className="kb-table-wrap">
        <table>{children}</table>
      </div>
    );
  },
};

export default function Markdown({ children, className = "" }) {
  return (
    <div className={`kb-prose ${className}`.trim()}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHeadingIds]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

export { TAG_STYLES };
