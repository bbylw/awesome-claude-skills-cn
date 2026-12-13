import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const data = JSON.parse(readFileSync("src/data/skills.json", "utf8"));

const esc = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const isGithubUrl = (url) => /(^|\.)github\.com\//.test(url);
const searchText = (s) => `${s.name} ${s.zh} ${s.en} ${s.author ?? ""}`.toLowerCase();
const categoryCount = (c) => c.groups.reduce((n, g) => n + g.items.length, 0);
const total = data.categories.reduce((n, c) => n + categoryCount(c), 0);
const UPSTREAM = "https://github.com/ComposioHQ/awesome-claude-skills";

const card = (s, cat) => `
  <article class="skill-card" data-search="${esc(searchText(s))}">
    <h4>${esc(s.name)}</h4>
    <p>${esc(s.zh)}</p>
    <ul class="card-meta">
      <li><span class="tag">${esc(cat.titleZh)}</span></li>
      <li><span class="tag tag-site">${isGithubUrl(s.url) ? "GitHub" : "外部网站"}</span></li>
    </ul>
    <a class="card-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">查看详情 <span class="card-arrow" aria-hidden="true">→</span></a>
    ${s.author ? `<div class="author">作者: <a href="${esc(s.authorUrl ?? s.url)}" target="_blank" rel="noopener noreferrer">@${esc(s.author)}</a></div>` : ""}
  </article>`;

