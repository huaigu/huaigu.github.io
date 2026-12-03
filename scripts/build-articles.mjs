import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Marked } from 'marked';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
const site = 'https://huaigu.github.io';
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const arrow = direction => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${direction === 'left' ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const hrefSafe = value => {
  if (/[\u0000-\u0020\u007f]/u.test(value)) return false;
  try { return ['https:', 'http:', 'mailto:'].includes(new URL(value, site).protocol); }
  catch { return false; }
};
const sourceUrl = article => `https://github.com/huaigu/huaigu.github.io/blob/master/articles/${article.source}`;
const route = article => `/writing/${article.slug}/`;
const readTime = text => {
  const chinese = (text.match(/[\p{Script=Han}]/gu) || []).length;
  const words = (text.replace(/[\p{Script=Han}]/gu, '').match(/[\p{L}\p{N}]+/gu) || []).length;
  return Math.max(1, Math.ceil(chinese / 350 + words / 220));
};
const catalog = JSON.parse(await readFile(path.join(root, 'articles/catalog.json'), 'utf8'));
if (!Array.isArray(catalog) || !catalog.length) throw new Error('Add at least one article to articles/catalog.json.');
const seen = new Set();
for (const article of catalog) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) || seen.has(article.slug)) throw new Error(`Invalid or duplicate article slug: ${article.slug}`);
  if (!/^[a-z0-9][a-z0-9-]*\.md$/.test(article.source)) throw new Error(`Invalid article source: ${article.source}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(article.date) || new Date(article.date).toISOString().slice(0, 10) !== article.date) throw new Error(`Invalid article date: ${article.date}`);
  for (const field of ['title', 'summary', 'language', 'category', 'categoryEn']) {
    if (typeof article[field] !== 'string' || !article[field].trim()) throw new Error(`Missing ${field}: ${article.slug}`);
  }
  if (!['zh-CN', 'en'].includes(article.language)) throw new Error(`Unsupported article language: ${article.language}`);
  seen.add(article.slug);
  article.markdown = await readFile(path.join(root, 'articles', article.source), 'utf8');
  article.minutes = readTime(article.markdown);
}
catalog.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

function prismMark() {
  return `<span class="brand-prism" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13.5" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4 2 4" class="brand-prism__orbit"/><polygon points="16,3.8 26.6,9.9 26.6,22.1 16,28.2 5.4,22.1 5.4,9.9" fill="#5eead4"/><polygon points="16,3.8 26.6,9.9 16,16" fill="rgba(255,255,255,0.46)"/><polygon points="5.4,9.9 16,3.8 16,16" fill="rgba(255,255,255,0.18)"/><polygon points="16,16 26.6,9.9 26.6,22.1 16,28.2" fill="rgba(10,15,28,0.28)"/><path d="M12.2 10.6v10.8M12.2 15.8h4.9c1.45 0 2.4.95 2.4 2.4v3.2" stroke="#040810" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20.4" cy="11.4" r="1.55" fill="#ffffff"/></svg></span>`;
}
function header() {
  return `<a class="skip-link" href="#main" data-zh="跳到正文">Skip to content</a>
<div class="site-header-wrap"><header class="site-header wrap" role="banner"><div class="hdr-pod hdr-pod--brand"><a class="brand" href="/" aria-label="huaigu, home" data-zh-label="huaigu，首页">${prismMark()}<span class="brand-stack"><span class="brand-top"><strong>huaigu</strong><span class="brand-slash">/</span><span class="brand-name">Alex Wang</span></span><span class="brand-telemetry"><i class="brand-beacon" aria-hidden="true"></i><span data-zh="03 · 写作与研究">03 · WRITING</span></span></span></a></div><div class="hdr-bridge" aria-hidden="true"><span>+</span><i></i><span>+</span></div><nav class="hdr-pod hdr-pod--nav" aria-label="Main navigation" data-zh-label="主导航"><a href="/#work"><span class="nav-idx" aria-hidden="true">01</span><span data-zh="作品">Work</span></a><a href="/writing/" aria-current="page"><span class="nav-idx" aria-hidden="true">02</span><span data-zh="文章">Writing</span></a><a href="/#about"><span class="nav-idx" aria-hidden="true">03</span><span data-zh="关于我">About</span></a><a href="/#repositories"><span class="nav-idx" aria-hidden="true">04</span><span data-zh="仓库">Repos</span></a></nav><div class="hdr-bridge" aria-hidden="true"><span>+</span><i></i><span>+</span></div><div class="hdr-pod hdr-pod--actions"><div class="language-switch" role="group" aria-label="Language" data-zh-label="语言" hidden><button type="button" data-language="en" lang="en" aria-pressed="true" aria-label="Switch to English" data-zh-label="切换至英文">EN</button><button type="button" data-language="zh" lang="zh-CN" aria-pressed="false" aria-label="Switch to Chinese" data-zh-label="切换至中文">中文</button></div><a class="nav-github" href="https://github.com/huaigu" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span aria-hidden="true">↗</span></a></div></header></div>`;
}
function footer() {
  return `<footer class="site-footer wrap"><a class="brand" href="/">huaigu<span class="brand-slash">/</span>Alex Wang</a><span data-zh="因好奇而创造，在开源中分享。">Built with curiosity. Shared in the open.</span><a href="#top" data-zh="回到顶部 ↑">Back to top ↑</a></footer>`;
}
function shell({ title, titleZh = title, description, canonical, kind = 'website', body, pageClass, article }) {
  return `<!doctype html>
<!-- Generated by scripts/build-articles.mjs. Edit the Markdown source and catalog, then rebuild. -->
<html lang="en" data-theme="obsidian"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#05070b"><meta name="color-scheme" content="dark">
<title data-zh="${escape(titleZh)}">${escape(title)}</title>
<meta name="description" content="${escape(description)}"><link rel="canonical" href="${escape(canonical)}">
<meta property="og:type" content="${kind}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${escape(canonical)}">${article ? `
<meta property="article:published_time" content="${article.date}"><meta name="author" content="Alex Wang">` : ''}
<link rel="icon" href="/assets/portfolio/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/portfolio/writing-obsidian.css">
<script src="/assets/portfolio/i18n.js" defer></script>${article ? '<script src="/assets/portfolio/writing.js" defer></script>' : ''}
</head><body class="writing-page ${pageClass}" data-writing-page id="top">
${header()}
${body}
${footer()}
</body></html>
`;
}
function card(article, level = 2) {
  return `<li class="writing-entry"><div class="writing-date"><time datetime="${article.date}">${article.date.replaceAll('-', '.')}</time></div><div><h${level} lang="${article.language}"><a href="${route(article)}">${escape(article.title)}</a></h${level}><p class="writing-summary" lang="${article.language}">${escape(article.summary)}</p><div class="writing-meta"><span data-zh="${escape(article.category)}">${escape(article.categoryEn)}</span><span data-zh="约 ${article.minutes} 分钟">${article.minutes} min read</span><span data-zh="${article.language === 'zh-CN' ? '中文原文' : '英文原文'}">${article.language === 'zh-CN' ? 'In Chinese' : 'In English'}</span></div></div><span class="writing-arrow" aria-hidden="true">${arrow('right')}</span></li>`;
}

