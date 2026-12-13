import { readFileSync } from "node:fs";

const LOCAL_PATH = new URL("../src/data/skills.json", import.meta.url);
const data = JSON.parse(readFileSync(LOCAL_PATH, "utf8"));

const urls = new Set();
for (const c of data.categories) {
  for (const g of c.groups) {
    for (const it of g.items) {
      urls.add(it.url);
      if (it.authorUrl) urls.add(it.authorUrl);
    }
  }
}

const unique = [...urls].filter((u) => /^https?:\/\//.test(u));
console.log(`Checking ${unique.length} unique links...`);

let cursor = 0;
const broken = [];
const CONCURRENCY = 8;

async function worker() {
  while (cursor < unique.length) {
    const url = unique[cursor++];
    try {
      let res = await fetch(url, { method: "HEAD", redirect: "follow" });
      if (res.status === 405 || res.status === 403) {
        res = await fetch(url, { method: "GET", redirect: "follow" });
      }
      if (res.status >= 400) broken.push({ url, status: res.status });
    } catch (e) {
      broken.push({ url, status: String(e?.message ?? e) });
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));

if (broken.length) {
  console.log(`\nBroken links (${broken.length}):`);
  for (const b of broken) console.log(`  [${b.status}] ${b.url}`);
  process.exitCode = 1;
} else {
  console.log("\nAll links OK.");
}