const renderPage = () => `
  <a class="skip-link" href="#main">跳到主要内容</a>
  <header>
    <div class="container">
      <h1>🤖 Claude Skills 精选资源</h1>
      <p>精选的实用 Claude Skills 清单，涵盖文档处理、开发工具、数据分析、商业营销等多个领域，帮助您在 Claude.ai、Claude Code 和 Claude API 中提升生产力。</p>
      <div class="stats">
        <span class="stat-chip">共收录 <b>${total}</b> 个技能</span>
        <span class="stat-chip"><b>${data.categories.length}</b> 个分类</span>
        <span class="stat-chip">跟随上游 <a href="${UPSTREAM}" target="_blank" rel="noopener noreferrer">ComposioHQ/awesome-claude-skills</a> 更新</span>
      </div>
      <div class="cta-buttons">
        <a href="#skills" class="btn btn-primary">浏览技能</a>
        <a href="#getting-started" class="btn btn-secondary">开始使用</a>
      </div>
    </div>
  </header>

  <nav aria-label="主导航">
    <div class="container">
      <ul>
        <li><a href="#what-is">什么是 Skills</a></li>
        <li><a href="#skills">技能列表</a></li>
        <li><a href="#getting-started">开始使用</a></li>
        <li><a href="#create">创建技能</a></li>
        <li><a href="#resources">资源</a></li>
      </ul>
    </div>
  </nav>

  <main class="container" id="main" tabindex="-1">
    <section id="what-is" class="section">
      <h2>🤔 什么是 Claude Skills？</h2>
      <p class="lead">Claude Skills 是可复用的指令包，教 AI 智能体如何处理一类特定任务。每个技能是一个文件夹，包含带 YAML 前置数据（名称、描述）的 <code>SKILL.md</code> 和 Markdown 指令，可选附带脚本、参考资料和素材。技能按需渐进加载：会话开始时智能体只看到每个技能的名称和描述（约 100 tokens），相关时才加载全文。</p>
      <p class="lead lead-gap">技能不是 MCP 服务器，也不是工具：MCP 负责连接外部系统，工具是具体函数，技能定义工作流程 — 做什么、按什么顺序、有什么护栏。Anthropic 已把该格式发布为开放标准，现支持 Claude Code、Claude.ai、Claude API、OpenAI Codex、Cursor、Gemini CLI、Antigravity 和 Windsurf。</p>
    </section>

    <section id="skills" class="section">
      <h2>📚 技能分类</h2>
      <div class="toolbar" id="toolbar">
        <div class="search-row">
          <label class="visually-hidden" for="search">搜索技能</label>
          <input id="search" type="search" placeholder="搜索技能名称、描述、作者…" aria-label="搜索技能" autocomplete="off">
          <button type="button" id="search-clear" class="btn-clear hidden" aria-label="清除搜索">清除</button>
        </div>
        <div class="filter-row">
          <label for="category-filter">分类</label>
          <select id="category-filter" aria-label="按分类筛选">
            <option value="">全部分类</option>
            ${data.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.titleZh)}（${categoryCount(c)}）</option>`).join("")}
          </select>
          <span id="result-count" class="result-count" role="status" aria-live="polite">共 ${total} 个技能</span>
          <button type="button" id="expand-all" class="btn-ghost">展开全部</button>
        </div>
      </div>
      <div class="toc">
        <h3>目录</h3>
        <ul>${data.categories.map((c) => `<li><a href="#${esc(c.id)}">${esc(c.emoji)} ${esc(c.titleZh)} <span class="toc-count">${categoryCount(c)}</span></a></li>`).join("")}</ul>
      </div>
      <p class="no-result hidden" id="no-result">没有匹配的技能，换个关键词或分类试试。</p>
      ${data.categories
        .map(
          (c) => `
        <div class="category-block" data-category data-cat-id="${esc(c.id)}">
          <details class="cat-details" data-details>
            <summary class="cat-summary">
              <h3 id="${esc(c.id)}" class="cat-title">${esc(c.emoji)} ${esc(c.titleZh)} <span class="cat-count">${categoryCount(c)}</span></h3>
              <span class="cat-toggle" aria-hidden="true">展开</span>
            </summary>
            ${c.introZh ? `<p class="lead cat-intro">${esc(c.introZh)}</p>` : ""}
            ${c.groups
              .map(
                (g) => `
              ${g.title ? `<h4 class="subcat">${esc(g.title)}</h4>` : ""}
              <div class="skills-grid">${g.items.map((s) => card(s, c)).join("")}</div>`,
              )
              .join("")}
          </details>
        </div>`,
        )
        .join("")}
    </section>

    <section id="getting-started" class="section">
      <h2>🚀 开始使用</h2>
      <h3>在 Claude.ai 中使用技能</h3>
      <ol>
        <li>在聊天界面中点击技能图标 (🧩)。</li>
        <li>从市场添加技能或上传自定义技能。</li>
        <li>Claude 会根据您的任务自动激活相关技能。</li>
      </ol>
      <h3>在 Claude Code 中使用技能</h3>
      <ol>
        <li>将技能文件夹放入 <code>~/.config/claude-code/skills/</code>：
          <pre><code>mkdir -p ~/.config/claude-code/skills/\ncp -r skill-name ~/.config/claude-code/skills/</code></pre>
        </li>
        <li>验证技能元数据：<pre><code>head ~/.config/claude-code/skills/skill-name/SKILL.md</code></pre></li>
        <li>启动 Claude Code：<pre><code>claude</code></pre></li>
        <li>技能将自动加载，并在相关时激活。</li>
      </ol>
      <h3>通过 API 使用技能</h3>
      <p class="lead">使用 Claude Skills API 程控加载并管理技能，详情见 <a href="https://docs.claude.com/en/api/skills-guide" target="_blank" rel="noopener noreferrer">Skills API 文档</a>。</p>
    </section>

    <section id="create" class="section">
      <h2>🛠️ 如何创建技能</h2>
      <p class="lead">每个技能是一个包含 <code>SKILL.md</code> 文件（带 YAML 前置数据）的文件夹：</p>
      <pre><code>skill-name/\n├── SKILL.md          # 必选：技能指令和元数据\n├── scripts/          # 可选：辅助脚本\n├── templates/        # 可选：文档模板\n└── resources/        # 可选：参考文件</code></pre>
      <h3>技能最佳实践</h3>
      <ul class="body-list">
        <li>专注于具体的、可重复的任务。</li>
        <li>包含清晰的示例和边缘情况处理。</li>
        <li>撰写针对 Claude 的指令，而非面向终端用户。</li>
        <li>在 Claude.ai、Claude Code 和 API 上进行测试。</li>
        <li>记录先决条件和依赖项。</li>
        <li>包含错误处理指南。</li>
      </ul>
    </section>

    <section id="resources" class="section">
      <h2>🔗 相关资源</h2>
      <ul class="body-list">
        <li><a href="https://www.anthropic.com/news/skills" target="_blank" rel="noopener noreferrer">Claude Skills 概览</a> - 官方公告与特性</li>
        <li><a href="https://support.claude.com/en/articles/12512180-using-skills-in-claude" target="_blank" rel="noopener noreferrer">技能用户指南</a> - 如何使用技能</li>
        <li><a href="https://support.claude.com/en/articles/12512198-creating-custom-skills" target="_blank" rel="noopener noreferrer">创建自定义技能</a> - 技能开发指南</li>
        <li><a href="https://github.com/anthropics/skills" target="_blank" rel="noopener noreferrer">Anthropic Skills 仓库</a> - 官方示例技能</li>
        <li><a href="https://claude.ai/marketplace" target="_blank" rel="noopener noreferrer">Claude 技能市场</a> - 发现并分享技能</li>
      </ul>
    </section>
  </main>

  <footer>
    <div class="container">
      <p>内容跟随上游 <a href="${UPSTREAM}" target="_blank" rel="noopener noreferrer">ComposioHQ/awesome-claude-skills</a>，中文版由本仓库维护。</p>
      <p>基于 Apache License 2.0（上游）· 本站构建于 Vite+ 与 pnpm</p>
    </div>
  </footer>`;

mkdirSync("dist", { recursive: true });
const html = readFileSync("dist/index.html", "utf8");
if (!html.includes("<!--app-html-->")) {
  console.error("prerender: placeholder not found in dist/index.html");
  process.exit(1);
}
writeFileSync("dist/index.html", html.replace("<!--app-html-->", renderPage()));
console.log("prerender: injected page HTML into dist/index.html");
