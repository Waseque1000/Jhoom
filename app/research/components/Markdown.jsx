import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { rehypeHeadingIds } from "@/lib/research-slug";

const ANCHOR_PREFIX = "#__anchor__";

const TAG_STYLES = {
  "[Verified]": "bg-emerald-100 text-emerald-900 border-emerald-300",
  "[Estimate]": "bg-sky-100 text-sky-900 border-sky-300",
  "[Disputed]": "bg-amber-100 text-amber-950 border-amber-300",
  "[Allegation]": "bg-orange-100 text-orange-950 border-orange-300",
  "[Unverified]": "bg-rose-100 text-rose-900 border-rose-300",
  "[Data gap]": "bg-stone-200 text-stone-800 border-stone-300",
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
          className={`font-mono-folio inline-block whitespace-nowrap rounded-full border px-2 py-0 text-[0.7em] font-semibold leading-5 align-middle ${TAG_STYLES[text]}`}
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
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHeadingIds]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

export { TAG_STYLES };
