import { readFileSync } from "node:fs";

const UPSTREAM_URL =
  "https://raw.githubusercontent.com/ComposioHQ/awesome-claude-skills/master/README.md";
const LOCAL_PATH = new URL("../src/data/skills.json", import.meta.url);

const normUrl = (u) =>
  u
    .trim()
    .toLowerCase()
    .replace(/\/$/, "")
    .replace(/\/(tree|blob)\/[^/]+\//, "/$1/")
    .replace("michalparkola/tapestry-skills/", "michalparkola/tapestry-skills-for-claude-code/")
    // root-cause-tracing moved inside systematic-debugging in obra/superpowers;
    // local copy uses the current complete blob URL, upstream still lists the old tree URL.
    .replace(
      "https://github.com/obra/superpowers/blob/skills/systematic-debugging/root-cause-tracing.md",
      "https://github.com/obra/superpowers/tree/skills/root-cause-tracing",
    );

// Policy: keep only items that still exist. Drop:
// - the 78 "App Automation via Composio" skills (listed upstream as
//   relative links, but absent from upstream master and composio-skills/
//   since the 2790447 reorganization);
// - 6 third-party links whose target repo/path no longer exists and has
//   no live replacement: software-architecture, tapestry,
//   computer-forensics, file-deletion, metadata-extraction,
//   threat-hunting-with-sigma-rules.
// great_cto stays: the repo is public and live (verified by page fetch),
// even though some HEAD checks return false 404s.
// tapestry-skills repo was renamed; local URLs use the new repo name and
// normUrl below maps the old name back for comparison.
const DROPPED_HEADING = "App Automation via Composio";
const DROPPED_NAMES = new Set([
  "software-architecture",
  "tapestry",
  "computer-forensics",
  "file-deletion",
  "metadata-extraction",
  "threat-hunting-with-sigma-rules",
]);
const resolveUrl = (u) =>
  u.startsWith("./")
    ? "https://github.com/ComposioHQ/awesome-claude-skills/tree/master/" + u.slice(2)
    : u;

function parseUpstream(md) {
  const lines = md.split("\n");
  const start = lines.findIndex((l) => /^## Skills\s*$/.test(l));
  const end = lines.findIndex((l, i) => i > start && /^## Getting Started\s*$/.test(l));
  const items = [];
  let heading = null;
  let buf = null;
  const flush = () => {
    if (!buf) return;
    const text = buf.join(" ").replace(/\s+/g, " ").trim();
    const m = text.match(/\[([^\]]+)\]\(([^)]+)\)/);
    if (m) items.push({ name: m[1].trim(), url: resolveUrl(m[2].trim()), heading });
    buf = null;
  };
  for (let i = start; i < end; i++) {
    const line = lines[i];
    const h = line.match(/^#{2,3}\s+(.*)/);
    if (h) {
      flush();
      heading = h[1].trim();
      continue;
    }
    if (/^\*\*.+\*\*$/.test(line.trim())) continue;
    if (line.startsWith("- [")) {
      flush();
      buf = [line.slice(2).trim()];
      continue;
    }
    if (buf && line.trim()) buf.push(line.trim());
  }
  flush();
  return items;
}

const local = JSON.parse(readFileSync(LOCAL_PATH, "utf8"));
const localItems = [];
for (const c of local.categories) {
  for (const g of c.groups) {
    for (const it of g.items) localItems.push({ name: it.name, url: it.url, heading: c.titleEn });
  }
}

const res = await fetch(UPSTREAM_URL);
if (!res.ok) {
  console.error(`check-upstream: failed to fetch upstream README (${res.status})`);
  process.exit(1);
}
const upstreamAll = parseUpstream(await res.text());
const upstream = upstreamAll.filter(
  (i) => i.heading !== DROPPED_HEADING && !DROPPED_NAMES.has(i.name),
);

const byUrl = (list) => new Map(list.map((i) => [normUrl(i.url), i]));
const upMap = byUrl(upstream);
const localMap = byUrl(localItems);

const added = upstream.filter((i) => !localMap.has(normUrl(i.url)));
const removed = localItems.filter((i) => !upMap.has(normUrl(i.url)));
const renamed = upstream.filter((i) => {
  const l = localMap.get(normUrl(i.url));
  return l && l.name !== i.name;
});

console.log(`Upstream skills (kept): ${upstream.length}`);
console.log(`Upstream skills (dropped, absent upstream): ${upstreamAll.length - upstream.length}`);
console.log(`Local skills:    ${localItems.length}`);
console.log(`Added upstream:  ${added.length}`);
for (const i of added) console.log(`  + [${i.heading ?? "?"}] ${i.name} — ${i.url}`);
console.log(`Removed upstream: ${removed.length}`);
for (const i of removed) console.log(`  - [${i.heading ?? "?"}] ${i.name} — ${i.url}`);
console.log(`Renamed:         ${renamed.length}`);
for (const i of renamed) {
  const l = localMap.get(normUrl(i.url));
  console.log(`  ~ ${l.name} -> ${i.name} — ${i.url}`);
}

if (added.length || removed.length || renamed.length) {
  console.log("\nAction needed: update src/data/skills.json (and README.md) to match upstream.");
  process.exitCode = 1;
} else {
  console.log("\nIn sync with upstream.");
}
