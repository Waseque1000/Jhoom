// Loads the Markdown knowledge base in /research for the /research pages.
// Runs on the server only (uses fs); pages are statically generated at build time.
import fs from "node:fs";
import path from "node:path";
import { createSlugger } from "./research-slug.js";

const RESEARCH_DIR = path.join(process.cwd(), "research");

export const EVIDENCE_TAGS = [
  "Verified",
  "Estimate",
  "Disputed",
  "Allegation",
  "Unverified",
  "Data gap",
];

const TAG_PATTERN = new RegExp(
  `(\\*\\*)?\\[(${EVIDENCE_TAGS.join("|")})\\](\\*\\*)?(?!\\()`,
  "g"
);

// Bangla titles for every knowledge-base chapter so /research is fully readable in Bangla.
const BANGLA_TITLES = {
  "01-overview": "পার্বত্য চট্টগ্রাম: সার্বিক পরিচিতি ও গবেষণা কাঠামো",
  "02-history": "ঐতিহাসিক কালানুক্রম: ১৯০০ বিধি, কাপ্তাই বাঁধ ও আধুনিক যুগ",
  "03-indigenous-communities": "এগারোটি স্বীকৃত আদিবাসী / ক্ষুদ্র নৃগোষ্ঠী",
  "04-religion": "ধর্ম, আধ্যাত্মিকতা ও বিশ্বাসব্যবস্থা",
  "05-culture": "সংস্কৃতি, ভাষা, কোমর-তাঁত ও ঐতিহ্যবাহী জীবনধারা",
  "06-agriculture": "জুম চাষ, লাঙল কৃষি ও অর্থকরী ফসল",
  "07-geography-environment": "ভূগোল, নদী, বনভূমি ও পরিবেশগত পরিবর্তন",
  "08-rangamati": "রাঙামাটি পার্বত্য জেলা: পূর্ণাঙ্গ গবেষণা প্রোফাইল",
  "09-bandarban": "বান্দরবান পার্বত্য জেলা: পূর্ণাঙ্গ গবেষণা প্রোফাইল",
  "10-khagrachhari": "খাগড়াছড়ি পার্বত্য জেলা: পূর্ণাঙ্গ গবেষণা প্রোফাইল",
  "11-society-economy": "সমাজ, শিক্ষা, স্বাস্থ্য ও স্থানীয় অর্থনীতি",
  "12-politics": "রাজনীতি, ভূমি-অধিকার ও ১৯৯৭ শান্তিচুক্তি",
  "13-tourism-heritage": "পর্যটন, ঐতিহ্যবাহী স্থান ও দায়িত্বশীল ভ্রমণ",
  "14-statistics": "বিবিএস ২০২২ জনশুমারি ও পরিসংখ্যান সারণি",
  "15-comparative-analysis": "তিন পার্বত্য জেলার তুলনামূলক বিশ্লেষণ",
  "16-findings": "গবেষণার মূল ফলাফল ও নীতিনির্ধারণী প্রস্তাবনা",
  "17-bibliography": "মূল গ্রন্থপঞ্জি ও তথ্যসূত্র তালিকা",
  "site-data-audit": "ওয়েবসাইটের তথ্য ও উৎস যাচাই নিরীক্ষা প্রতিবেদন",
};

// Group each file into a section of the knowledge base for the index page.
const GROUPS = [
  { id: "foundations", bn: "ভিত্তি ও ইতিহাস", en: "Foundations & History", match: /^0[1-2]-/ },
  { id: "people", bn: "জনগোষ্ঠী, ধর্ম ও সংস্কৃতি", en: "Peoples, Religion & Culture", match: /^0[3-5]-/ },
  { id: "land", bn: "কৃষি, ভূগোল ও পরিবেশ", en: "Agriculture & Environment", match: /^0[6-7]-/ },
  { id: "districts", bn: "জেলাভিত্তিক পূর্ণাঙ্গ প্রোফাইল", en: "District Profiles", match: /^(08|09|10)-/ },
  { id: "society", bn: "সমাজ, রাজনীতি ও পর্যটন", en: "Society, Politics & Tourism", match: /^1[1-3]-/ },
  { id: "evidence", bn: "পরিসংখ্যান, বিশ্লেষণ ও তথ্যসূত্র", en: "Data, Analysis & Sources", match: /^(1[4-7]-|site-data-audit)/ },
];

