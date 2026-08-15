// One-off build script: parses the KELLIA Comprehensive Coptic Lexicon
// (TEI-XML, CC BY-SA 4.0, https://github.com/KELLIA/dictionary) into a
// compact JSON index for the in-app dictionary search feature.
// Run with: node scripts/build-dictionary.mjs <path-to-xml> <output-json>
// Not imported by any app source file — offline data prep only.

import { readFileSync, writeFileSync } from "fs";
import { XMLParser } from "fast-xml-parser";

const [, , xmlPath, outPath] = process.argv;
if (!xmlPath || !outPath) {
  console.error("Usage: node build-dictionary.mjs <input.xml> <output.json>");
  process.exit(1);
}

const xml = readFileSync(xmlPath, "utf-8");

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  isArray: (name) => ["form", "sense", "entry", "quote", "usg"].includes(name),
});

const doc = parser.parse(xml);

function asArray(v) {
  if (v === undefined || v === null) return [];
  return Array.isArray(v) ? v : [v];
}

function collectEntries(node, out) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) collectEntries(item, out);
    return;
  }
  if (node.entry) {
    for (const e of asArray(node.entry)) out.push(e);
  }
  if (node.superEntry) {
    for (const se of asArray(node.superEntry)) collectEntries(se, out);
  }
}

const rawEntries = [];
collectEntries(doc.TEI?.text?.body, rawEntries);

function textOf(v) {
  if (v === undefined || v === null) return "";
  if (typeof v === "string") return v;
  if (typeof v === "object" && "#text" in v) return String(v["#text"]);
  return "";
}

function extractHeadwords(entry) {
  const forms = asArray(entry.form).filter((f) => f["@_type"] === "lemma" || !f["@_type"]);
  const seen = new Set();
  const headwords = [];
  for (const f of forms) {
    const orth = textOf(f.orth);
    if (!orth) continue;
    const usgList = asArray(f.usg);
    const dialect = usgList.find((u) => u["@_type"] === "geo");
    const dialectCode = dialect ? textOf(dialect) : "?";
    const key = dialectCode + "|" + orth;
    if (seen.has(key)) continue;
    seen.add(key);
    headwords.push({ d: dialectCode, w: orth });
  }
  return headwords;
}

function extractPos(entry) {
  const gg = entry.gramGrp ?? asArray(entry.form).find((f) => f.gramGrp)?.gramGrp;
  if (!gg) return undefined;
  const pos = textOf(gg.pos);
  const gen = textOf(gg.gen);
  return [pos, gen].filter(Boolean).join(" ") || undefined;
}

function extractGlosses(entry) {
  const glosses = [];
  for (const sense of asArray(entry.sense)) {
    const cits = asArray(sense.cit).length ? asArray(sense.cit) : sense.cit ? [sense.cit] : [];
    for (const cit of cits) {
      if (cit["@_type"] !== "translation") continue;
      const quotes = asArray(cit.quote);
      const en = quotes.find((q) => q["@_xml:lang"] === "en");
      if (en) {
        const t = textOf(en);
        if (t) glosses.push(t);
      }
    }
  }
  return glosses;
}

const compact = [];
for (const entry of rawEntries) {
  const id = entry["@_xml:id"];
  const headwords = extractHeadwords(entry);
  const glosses = extractGlosses(entry);
  if (!headwords.length || !glosses.length) continue;
  const pos = extractPos(entry);
  compact.push({ id, h: headwords, g: glosses, ...(pos ? { p: pos } : {}) });
}

writeFileSync(outPath, JSON.stringify(compact));

console.log(`Parsed ${rawEntries.length} raw entries -> ${compact.length} usable entries`);
console.log(`Output size: ${(Buffer.byteLength(JSON.stringify(compact)) / 1024 / 1024).toFixed(2)} MB`);
