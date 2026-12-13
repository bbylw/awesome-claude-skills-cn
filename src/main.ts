import "./style.css";
import { renderPage } from "./lib/render";
import { totalSkills } from "./lib/data";

const app = document.getElementById("app")!;
if (!app.innerHTML.trim() || app.innerHTML.includes("app-html")) {
  app.innerHTML = renderPage();
}

const input = document.getElementById("search") as HTMLInputElement;
const select = document.getElementById("category-filter") as HTMLSelectElement;
const countEl = document.getElementById("result-count")!;
const noResult = document.getElementById("no-result")!;
const clearBtn = document.getElementById("search-clear") as HTMLButtonElement;
const expandBtn = document.getElementById("expand-all") as HTMLButtonElement;

// Keep the sticky category bar aligned below the sticky toolbar.
// The toolbar height changes with layout, so measure it and set
// --cat-bar-top / --toolbar-h. This only syncs sticky offsets.
const toolbar = document.getElementById("toolbar");
const syncStickyOffsets = () => {
  if (!toolbar) return;
  const root = document.documentElement;
  const h = Math.ceil(toolbar.getBoundingClientRect().height);
  root.style.setProperty("--toolbar-h", `${h}px`);
  const navH = document.querySelector("nav")?.getBoundingClientRect().height ?? 65;
  root.style.setProperty("--cat-bar-top", `${Math.ceil(navH) + 10 + h + 8}px`);
};
syncStickyOffsets();
window.addEventListener("resize", syncStickyOffsets);
new ResizeObserver(syncStickyOffsets).observe(toolbar!);

const debounced = <A extends unknown[]>(fn: (...a: A) => void, ms: number) => {
  let t: ReturnType<typeof setTimeout> | undefined;
  return (...a: A) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...a), ms);
  };
};

const highlight = (root: HTMLElement, q: string) => {
  root.querySelectorAll<HTMLElement>("h4, p").forEach((el) => {
    const text = el.textContent ?? "";
    if (!q || text.length === 0) {
      if (el.dataset.orig) {
        el.innerHTML = el.dataset.orig;
        delete el.dataset.orig;
      }
      return;
    }
    if (!el.dataset.orig) el.dataset.orig = el.innerHTML;
    const lower = text.toLowerCase();
    const idx = lower.indexOf(q);
    if (idx === -1) {
      el.innerHTML = el.dataset.orig;
      return;
    }
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    el.innerHTML =
      esc(text.slice(0, idx)) +
      "<mark>" +
      esc(text.slice(idx, idx + q.length)) +
      "</mark>" +
      esc(text.slice(idx + q.length));
  });
};

let scrollTimer: ReturnType<typeof setTimeout> | undefined;

const apply = () => {
  const q = input.value.trim().toLowerCase();
  const cat = select.value;
  clearBtn.classList.toggle("hidden", !input.value);
  let visibleCount = 0;

  document.querySelectorAll<HTMLElement>("[data-category]").forEach((block) => {
    const catMatch = !cat || block.dataset.catId === cat;
    let blockVisible = false;
    block.querySelectorAll<HTMLElement>(".skill-card").forEach((cardEl) => {
      const hit = !q || (cardEl.dataset.search ?? "").includes(q);
      const show = catMatch && hit;
      cardEl.classList.toggle("hidden", !show);
      if (show) {
        blockVisible = true;
        visibleCount += 1;
      }
    });
    block.querySelectorAll<HTMLElement>(".subcat").forEach((h) => {
      const grid = h.nextElementSibling;
      const show =
        !q && !catMatch
          ? false
          : !q
            ? catMatch
            : !!grid &&
              [...grid.querySelectorAll(".skill-card")].some(
                (c) => !(c as HTMLElement).classList.contains("hidden"),
              );
      h.classList.toggle("hidden", !show);
    });
    block.classList.toggle("hidden", !blockVisible);
    const details = block.querySelector<HTMLDetailsElement>("[data-details]");
    if (details) {
      const toggle = block.querySelector<HTMLElement>(".cat-toggle");
      details.open = q.length > 0 || !!cat || (blockVisible && q.length > 0);
      if (q.length > 0 || cat) details.open = blockVisible;
      if (toggle) toggle.textContent = details.open ? "收起" : "展开";
    }
  });

  highlight(document, q);
  countEl.textContent = q || cat ? `找到 ${visibleCount} 个技能` : `共 ${totalSkills} 个技能`;
  noResult.classList.toggle("hidden", visibleCount > 0);

  const params = new URLSearchParams();
  if (q) params.set("q", input.value.trim());
  if (cat) params.set("cat", cat);
  const qs = params.toString();
  history.replaceState(null, "", qs ? `${location.pathname}?${qs}` : location.pathname);

  if (q) {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      document.querySelector(".skill-card:not(.hidden)")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 450);
  }
};

const applyDebounced = debounced(apply, 180);
input.addEventListener("input", applyDebounced);
input.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    input.value = "";
    apply();
  }
});
select.addEventListener("change", apply);
clearBtn.addEventListener("click", () => {
  input.value = "";
  apply();
  input.focus();
});
expandBtn.addEventListener("click", () => {
  const detailsList = document.querySelectorAll<HTMLDetailsElement>("[data-details]");
  const anyClosed = [...detailsList].some((d) => !d.open);
  detailsList.forEach((d) => {
    d.open = anyClosed;
    const block = d.closest("[data-category]");
    const toggle = block?.querySelector<HTMLElement>(".cat-toggle");
    if (toggle) toggle.textContent = d.open ? "收起" : "展开";
  });
  expandBtn.textContent = anyClosed ? "收起全部" : "展开全部";
});
document.querySelectorAll<HTMLDetailsElement>("[data-details]").forEach((d) => {
  d.addEventListener("toggle", () => {
    const block = d.closest("[data-category]");
    const toggle = block?.querySelector<HTMLElement>(".cat-toggle");
    if (toggle) toggle.textContent = d.open ? "收起" : "展开";
  });
});

const params = new URLSearchParams(location.search);
const initQ = params.get("q");
const initCat = params.get("cat");
if (initQ) input.value = initQ;
if (initCat) select.value = initCat;
if (initQ || initCat) apply();
