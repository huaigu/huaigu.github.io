import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const distHtmlPath = path.join(root, 'dist', 'app.html');
const distAssetsPath = path.join(root, 'dist', 'assets', 'app');
const targetAssetsPath = path.join(root, 'assets', 'app');
const targetIndexPath = path.join(root, 'index.html');
const reposJsonPath = path.join(root, 'assets', 'portfolio', 'repos.json');
const articlesMetaPath = path.join(root, 'src', 'data', 'articles.generated.json');

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

async function main() {
  let html = await readFile(distHtmlPath, 'utf8');
  const reposRaw = await readFile(reposJsonPath, 'utf8');
  const reposData = JSON.parse(reposRaw);
  const embeddedRepos = JSON.stringify(reposData).replace(/</g, '\\u003c');

  // Inject static writing list between markers for SEO, no-JS, and build-articles --check parity.
  let writingBlock = '<!-- writing:start -->\n<!-- writing:end -->';
  try {
    const articles = JSON.parse(await readFile(articlesMetaPath, 'utf8'));
    const listItems = articles
      .slice(0, 3)
      .map(
        (article) =>
          `<li><time datetime="${escapeHtml(article.date)}">${escapeHtml(article.date.replaceAll('-', '.'))}</time> — <a href="/writing/${escapeHtml(article.slug)}/">${escapeHtml(article.title)}</a></li>`,
      )
      .join('\n');
    writingBlock = `<!-- writing:start -->\n<ul class="noscript-writing-list">\n${listItems}\n</ul>\n<!-- writing:end -->`;
  } catch {
    // Keep empty markers if catalog hasn't been built yet.
  }

  const writingMarkerRe = /<!-- writing:start -->[\s\S]*?<!-- writing:end -->/;
  if (writingMarkerRe.test(html)) {
    html = html.replace(writingMarkerRe, writingBlock);
  }

  const repoScript = `<script type="application/json" id="repo-data">${embeddedRepos}</script>\n</body>`;
  if (!html.includes('</body>')) {
    throw new Error('dist/app.html is missing </body>');
  }
  html = html.replace('</body>', () => repoScript);

  await rm(targetAssetsPath, { recursive: true, force: true });
  await mkdir(targetAssetsPath, { recursive: true });
  await cp(distAssetsPath, targetAssetsPath, { recursive: true });
  await writeFile(targetIndexPath, html, 'utf8');

  console.log(`Synced Vite bundle to index.html and assets/app/ (${reposData.public_repo_count} embedded repos).`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
