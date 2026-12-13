import data from "../data/skills.json";

export interface Skill {
  name: string;
  url: string;
  zh: string;
  en: string;
  author?: string;
  authorUrl?: string;
}

export interface CategoryGroup {
  title?: string;
  titleEn?: string;
  items: Skill[];
}

export interface Category {
  id: string;
  titleZh: string;
  titleEn: string;
  emoji: string;
  introZh?: string;
  groups: CategoryGroup[];
}

export interface SiteData {
  categories: Category[];
}

export const siteData = data as unknown as SiteData;

export const totalSkills = siteData.categories.reduce(
  (n, c) => n + c.groups.reduce((m, g) => m + g.items.length, 0),
  0,
);

export const categoryCount = (c: Category) => c.groups.reduce((n, g) => n + g.items.length, 0);

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const isGithubUrl = (url: string) => /(^|\.)github\.com\//.test(url);

export const searchText = (s: Skill) => `${s.name} ${s.zh} ${s.en} ${s.author ?? ""}`.toLowerCase();
