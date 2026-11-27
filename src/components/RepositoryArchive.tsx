import { useEffect, useMemo, useRef, useState } from 'react';
import { REPO_CATEGORIES, t } from '../data/content';
import type { Lang, RepoItem, RepoSnapshot } from '../data/types';

interface RepositoryArchiveProps {
  lang: Lang;
  snapshot: RepoSnapshot | null;
  loadError: boolean;
}

const PAGE_SIZE = 12;

function normalizeText(value: string | null | undefined): string {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function verifiedGithubUrl(repo: RepoItem): string | null {
  try {
    const url = new URL(repo.html_url);
    return url.protocol === 'https:' &&
      url.hostname === 'github.com' &&
      url.pathname.toLowerCase() === `/huaigu/${repo.name}`.toLowerCase() &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function RepositoryArchive({ lang, snapshot, loadError }: RepositoryArchiveProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<'all' | 'owned' | 'forks'>('all');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'updated' | 'stars' | 'name'>('updated');
  const [category, setCategory] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);

  // `/` shortcut focuses the archive search bar
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      const active = document.activeElement;
      if (
        active &&
        (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')
      ) {
        return;
      }
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const repositories = useMemo(() => {
    if (!snapshot?.repositories) return [];
    return snapshot.repositories
      .map((repo) => {
        const safeUrl = verifiedGithubUrl(repo);
        if (!safeUrl || repo.visibility !== 'public') return null;
        return {
          ...repo,
          html_url: safeUrl,
          _search: normalizeText([repo.name, repo.description, repo.language, ...(repo.topics || [])].join(' ')),
          _ts: Date.parse(repo.updated_at) || 0,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [snapshot]);

  const languageOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repositories) {
      const name = repo.language || 'Unspecified';
      counts.set(name, (counts.get(name) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [repositories]);

  const filtered = useMemo(() => {
    const terms = normalizeText(query).trim().split(/\s+/).filter(Boolean);
    const list = repositories.filter((repo) => {
      if (kind === 'owned' && repo.fork) return false;
      if (kind === 'forks' && !repo.fork) return false;
      if (languageFilter !== 'all' && (repo.language || 'Unspecified') !== languageFilter) return false;
      if (category !== 'all' && !repo.categories?.includes(category)) return false;
      return terms.every((term) => repo._search.includes(term));
    });

    list.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count || b._ts - a._ts || a.name.localeCompare(b.name);
      return b._ts - a._ts || a.name.localeCompare(b.name);
    });
    return list;
  }, [repositories, query, kind, languageFilter, category, sortBy]);

  const dateLocale = lang === 'zh' ? 'zh-CN' : 'en-US';
  const snapshotLabel = useMemo(() => {
    if (!snapshot?.fetched_at || !Number.isFinite(Date.parse(snapshot.fetched_at))) return '';
    const formatted = new Intl.DateTimeFormat(dateLocale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(snapshot.fetched_at));
    return `${lang === 'zh' ? '数据快照 · ' : 'Snapshot · '}${formatted}`;
  }, [snapshot, dateLocale, lang]);

  const resetFilters = () => {
    setQuery('');
    setKind('all');
    setLanguageFilter('all');
    setSortBy('updated');
    setCategory('all');
    setVisible(PAGE_SIZE);
  };

  const remaining = Math.min(PAGE_SIZE, Math.max(0, filtered.length - visible));

  return (
    <section className="section-block wrap" id="repositories" aria-labelledby="repositories-title">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">
            {lang === 'zh' ? '05 / 公开的探索记录' : '05 / THE OPEN NOTEBOOK'}
          </p>
          <h2 id="repositories-title" className="section-title">
            {lang === 'zh' ? (
              <>
                全部
                <br />
                <span className="muted">项目与探索。</span>
              </>
            ) : (
              <>
                The whole
                <br />
                <span className="muted">collection.</span>
              </>
            )}
            <sup className="repo-total-sup">{repositories.length || 194}</sup>
          </h2>
        </div>

        <p className="section-aside">
          {lang === 'zh' ? (
            <>
              项目、原型、工具与 Fork。
              <br />
              所有公开仓库，都在这里。
            </>
          ) : (
            <>
              Projects, prototypes, tools, and forks.
              <br />
              Every public repository, in one place.
            </>
          )}
          {snapshotLabel ? (
            <>
              <br />
              <span className="snapshot-note">{snapshotLabel}</span>
            </>
          ) : null}
        </p>
      </div>

      {/* Command-bar style search & filter controls */}
      <div className="archive-toolbar">
        <label className="search-box" htmlFor="repo-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span className="sr-only">{lang === 'zh' ? '搜索全部仓库' : 'Search all repositories'}</span>
          <input
            ref={searchRef}
            id="repo-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder={lang === 'zh' ? '搜索项目、语言或想法…' : 'Find a project, language, or idea…'}
            autoComplete="off"
          />
          <kbd aria-hidden="true">/</kbd>
        </label>

        <div className="filter-select">
          <label htmlFor="repo-kind">{lang === 'zh' ? '类型' : 'Type'}</label>
          <select
            id="repo-kind"
            value={kind}
            onChange={(e) => {
              setKind(e.target.value as 'all' | 'owned' | 'forks');
              setVisible(PAGE_SIZE);
            }}
          >
            <option value="all">{lang === 'zh' ? '全部仓库' : 'All repositories'}</option>
            <option value="owned">{lang === 'zh' ? '非 Fork 仓库' : 'Source repos'}</option>
            <option value="forks">{lang === 'zh' ? 'Fork 仓库' : 'Forks'}</option>
          </select>
        </div>

        <div className="filter-select">
          <label htmlFor="repo-language">{lang === 'zh' ? '编程语言' : 'Language'}</label>
          <select
            id="repo-language"
            value={languageFilter}
            onChange={(e) => {
              setLanguageFilter(e.target.value);
              setVisible(PAGE_SIZE);
            }}
          >
            <option value="all">{lang === 'zh' ? '全部语言' : 'All languages'}</option>
            {languageOptions.map(([name, count]) => (
              <option key={name} value={name}>
                {name === 'Unspecified' ? (lang === 'zh' ? '未标注' : 'Unspecified') : name} ({count})
              </option>
            ))}
          </select>
        </div>

        <div className="filter-select">
          <label htmlFor="repo-sort">{lang === 'zh' ? '排序' : 'Sort by'}</label>
          <select
            id="repo-sort"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as 'updated' | 'stars' | 'name');
              setVisible(PAGE_SIZE);
            }}
          >
            <option value="updated">{lang === 'zh' ? '最近更新' : 'Recently updated'}</option>
            <option value="stars">{lang === 'zh' ? 'Star 最多' : 'Most starred'}</option>
            <option value="name">{lang === 'zh' ? '名称 A–Z' : 'Name A–Z'}</option>
          </select>
        </div>
      </div>

      <div className="archive-subbar">
        <div
          className="category-pills"
          role="group"
          aria-label={lang === 'zh' ? '按主题筛选' : 'Filter by topic'}
        >
          {REPO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="category-pill"
              aria-pressed={category === cat.id}
              onClick={() => {
                setCategory(cat.id);
                setVisible(PAGE_SIZE);
              }}
            >
              {t(cat.label, lang)}
            </button>
          ))}
        </div>

        <button type="button" className="reset-btn" onClick={resetFilters}>
          {lang === 'zh' ? '重置筛选 ↺' : 'Reset filters ↺'}
        </button>
      </div>

      <p className="archive-count" role="status" aria-live="polite">
        {loadError
          ? lang === 'zh'
            ? '仓库列表暂不可用'
            : 'Archive unavailable'
          : lang === 'zh'
            ? `已显示 ${Math.min(visible, filtered.length)} 个仓库，共 ${filtered.length} 个`
            : `Showing ${Math.min(visible, filtered.length)} of ${filtered.length} ${filtered.length === 1 ? 'repository' : 'repositories'}`}
      </p>

      <div className="repo-grid">
        {loadError ? (
          <div className="repo-empty">
            <p>
              {lang === 'zh'
                ? '仓库列表暂时无法加载。可前往 GitHub 查看全部公开仓库。'
                : 'The repository archive could not load. Browse all public repositories on GitHub.'}
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="repo-empty">
            <h3>{lang === 'zh' ? '没有找到匹配的仓库。' : 'No repositories found.'}</h3>
            <p>{lang === 'zh' ? '换个关键词试试，或重置筛选条件。' : 'Try a different search or reset the filters.'}</p>
          </div>
        ) : (
          filtered.slice(0, visible).map((repo) => {
            const updatedLabel = repo._ts
              ? new Intl.DateTimeFormat(dateLocale, {
                  month: 'short',
                  year: 'numeric',
                  timeZone: 'UTC',
                }).format(new Date(repo.updated_at))
              : '';
            return (
              <article key={repo.id} className="repo-card">
                <div className="repo-card__top">
                  <span className={`repo-pill ${repo.fork ? '' : 'is-source'}`}>
                    {repo.fork ? (lang === 'zh' ? 'Fork 仓库' : 'Fork') : lang === 'zh' ? '非 Fork' : 'Source'}
                  </span>
                  {repo.archived ? (
                    <span className="repo-pill is-archived">{lang === 'zh' ? '已归档' : 'Archived'}</span>
                  ) : null}
                </div>

                <h3 className="repo-card__title">
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                    <span>{repo.name}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </h3>

                <p className="repo-card__desc">
                  {repo.description?.trim() ||
                    (lang === 'zh'
                      ? '公开仓库，可前往 GitHub 查看代码。'
                      : 'Public repository. Explore the code on GitHub.')}
                </p>

                <div className="repo-card__meta">
                  <span className="repo-lang">
                    {repo.language || (lang === 'zh' ? '未标注语言' : 'No language listed')}
                  </span>
                  <span>☆ {(repo.stargazers_count || 0).toLocaleString(dateLocale)}</span>
                  {updatedLabel ? (
                    <time className="repo-updated" dateTime={repo.updated_at}>
                      {updatedLabel}
                    </time>
                  ) : null}
                </div>
              </article>
            );
          })
        )}
      </div>

      <div className="archive-footer">
        <p>
          {lang === 'zh' ? (
            <>
              “非 Fork 仓库”表示 GitHub 没有将它标记为 Fork。
              <br />
              Fork 项目的代码中保留了上游项目的来源信息。
            </>
          ) : (
            <>
              “Source repo” means it isn&apos;t marked as a fork on GitHub.
              <br />
              Forks are credited to their upstream projects in the code.
            </>
          )}
        </p>

        {visible < filtered.length ? (
          <button
            type="button"
            className="glass-cta"
            onClick={() => setVisible((prev) => prev + PAGE_SIZE)}
          >
            <span>{lang === 'zh' ? `再显示 ${remaining} 个` : `Show ${remaining} more`}</span>
            <span aria-hidden="true">↓</span>
          </button>
        ) : null}
      </div>
    </section>
  );
}
