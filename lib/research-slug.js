// Heading-anchor slugs shared by the server loader (TOC, search index) and the
// Markdown renderer, so links always point at the ids that are rendered.
// Repeated headings in one document get -1, -2 … suffixes, in document order.

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`~[\]()]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function createSlugger() {
  const seen = new Map();
  return (text) => {
    const base = slugify(text) || "section";
    const n = seen.get(base) || 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };
}

function hastText(node) {
  if (node.type === "text") return node.value;
  return (node.children || []).map(hastText).join("");
}

// Rehype plugin: give every h2/h3 an id from createSlugger, in document order.
export function rehypeHeadingIds() {
  return (tree) => {
    const slug = createSlugger();
    const walk = (node) => {
      if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
        node.properties = { ...node.properties, id: slug(hastText(node)) };
      }
      (node.children || []).forEach(walk);
    };
    walk(tree);
  };
}