// Turn Markdown into readable plain text for search snippets.
function toPlainText(md) {
  return md
    .replace(/<a id="[^"]*"><\/a>/g, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s*\|?\s*:?-{3,}.*$/gm, " ")
    .replace(/[|*_`>#]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Normalise evidence tags so they all render as bold badges.
export function normaliseTags(md) {
  return md.replace(TAG_PATTERN, (_m, _a, tag) => `**[${tag}]**`);
}

// Raw HTML is not rendered, so reference anchors like <a id="ref-x"></a>
// become empty links that the Markdown renderer turns into id targets.
export const ANCHOR_PREFIX = "#__anchor__";
function convertAnchors(md) {
  return md.replace(/<a id="([^"]+)"><\/a>/g, (_m, id) => `[](${ANCHOR_PREFIX}${id})`);
}

function readFileEntry(file) {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(RESEARCH_DIR, file), "utf8");
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : slug;
  const titleBn = BANGLA_TITLES[slug] || title;
  const group = GROUPS.find((g) => g.match.test(file));
  return { slug, file, title, titleBn, raw, group: group ? group.id : "other" };
}

export function getResearchFiles() {
  if (!fs.existsSync(RESEARCH_DIR)) return [];
  return fs
    .readdirSync(RESEARCH_DIR)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .sort()
    .map(readFileEntry);
}

export function getResearchReadme() {
  const p = path.join(RESEARCH_DIR, "README.md");
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
}

export function getResearchGroups() {
  const files = getResearchFiles();
  return GROUPS.map((g) => ({
    ...g,
    match: undefined,
    files: files
      .filter((f) => f.group === g.id)
      .map(({ slug, title, titleBn }) => ({ slug, title, titleBn })),
  })).filter((g) => g.files.length > 0);
}

export function getResearchDoc(slug) {
  const files = getResearchFiles();
  const index = files.findIndex((f) => f.slug === slug);
  if (index === -1) return null;
  const doc = files[index];
  const headings = [];
  const nextId = createSlugger();
  let inFence = false;
  for (const line of doc.raw.split("\n")) {
    if (/^```/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = line.match(/^(#{2,3})\s+(.+?)\s*#*$/);
    if (m) {
      const text = m[2].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
      headings.push({ depth: m[1].length, text, id: nextId(text) });
    }
  }
  const counts = Object.fromEntries(
    EVIDENCE_TAGS.map((t) => [t, (doc.raw.match(new RegExp(`\\[${t}\\](?!\\()`, "g")) || []).length])
  );
  return {
    ...doc,
    body: convertAnchors(normaliseTags(doc.raw.replace(/^#\s+.+$/m, "").trim())),
    headings,
    counts,
    words: toPlainText(doc.raw).split(" ").length,
    prev: index > 0 ? { slug: files[index - 1].slug, title: files[index - 1].title, titleBn: files[index - 1].titleBn } : null,
    next: index < files.length - 1 ? { slug: files[index + 1].slug, title: files[index + 1].title, titleBn: files[index + 1].titleBn } : null,
  };
}

// Section-level search index: one entry per H2/H3 section of every file.
export function getSearchIndex() {
  const entries = [];
  for (const doc of getResearchFiles()) {
    const nextId = createSlugger();
    let current = { heading: doc.title, id: "", lines: [] };
    const flush = () => {
      const text = toPlainText(current.lines.join("\n"));
      if (text) {
        entries.push({
          slug: doc.slug,
          doc: doc.titleBn,
          heading: current.heading,
          id: current.id,
          text,
        });
      }
    };
    let inFence = false;
    for (const line of doc.raw.split("\n")) {
      if (/^```/.test(line)) inFence = !inFence;
      const m = !inFence && line.match(/^(#{2,3})\s+(.+?)\s*#*$/);
      if (m) {
        flush();
        const heading = m[2].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
        current = { heading, id: nextId(heading), lines: [] };
      } else if (!/^#\s/.test(line)) {
        current.lines.push(line);
      }
    }
    flush();
  }
  return entries;
}
