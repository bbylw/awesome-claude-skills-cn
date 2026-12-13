<h1 align="center">Awesome Claude Skills（精选 Claude 技能）</h1>

<p align="center">
<a href="https://dashboard.composio.dev/login?utm_source=Github&utm_medium=Youtube&utm_campaign=2025-11&utm_content=AwesomeSkills">
  <img width="1280" height="640" alt="Composio banner" src="https://github.com/user-attachments/assets/e91255af-e4ba-4d71-b1a8-bd081e8a234a">
</a>
</p>

<p align="center">
  <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome" /></a>
  <a href="https://makeapullrequest.com"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square" alt="PRs Welcome" /></a>
  <a href="https://www.apache.org/licenses/LICENSE-2.0"><img src="https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=flat-square" alt="License: Apache-2.0" /></a>
</p>

> 本仓库持续跟随上游 [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) 更新，中文版由本仓库维护。

一份全面精选的 1000+ 生产级实用 Claude Skills 与插件清单，适用于 Claude.ai、Claude Code，以及 Codex、Cursor、Gemini CLI、Antigravity 等编码智能体。

---

## 让技能拥有真实世界的操作能力

技能告诉智能体**如何**工作。MCP 网关让它安全地使用所需的工具。Composio [MCP 网关](https://composio.dev/mcp-gateway) 提供单一 MCP 端点，连接 1000+ 集成，内置身份验证、团队访问控制、审计日志与生产级可靠性。

## 快速上手：连接 Claude 到 1000+ 应用

**connect-apps** 插件让 Claude 执行真实操作 — 发邮件、建 Issue、发 Slack 消息。它处理身份验证，并通过 Composio 连接 1000+ 应用。

1. 安装插件：`claude --plugin-dir ./connect-apps-plugin`
2. 运行 `/connect-apps:setup`，按提示粘贴 API 密钥（可在 [dashboard.composio.dev](https://dashboard.composio.dev/login?utm_source=Github&utm_content=AwesomeSkills) 免费获取）。
3. 重启 Claude 后试试：`exit` 然后 `claude`。

---

## 目录

- [什么是 Claude 技能？](#什么是-claude-技能)
- [技能清单](#技能清单)
  - [文档处理](#文档处理)
  - [开发与代码工具](#开发与代码工具)
  - [数据与分析](#数据与分析)
  - [商业与营销](#商业与营销)
  - [沟通与写作](#沟通与写作)
  - [创意与媒体](#创意与媒体)
  - [生产力与组织](#生产力与组织)
  - [协作与项目管理](#协作与项目管理)
  - [安全与系统](#安全与系统)
  - [辅助技术](#辅助技术)
  - [应用自动化（Composio）](#应用自动化composio)
- [快速开始](#快速开始)
- [如何创建技能](#如何创建技能)
- [如何贡献](#如何贡献)
- [相关资源](#相关资源)
- [本地开发](#本地开发)
- [许可证](#许可证)

---

## 什么是 Claude 技能？

Claude Skills 是可复用的指令包，教 AI 智能体如何处理一类特定任务。每个技能是一个文件夹，包含带 YAML 前置数据（名称、描述）的 `SKILL.md` 和 Markdown 指令，可选附带脚本、参考资料和素材。Anthropic 于 2025 年 10 月推出该格式，并于 2025 年 12 月将其作为[开放标准](https://github.com/anthropics/skills)发布；现支持 Claude Code、Claude.ai、Claude API、OpenAI Codex、Cursor、Gemini CLI、Antigravity 和 Windsurf。

技能按需渐进加载：会话开始时智能体只看到每个技能的名称和描述（约 100 tokens），正文（通常少于 5,000 tokens）仅在判定相关时加载，`scripts/` 与 `references/` 中的辅助文件按需加载。这让单个智能体可以托管数百个技能而不撑爆上下文窗口。

技能不是 MCP 服务器，也不是工具。MCP 定义智能体如何连接外部系统（身份验证、传输、工具发现），工具是被调用的具体函数。技能定义工作流程 — 做什么、按什么顺序、有什么护栏。生产环境中三层一起运行：MCP 管接入，工具管执行，技能管行为。

---

## 技能清单

### 文档处理

- [docx](https://github.com/anthropics/skills/tree/main/skills/docx) - 创建、编辑、分析 Word 文档，支持修订、批注和复杂格式。
- [pdf](https://github.com/anthropics/skills/tree/main/skills/pdf) - 提取文本、表格、元数据，并支持合并与标记 PDF。
- [pptx](https://github.com/anthropics/skills/tree/main/skills/pptx) - 读取、生成并调整幻灯片布局及模板。
- [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) - 电子表格操作：公式、图表、数据转换。
- [Markdown to EPUB Converter](https://github.com/smerchek/claude-epub-skill) - 将 Markdown 文档和聊天摘要转换为专业的 EPUB 电子书文件。 _作者：[@smerchek](https://github.com/smerchek)_
- [Master Claude for Legal](https://github.com/sboghossian/master-claude-for-legal) - 面向法律团队的技能包：NDA 分流、多方版本比对、引用核查、会议简报与周五简报合成模式，含 10 份参考文档和 3 份律所模板。 _作者：[@sboghossian](https://github.com/sboghossian)_

### 开发与代码工具

- [artifacts-builder](https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder) - Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui).
- [aws-skills](https://github.com/zxkane/aws-skills) - AWS 开发工具，包含 CDK 最佳实践、成本优化方案以及 Serverless/事件驱动架构模式。
- [building-blog](https://github.com/BuildShipGrowRepeat/nextjs-sanity-blog-skill) - 为 Next.js + Sanity 站点添加 SEO 优先、支持多语言的博客：40 问访谈、一页计划、20 章节规格，并可通过 Gemini 3 Pro Image 生成 AI 主图。 _作者：[@BuildShipGrowRepeat](https://github.com/BuildShipGrowRepeat)_
- [Changelog Generator](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/changelog-generator/) - 通过分析 Git 历史记录，自动将技术性的提交信息转化为面向用户的友好产品发布说明。
- [Chrome Relay](https://chrome-relay.kushalsm.com/) - 驱动你已打开的 Chrome 会话（含 Cookie、SSO、扩展、localhost），通过本地 CLI 桥接操作；Playwright 的真实浏览器 counterpart。
- [Claude Code Terminal Title](https://github.com/bluzername/claude-code-terminal-title) - 为每个 Claude-Code 终端窗口赋予动态标题，描述当前工作内容，避免窗口混淆。
- [Connect](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/connect/) - 连接 Claude 到任意应用：发送邮件、创建 Issue、发消息、更新数据库，在 Gmail、Slack、GitHub、Notion 等 1000+ 服务中执行真实操作。
- [D3.js Visualization](https://github.com/chrisvoncsefalvay/claude-d3js-skill) - 教会 Claude 产生 D3 图表和交互式数据可视化作品。 _作者：[@chrisvoncsefalvay](https://github.com/chrisvoncsefalvay)_
- [FFUF Web Fuzzing](https://github.com/jthack/ffuf_claude_skill) - 整合 ffuf 模糊测试工具，使 Claude 能够运行漏洞扫描任务并分析结果。 _作者：[@jthack](https://github.com/jthack)_
- [finishing-a-development-branch](https://github.com/obra/superpowers/tree/main/skills/finishing-a-development-branch) - 指导开发工作的结项，提供清晰的工作流选项处理。
- [Full-Page Screenshot](https://github.com/LewisLiu007/full-page-screenshot) - 通过 Chrome DevTools Protocol 对网页整页截图，零依赖。 _作者：[@LewisLiu007](https://github.com/LewisLiu007)_
- [great_cto](https://github.com/avelikiy/great_cto) - Claude Code 插件：7 个专业子代理（技术负责人、高级开发、QA、安全、DevOps、L3 支持、项目审计）编排完整 SDLC 流水线，含架构、TDD、12 角度代码评审、安全审计与部署。 _作者：[@avelikiy](https://github.com/avelikiy)_
- [iOS Simulator](https://github.com/conorluddy/ios-simulator-skill) - 使 Claude 能够通过 iOS 模拟器交互，进行应用测试与调试。 _作者：[@conorluddy](https://github.com/conorluddy)_
- [jules](https://github.com/sanjay3290/ai-skills/tree/main/skills/jules) - 把编码任务委派给 Google Jules AI 智能体，异步处理 Bug 修复、文档、测试与功能实现。 _作者：[@sanjay3290](https://github.com/sanjay3290)_
- [LangSmith Fetch](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/langsmith-fetch/) - 自动拉取并分析 LangSmith Studio 执行轨迹，调试 LangChain 与 LangGraph 智能体。 _作者：[@OthmanAdi](https://github.com/OthmanAdi)_
- [lean-ctx](https://github.com/yvgude/lean-ctx) - 面向 AI 编程智能体的 MCP 服务与上下文运行时：会话缓存、AST 感知压缩、90+ Shell 模式，降低 token 用量。 _作者：[@yvgude](https://github.com/yvgude)_
- [MCP Builder](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/mcp-builder/) - 指导创建高质量的 MCP (Model Context Protocol) 服务端，用于集成外部 API。
- [move-code-quality-skill](https://github.com/1NickPappas/move-code-quality-skill) - 根据官方 Move Book 检查清单对 Move 语言包进行质量分析。
- [OpenWeb](https://github.com/openweb-org/openweb) - 以智能体原生方式访问任意网站：调用网站本身的 API（JSON 进、JSON 出），自动处理 Cookie、JWT、CSRF、签名，内置 90+ 站点。 _作者：[@openweb-org](https://github.com/openweb-org)_
- [overkill](https://github.com/santiago-vargas-de-kruijf/claude-overkill) - 为当前讨论的方案浮现更高级、更极致的替代方案 — 高级数据结构、分布式算法、小众框架、设计模式与前沿工具，按校准复杂度排序并附学习链接。 _作者：[@santiago-vargas-de-kruijf](https://github.com/santiago-vargas-de-kruijf)_
- [Playwright Browser Automation](https://github.com/lackeyjb/playwright-skill) - 模型调用的 Playwright 自动化，用于 Web 应用的测试与验证。 _作者：[@lackeyjb](https://github.com/lackeyjb)_
- [prompt-engineering](https://github.com/NeoLabHQ/context-engineering-kit/tree/master/plugins/customaize-agent/skills/prompt-engineering) - 传授知名的提示工程技巧，包含 Anthropic 最佳实践。
- [pypict-claude-skill](https://github.com/omkamal/pypict-claude-skill) - 使用 PICT 设计全面的测试用例，生成经过优化的配对覆盖测试套件。
- [reddit-fetch](https://github.com/ykdojo/claude-code-tips/tree/main/skills/reddit-fetch) - 当 WebFetch 被拦截或返回 403 时，通过 Gemini CLI 获取 Reddit 内容。
- [Septim Agents Pack](https://septimlabs.com/tools/agents?utm_source=awesome-claude-skills&utm_medium=awesome-list&utm_campaign=oss-backlink) - 10 个命名的 Claude Code 子代理（Atlas、Luca、Canon、Ember、Tally、Nova、Ward、Mira、Juno、Pip），覆盖规划、架构、品牌、营销、财务、设计、法律、客服、研究与协调，放入 .claude/agents/ 即可用。 _作者：[@septimlabs-code](https://github.com/septimlabs-code)_
- [Skill Creator](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/skill-creator/) - 引导创建有效的 Claude 技能，通过专业知识和工作流扩展能力。
- [Skill Seekers](https://github.com/yusufkaraaslan/Skill_Seekers) - 几分钟内自动将任何文档网站转换为 Claude AI 技能。 _作者：[@yusufkaraaslan](https://github.com/yusufkaraaslan)_
- [software-architecture](https://github.com/NeoLabHQ/context-engineering-kit/tree/master/plugins/ddd/skills/software-architecture) - 实现包含 Clean Architecture、SOLID 原则在内的软件设计模式。
- [subagent-driven-development](https://github.com/NeoLabHQ/context-engineering-kit/tree/master/plugins/sadd/skills/subagent-driven-development) - 派发独立子代理处理任务，在迭代间进行代码审查 checkpoint。
- [test-driven-development](https://github.com/obra/superpowers/tree/main/skills/test-driven-development) - 在编写实现代码前，先用于实现功能或修复 Bug 的技能。
- [using-git-worktrees](https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/) - 创建孤立的 Git worktrees，带有智能目录选择与安全验证。
- [Webapp Testing](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/webapp-testing/) - 使用 Playwright 测试本地 Web 应用，验证前端功能并捕捉截图。

### 数据与分析

- [CSV Data Summarizer](https://github.com/coffeefuelbump/csv-data-summarizer-claude-skill) - 自动分析 CSV 文件并生成见解与可视化，无需用户提示词。 _作者：[@coffeefuelbump](https://github.com/coffeefuelbump)_
- [deep-research](https://github.com/sanjay3290/ai-skills/tree/main/skills/deep-research) - 使用 Gemini Deep Research Agent 执行自主多步研究，适用于市场分析、竞品格局与文献综述。 _作者：[@sanjay3290](https://github.com/sanjay3290)_
- [postgres](https://github.com/sanjay3290/ai-skills/tree/main/skills/postgres) - 对 PostgreSQL 数据库执行安全的只读 SQL 查询，支持多连接管理。 _作者：[@sanjay3290](https://github.com/sanjay3290)_
- [recursive-research](https://github.com/Anjos2/recursive-research) - 跨领域递归研究（理、工、商、艺、人文可达博士级），含来源分级、WDM + 芒格反演决策与磁盘检查点，抗上下文压缩。 _作者：[@Anjos2](https://github.com/Anjos2)_
- [root-cause-tracing](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/root-cause-tracing.md) - 当错误发生在深层执行环节时，用于回溯寻找原始触发点。

### 商业与营销

- [Brand Build Skills](https://github.com/rampstackco/claude-skills) - 59 个技能组成的库，覆盖网站全生命周期：品牌、设计、内容、SEO、开发、运维、增长与研究；含 Ahrefs MCP 驱动的 SEO 审计套件。 _作者：[@rampstackco](https://github.com/rampstackco)_
- [Brand Guidelines](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/brand-guidelines/) - 将 Anthropic 官方品牌色彩和排版应用到 artifacts 中，确保统一的视觉形象。
- [Competitive Ads Extractor](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/competitive-ads-extractor/) - 从广告库中提取并分析竞品广告，了解产生共鸣的营销策略。
- [Domain Name Brainstormer](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/domain-name-brainstormer/) - 产生创意域名并检查 .com, .io, .dev, .ai 等后缀的可用性。
- [Internal Comms](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/internal-comms/) - 帮助编写内部通知、简报、FAQs 和项目状态报告。
- [Lead Research Assistant](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/lead-research-assistant/) - 通过分析产品与搜索目标公司，识别并评估高质量的潜在客户。

### 沟通与写作

- [article-extractor](https://github.com/michalparkola/tapestry-skills-for-claude-code/tree/main/article-extractor) - 提取网页文章的全文本及元数据。
- [brainstorming](https://github.com/obra/superpowers/tree/main/skills/brainstorming) - 通过结构化提问将粗略的想法转化为完整的设计方案。
- [Content Research Writer](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/content-research-writer/) - 通过调研、添加引用、改进开头等方式协助撰写高质量内容。
- [family-history-research](https://github.com/emaynard/claude-family-history-research-skill) - 在规划家族史和谱系研究项目时提供协助。
- [Meeting Insights Analyzer](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/meeting-insights-analyzer/) - 分析会议记录以揭示行为模式，如发言比例、语气偏好和领导风格。
- [NotebookLM Integration](https://github.com/PleasePrompto/notebooklm-skill) - 让 Claude Code 直接与 NotebookLM 对话，基于上传的文档获取精准答案。 _作者：[@PleasePrompto](https://github.com/PleasePrompto)_
- [Twitter Algorithm Optimizer](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/twitter-algorithm-optimizer/) - 基于 Twitter 开源算法洞察分析和优化推文以最大化触达，重写编辑推文提升互动。

### 创意与媒体

- [anydesign](https://github.com/uxKero/anydesign) - 分析任意图片、URL 或 Figma 文件，生成结构化 design.md（含设计系统、组件清单与重建说明），可移植到 v0、Lovable、Cursor 等 AI 建站工具。 _作者：[@uxKero](https://github.com/uxKero)_
- [Canvas Design](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/canvas-design/) - 使用设计哲学在 PNG 和 PDF 文档中创作精美的视觉艺术中心、海报。
- [imagen](https://github.com/sanjay3290/ai-skills/tree/main/skills/imagen) - 使用 Google Gemini 的图像生成 API 产生图标、插画与视觉资产。 _作者：[@sanjay3290](https://github.com/sanjay3290)_
- [Image Enhancer](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/image-enhancer/) - 提升截图质量，增强分辨率、锐度和清晰度。
- [Slack GIF Creator](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/slack-gif-creator/) - 创作专门为 Slack 优化的动画 GIF，带有大小校验功能。
- [Theme Factory](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/theme-factory/) - 为 artifacts 应用专业的主题，包含幻灯片、文档和 HTML 落地页。
- [Video Downloader](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/video-downloader/) - 从 YouTube 等平台下载视频用于离线查看或存档。
- [youtube-transcript](https://github.com/michalparkola/tapestry-skills-for-claude-code/tree/main/youtube-transcript) - 获取 YouTube 视频字幕并准备摘要。
- [swiftui-design-skill](https://github.com/wholiver/swiftui-design-skill) - SwiftUI 前端设计技能 — 反 AI Slop 六条铁律、设计方向顾问、品牌资产协议、五维评审，支持全部主流 AI 智能体平台。 _作者：[@wholiver](https://github.com/wholiver)_
- [Pixelbin-Media-Generation](https://github.com/anandpareek-hub/pixelbin-claude-skill) - 通过 85+ API 组合生成与编辑图片和视频，并构建视觉精美的网页。

### 生产力与组织

- [File Organizer](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/file-organizer/) - 通过理解语境智能组织文件，寻找重复项并建议更好的目录结构。
- [Invoice Organizer](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/invoice-organizer/) - 读取文件并提取信息，为税务筹备自动整理并命名发票与收据。
- [kaizen](https://github.com/NeoLabHQ/context-engineering-kit/tree/master/plugins/kaizen/skills/kaizen) - 基于日本“改善”哲学和精益生产方法论，应用持续改进的分析方法。
- [n8n-skills](https://github.com/haunchen/n8n-skills) - 使 AI 助手能够直接理解并操作 n8n 工作流。
- [Raffle Winner Picker](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/raffle-winner-picker/) - 从清单或表格中随机选择中奖者，使用加密安全的随机性。
- [solo-skills](https://github.com/rockscy/solo-skills) - 面向独立创始人与独立开发者的 7 个双语（EN+中文）技能：发布推文、客户邮件、决策框架、复盘，每个技能都包含明确的「何时不使用」章节。
- [Tailored Resume Generator](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/tailored-resume-generator/) - 分析职位描述，生成突出相关经验、技能与成就的定制简历，最大化面试机会。
- [ship-learn-next](https://github.com/michalparkola/tapestry-skills-for-claude-code/tree/main/ship-learn-next) - 根据反馈循环迭代构建或学习内容的技能。
- [tapestry](https://github.com/michalparkola/tapestry-skills-for-claude-code/tree/main/tapestry) - 将相关文档互联并总结为知识网络。

### 协作与项目管理

- [git-pushing](https://github.com/mhattingpete/claude-skills-marketplace/tree/main/engineering-workflow-plugin/skills/git-pushing) - 自动化 Git 操作和仓库库交互。
- [google-workspace-skills](https://github.com/sanjay3290/ai-skills/tree/main/skills) - Google Workspace 集成套件：Gmail、日历、Chat、Docs、Sheets、Slides 与 Drive，跨平台 OAuth。 _作者：[@sanjay3290](https://github.com/sanjay3290)_
- [mercury-mcp](https://www.teamoffsite.ai/proton/docs/skill) - Mercury（Proton）MCP 工具速查：给智能体队友发消息、管理线程、创建任务、跨协调智能体团队调度自动化。
- [outline](https://github.com/sanjay3290/ai-skills/tree/main/skills/outline) - 搜索、阅读、创建和管理 Outline wiki 实例中的文档（云端或自托管）。 _作者：[@sanjay3290](https://github.com/sanjay3290)_
- [review-implementing](https://github.com/mhattingpete/claude-skills-marketplace/tree/main/engineering-workflow-plugin/skills/review-implementing) - 评估代码实施方案是否符合规格说明。
- [test-fixing](https://github.com/mhattingpete/claude-skills-marketplace/tree/main/engineering-workflow-plugin/skills/test-fixing) - 检测失败的测试并提出补丁修复方案。

### 安全与系统

- [computer-forensics](https://github.com/mhattingpete/claude-skills-marketplace/tree/main/computer-forensics-skills/skills/computer-forensics) - 数字取证分析与调查技巧。
- [file-deletion](https://github.com/mhattingpete/claude-skills-marketplace/tree/main/computer-forensics-skills/skills/file-deletion) - 安全的文件删除与数据粉碎方法。
- [metadata-extraction](https://github.com/mhattingpete/claude-skills-marketplace/tree/main/computer-forensics-skills/skills/metadata-extraction) - 为取证目的提取并分析文件元数据。
- [threat-hunting-with-sigma-rules](https://github.com/jthack/threat-hunting-with-sigma-rules-skill) - 使用 Sigma 检测规则搜寻威胁并分析安全事件。 ---

### 辅助技术

- [ASD-AuDHD-PAI-Skills](https://github.com/emory/ASD-AuDHD-PAI-Skills) - 全新合集，首个技能 pda-reframing 可重构请求或决策，帮助谱系与 ADHD 中存在持续性需求回避、难以启动任务的人对齐任务。

### 应用自动化（Composio）

通过 Rube MCP (Composio) 为 78 个 SaaS 应用预构建的工作流技能。每个技能包含工具序列、参数指导、已知陷阱和快速参考表，全部使用从 Composio API 发现的真实工具 slug。

**CRM 与销售**

- [Close Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/close-automation/) - 自动化 Close：leads, contacts, opportunities, activities, and pipelines.。
- [HubSpot Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/hubspot-automation/) - 自动化 HubSpot：contacts, deals, companies, tickets, and email engagement.。
- [Pipedrive Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/pipedrive-automation/) - 自动化 Pipedrive：deals, contacts, organizations, activities, and pipelines.。
- [Salesforce Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/salesforce-automation/) - 自动化 Salesforce：objects, records, SOQL queries, and bulk operations.。
- [Zoho CRM Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/zoho-crm-automation/) - 自动化 Zoho CRM：leads, contacts, deals, accounts, and modules.。

**项目管理**

- [Asana Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/asana-automation/) - 自动化 Asana：tasks, projects, sections, assignments, and workspaces.。
- [Basecamp Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/basecamp-automation/) - 自动化 Basecamp：to-do lists, messages, people, groups, and projects.。
- [ClickUp Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/clickup-automation/) - 自动化 ClickUp：tasks, lists, spaces, goals, and time tracking.。
- [Jira Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/jira-automation/) - 自动化 Jira：issues, projects, boards, sprints, and JQL queries.。
- [Linear Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/linear-automation/) - 自动化 Linear：issues, projects, cycles, teams, and workflows.。
- [Monday Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/monday-automation/) - 自动化 Monday：boards, items, columns, groups, and workspaces.。
- [Notion Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/notion-automation/) - 自动化 Notion：pages, databases, blocks, comments, and search.。
- [Todoist Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/todoist-automation/) - 自动化 Todoist：tasks, projects, sections, labels, and filters.。
- [Trello Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/trello-automation/) - 自动化 Trello：boards, cards, lists, members, and checklists.。
- [Wrike Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/wrike-automation/) - 自动化 Wrike：tasks, folders, projects, comments, and workflows.。

**沟通**

- [Discord Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/discord-automation/) - 自动化 Discord：messages, channels, servers, roles, and reactions.。
- [Intercom Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/intercom-automation/) - 自动化 Intercom：conversations, contacts, companies, tickets, and articles.。
- [Microsoft Teams Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/microsoft-teams-automation/) - 自动化 Microsoft Teams：messages, channels, teams, chats, and meetings.。
- [Slack Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/slack-automation/) - 自动化 Slack：messages, channels, search, reactions, threads, and scheduling.。
- [Telegram Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/telegram-automation/) - 自动化 Telegram：messages, chats, media, groups, and bots.。
- [WhatsApp Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/whatsapp-automation/) - 自动化 WhatsApp：messages, media, templates, groups, and business profiles.。

**电子邮件**

- [Gmail Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/gmail-automation/) - 自动化 Gmail：send/reply, search, labels, drafts, and attachments.。
- [Outlook Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/outlook-automation/) - 自动化 Outlook：emails, folders, contacts, and calendar integration.。
- [Postmark Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/postmark-automation/) - 自动化 Postmark：transactional emails, templates, servers, and delivery stats.。
- [SendGrid Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/sendgrid-automation/) - 自动化 SendGrid：emails, templates, contacts, lists, and campaign stats.。

**代码与 DevOps**

- [Bitbucket Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/bitbucket-automation/) - 自动化 Bitbucket：repos, PRs, branches, issues, and workspaces.。
- [CircleCI Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/circleci-automation/) - 自动化 CircleCI：pipelines, workflows, jobs, and project configuration.。
- [Datadog Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/datadog-automation/) - 自动化 Datadog：monitors, dashboards, metrics, incidents, and alerts.。
- [GitHub Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/github-automation/) - 自动化 GitHub：issues, PRs, repos, branches, actions, and code search.。
- [GitLab Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/gitlab-automation/) - 自动化 GitLab：issues, MRs, projects, pipelines, and branches.。
- [PagerDuty Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/pagerduty-automation/) - 自动化 PagerDuty：incidents, services, schedules, escalation policies, and on-call.。
- [Render Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/render-automation/) - 自动化 Render：services, deploys, and project management.。
- [Sentry Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/sentry-automation/) - 自动化 Sentry：issues, events, projects, releases, and alerts.。
- [Supabase Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/supabase-automation/) - 自动化 Supabase：SQL queries, table schemas, edge functions, and storage.。
- [Vercel Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/vercel-automation/) - 自动化 Vercel：deployments, projects, domains, environment variables, and logs.。

**存储与文件**

- [Box Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/box-automation/) - 自动化 Box：files, folders, search, sharing, collaborations, and sign requests.。
- [Dropbox Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/dropbox-automation/) - 自动化 Dropbox：files, folders, search, sharing, and batch operations.。
- [Google Drive Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/google-drive-automation/) - 自动化 Google Drive：upload, download, search, share, and organize files.。
- [OneDrive Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/one-drive-automation/) - 自动化 OneDrive：files, folders, search, sharing, permissions, and versioning.。

**电子表格与数据库**

- [Airtable Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/airtable-automation/) - 自动化 Airtable：records, tables, bases, views, and field management.。
- [Coda Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/coda-automation/) - 自动化 Coda：docs, tables, rows, formulas, and automations.。
- [Google Sheets Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/googlesheets-automation/) - 自动化 Google Sheets：read/write cells, formatting, formulas, and batch operations.。

**日历与日程**

- [Cal.com Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/cal-com-automation/) - 自动化 Cal.com：event types, bookings, availability, and scheduling.。
- [Calendly Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/calendly-automation/) - 自动化 Calendly：events, invitees, event types, scheduling links, and availability.。
- [Google Calendar Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/google-calendar-automation/) - 自动化 Google Calendar：events, attendees, free/busy, and recurring schedules.。
- [Outlook Calendar Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/outlook-calendar-automation/) - 自动化 Outlook Calendar：events, attendees, reminders, and recurring schedules.。

**社交媒体**

- [Instagram Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/instagram-automation/) - 自动化 Instagram：posts, stories, comments, media, and business insights.。
- [LinkedIn Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/linkedin-automation/) - 自动化 LinkedIn：posts, profiles, companies, images, and comments.。
- [Reddit Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/reddit-automation/) - 自动化 Reddit：posts, comments, subreddits, voting, and moderation.。
- [TikTok Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/tiktok-automation/) - 自动化 TikTok：video uploads, queries, and creator management.。
- [Twitter Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/twitter-automation/) - 自动化 Twitter：tweets, search, users, lists, and engagement.。
- [YouTube Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/youtube-automation/) - 自动化 YouTube：videos, channels, playlists, comments, and subscriptions.。

**营销与邮件营销**

- [ActiveCampaign Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/activecampaign-automation/) - 自动化 ActiveCampaign：contacts, deals, campaigns, lists, and automations.。
- [Brevo Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/brevo-automation/) - 自动化 Brevo：contacts, email campaigns, transactional emails, and lists.。
- [ConvertKit Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/convertkit-automation/) - 自动化 ConvertKit：subscribers, tags, sequences, broadcasts, and forms.。
- [Klaviyo Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/klaviyo-automation/) - 自动化 Klaviyo：profiles, lists, segments, campaigns, and events.。
- [Mailchimp Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/mailchimp-automation/) - 自动化 Mailchimp：audiences, campaigns, templates, segments, and reports.。

**支持与客服**

- [Freshdesk Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/freshdesk-automation/) - 自动化 Freshdesk：tickets, contacts, agents, groups, and canned responses.。
- [Freshservice Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/freshservice-automation/) - 自动化 Freshservice：tickets, assets, changes, problems, and service catalog.。
- [Help Scout Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/helpdesk-automation/) - 自动化 Help Scout：conversations, customers, mailboxes, and tags.。
- [Zendesk Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/zendesk-automation/) - 自动化 Zendesk：tickets, users, organizations, search, and macros.。

**电商与支付**

- [Shopify Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/shopify-automation/) - 自动化 Shopify：products, orders, customers, inventory, and GraphQL queries.。
- [Square Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/square-automation/) - 自动化 Square：payments, customers, catalog, orders, and locations.。
- [Stripe Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/stripe-automation/) - 自动化 Stripe：charges, customers, products, subscriptions, and refunds.。

**设计与协作**

- [Canva Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/canva-automation/) - 自动化 Canva：designs, templates, assets, folders, and brand kits.。
- [Confluence Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/confluence-automation/) - 自动化 Confluence：pages, spaces, search, CQL, labels, and versions.。
- [DocuSign Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/docusign-automation/) - 自动化 DocuSign：envelopes, templates, signing, and document management.。
- [Figma Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/figma-automation/) - 自动化 Figma：files, components, comments, projects, and team management.。
- [Miro Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/miro-automation/) - 自动化 Miro：boards, sticky notes, shapes, connectors, and items.。
- [Webflow Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/webflow-automation/) - 自动化 Webflow：CMS collections, items, sites, publishing, and assets.。

**分析与数据**

- [Amplitude Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/amplitude-automation/) - 自动化 Amplitude：events, cohorts, user properties, and analytics queries.。
- [Google Analytics Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/google-analytics-automation/) - 自动化 Google Analytics：reports, dimensions, metrics, and property management.。
- [Mixpanel Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/mixpanel-automation/) - 自动化 Mixpanel：events, funnels, cohorts, annotations, and JQL queries.。
- [PostHog Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/posthog-automation/) - 自动化 PostHog：events, persons, feature flags, insights, and annotations.。
- [Segment Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/segment-automation/) - 自动化 Segment：sources, destinations, tracking, and warehouse connections.。

**人事**

- [BambooHR Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/bamboohr-automation/) - 自动化 BambooHR：employees, time off, reports, and directory management.。

**自动化平台**

- [Make Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/make-automation/) - 自动化 Make：scenarios, connections, and execution management.。

**会议**

- [Zoom Automation](https://github.com/ComposioHQ/awesome-claude-skills/tree/99e2a29515451cce8ed324b551a78864a70c27d4/zoom-automation/) - 自动化 Zoom：meetings, recordings, participants, webinars, and reports.。

---

## 快速开始

### 在 Claude.ai 中使用技能

1. 在聊天界面中点击技能图标 (🧩)。
2. 从市场添加技能或上传自定义技能。
3. Claude 会根据您的任务自动激活相关技能。

### 在 Claude Code 中使用技能

1. 将技能文件夹放入 `~/.config/claude-code/skills/`：
   ```bash
   mkdir -p ~/.config/claude-code/skills/
   cp -r skill-name ~/.config/claude-code/skills/
   ```
2. 验证技能元数据：
   ```bash
   head ~/.config/claude-code/skills/skill-name/SKILL.md
   ```
3. 启动 Claude Code：
   ```bash
   claude
   ```
4. 技能将自动加载，并在相关时激活。

### 通过 API 使用技能

使用 Claude Skills API 程控加载并管理技能：

```python
import anthropic

client = anthropic.Anthropic(api_key="your-api-key")

response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    skills=["skill-id-here"],
    messages=[{"role": "user", "content": "Your prompt"}]
)
```

详情请参阅 [Skills API 文档](https://docs.claude.com/en/api/skills-guide)。

---

## 如何创建技能

### 技能结构

每个技能是一个包含 `SKILL.md` 文件（带有 YAML 前置数据）的文件夹：

```
skill-name/
├── SKILL.md          # 必选：技能指令和元数据
├── scripts/          # 可选：辅助脚本
├── templates/        # 可选：文档模板
└── resources/        # 可选：参考文件
```

### 技能最佳实践

- 专注于具体的、可重复的任务。
- 包含清晰的示例和边缘情况处理。
- 撰写针对 Claude 的指令，而非面向终端用户。
- 在 Claude.ai、Claude Code 和 API 上进行测试。
- 记录先决条件和依赖项。
- 包含错误处理指南。

---

## 如何贡献

我们欢迎各位的贡献！请阅读上游的[贡献指南](https://github.com/ComposioHQ/awesome-claude-skills/blob/master/CONTRIBUTING.md)了解详情：

1. 确保您的技能基于真实的用例。
2. 检查现有技能中是否有重复项。
3. 遵循技能结构模板。
4. 在各平台上测试您的技能。
5. 提交带有清晰文档的 Pull Request。

---

## 相关资源

- [Claude Skills 概览](https://www.anthropic.com/news/skills) - 官方公告与特性
- [技能用户指南](https://support.claude.com/en/articles/12512180-using-skills-in-claude) - 如何使用技能
- [创建自定义技能](https://support.claude.com/en/articles/12512198-creating-custom-skills) - 技能开发指南
- [Skills API 文档](https://docs.claude.com/en/api/skills-guide) - API 集成指南
- [Agent Skills 博客文章](https://anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) - 工程深度解析
- [Anthropic Skills 仓库](https://github.com/anthropics/skills) - 官方示例技能
- [Claude 社区](https://community.anthropic.com) - 与其他用户讨论技能
- [技能市场](https://claude.ai/marketplace) - 发现并分享技能

---

## 本地开发

本站使用 [Vite+](https://viteplus.dev)（`vite-plus`，本地命令 `vp`）与 pnpm 最新版构建，技能数据存放在 `src/data/skills.json`，页面由 `src/main.ts` 渲染。

```bash
corepack enable pnpm   # 启用 package.json 中声明的 pnpm 版本
pnpm install           # 按 pnpm-lock.yaml 安装锁定版本
pnpm dev               # 本地开发（vp dev）
pnpm build             # 生产构建到 dist/
pnpm preview           # 预览构建结果
```

跟随上游更新时，同步 `src/data/skills.json` 与本 README 的技能清单即可，页面会自动渲染。

---

## 许可证

本项目基于 Apache License 2.0 许可证（与上游一致）。

各独立技能可能拥有不同的许可证 —— 请检查各技能文件夹中的许可信息。

---

**注**：Claude 技能可运行于 Claude.ai、Claude Code 以及 Claude API。一旦创建，技能可在所有平台间无缝移植。