const outputs = new Map();
for (const article of catalog) {
  const headings = [];
  const ids = new Map();
  const marked = new Marked({ gfm: true, breaks: false });
  marked.use({ renderer: {
    html({ text }) { return escape(text); },
    heading({ tokens, depth, text }) {
      if (depth === 1) throw new Error(`Only the article title may use H1: ${article.slug}`);
      const label = text.replace(/[*_`]/g, '');
      const base = label.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 100) || 'section';
      const count = (ids.get(base) || 0) + 1;
      ids.set(base, count);
      const id = count === 1 ? base : `${base}-${count}`;
      if (depth === 2) headings.push({ id, label });
      return `<h${depth} id="${escape(id)}"><a href="#${escape(id)}">${this.parser.parseInline(tokens)}</a></h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const label = this.parser.parseInline(tokens);
      if (!hrefSafe(href)) return label;
      return `<a href="${escape(href)}"${title ? ` title="${escape(title)}"` : ''}>${label}</a>`;
    },
    image({ href, title, text }) {
      if (!hrefSafe(href)) return escape(text);
      const videoMatch = href.match(/\.(mp4|webm)(?:[?#].*)?$/i);
      if (videoMatch) {
        const mime = `video/${videoMatch[1].toLowerCase()}`;
        const caption = title || text;
        return `<figure class="post-video"><video controls preload="metadata" playsinline><source src="${escape(href)}" type="${mime}"><a href="${escape(href)}">${escape(caption || 'Watch video')}</a></video>${caption ? `<figcaption>${escape(caption)}</figcaption>` : ''}</figure>`;
      }
      return `<img src="${escape(href)}" alt="${escape(text)}" loading="lazy"${title ? ` title="${escape(title)}"` : ''}>`;
    },
  } });
  const tokens = marked.lexer(article.markdown);
  if (tokens[0]?.type !== 'heading' || tokens[0].depth !== 1 || tokens[0].text !== article.title) throw new Error(`Catalog title must match the first Markdown H1: ${article.slug}`);
  tokens.shift();
  let content = marked.parser(tokens);
  content = content.replace(/<p>(<figure class="post-video">[\s\S]*?<\/figure>)<\/p>/g, '$1');
  content = content.replace(/<table>([\s\S]*?)<\/table>/g, (_, inner) => {
    const firstRow = inner.match(/<tr>([\s\S]*?)<\/tr>/)?.[1] || '';
    const wide = (firstRow.match(/<th(?:\s|>)/g) || []).length > 4;
    const table = `<table${wide ? ' class="comparison-table"' : ''}>${inner.replace(/<th(?=[ >])/g, '<th scope="col"')}</table>`;
    return `<div class="table-scroll" role="region" aria-label="表格，可横向滚动" tabindex="0">${table}</div>${wide ? '<p class="table-hint">横向滚动查看完整对比表。</p>' : ''}`;
  });
  const toc = headings.map(item => `<li><a class="toc-link" href="#${escape(item.id)}">${escape(item.label)}</a></li>`).join('');
  const body = `<div class="article-progress" aria-hidden="true"></div>
<main id="main"><div class="post-header"><div class="post-heading wrap"><a class="back-link" href="/writing/">${arrow('left')}<span data-zh="全部文章">All writing</span></a><h1 class="post-title" lang="${article.language}">${escape(article.title)}</h1><p class="post-dek" lang="${article.language}">${escape(article.summary)}</p><div class="post-meta"><span>Alex Wang / huaigu</span><time datetime="${article.date}">${article.date.replaceAll('-', '.')}</time><span data-zh="约 ${article.minutes} 分钟">${article.minutes} min read</span><span data-zh="文章原文：${article.language === 'zh-CN' ? '中文' : '英文'}">Original: ${article.language === 'zh-CN' ? 'Chinese' : 'English'}</span><a class="post-source" href="${sourceUrl(article)}" target="_blank" rel="noopener noreferrer"><span data-zh="查看 Markdown">View Markdown</span>${arrow('right')}</a></div></div></div>
<div class="wrap reading-layout"><aside class="post-toc"><nav aria-label="On this page" data-zh-label="本文目录"><details class="toc-details" open><summary data-zh="本文目录">On this page</summary><ol class="toc-links" lang="${article.language}">${toc}</ol></details></nav></aside><article class="post-body" lang="${article.language}" aria-label="${escape(article.title)}">${content}<div class="post-bottom"><a href="/writing/" data-zh="返回文章列表">Back to all writing</a><a href="${sourceUrl(article)}" target="_blank" rel="noopener noreferrer" data-zh="在 GitHub 查看原文">Read the source on GitHub</a></div></article></div></main>`;
  outputs.set(`writing/${article.slug}/index.html`, shell({ title: `${article.title} · huaigu`, description: article.summary, canonical: `${site}${route(article)}`, kind: 'article', body, pageClass: 'post-page', article }));
}

outputs.set('writing/index.html', shell({
  title: 'Writing · Alex Wang / huaigu', titleZh: '文章 · Alex Wang / huaigu',
  description: 'Notes on AI, agents, and engineering by Alex Wang / huaigu. 关于 AI、智能体和工程实践的思考。',
  canonical: `${site}/writing/`, pageClass: 'writing-index-page',
  body: `<main class="writing-index wrap" id="main"><a class="back-link" href="/">${arrow('left')}<span data-zh="返回首页">Back home</span></a><h1 class="writing-index-title" data-zh="写下来的&lt;br&gt;&lt;em&gt;想法与实践。&lt;/em&gt;" data-i18n-html>Thinking,<br><em>in public.</em></h1><p class="writing-index-intro" data-zh="关于 AI、智能体，以及开发实践的思考。">Notes on AI, agents, and the way we build.</p><ol class="writing-list">${catalog.map(article => card(article, 2)).join('\n')}</ol></main>`,
}));

// Also emit JSON metadata consumed by the React ThreeUI homepage.
const generatedMetadata = catalog.map(({ markdown: _md, ...rest }) => rest);
outputs.set('src/data/articles.generated.json', `${JSON.stringify(generatedMetadata, null, 2)}\n`);

// Sync static noscript/SEO markers inside index.html when present.
const home = await readFile(path.join(root, 'index.html'), 'utf8');
const start = '<!-- writing:start -->';
const end = '<!-- writing:end -->';
if (home.includes(start) && home.includes(end)) {
  const listItems = catalog
    .slice(0, 3)
    .map(
      (article) =>
        `<li><time datetime="${escape(article.date)}">${escape(article.date.replaceAll('-', '.'))}</time> — <a href="${route(article)}">${escape(article.title)}</a></li>`,
    )
    .join('\n');
  const section = `${start}\n<ul class="noscript-writing-list">\n${listItems}\n</ul>\n${end}`;
  outputs.set('index.html', home.slice(0, home.indexOf(start)) + section + home.slice(home.indexOf(end) + end.length));
}

const changed = [];
for (const [filename, output] of outputs) {
  const fullPath = path.join(root, filename);
  const before = await readFile(fullPath, 'utf8').catch(error => { if (error.code === 'ENOENT') return null; throw error; });
  if (before === output) continue;
  changed.push(filename);
  if (!check) { await mkdir(path.dirname(fullPath), { recursive: true }); await writeFile(fullPath, output); }
}
if (check && changed.length) throw new Error(`Regenerate articles with npm run build:articles: ${changed.join(', ')}`);
console.log(`${check ? 'Checked' : 'Built'} ${catalog.length} article(s); ${changed.length} ${check ? 'stale' : 'updated'} file(s).`);
