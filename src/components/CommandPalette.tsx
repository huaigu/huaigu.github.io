import { useEffect, useMemo, useRef, useState } from 'react';
import articlesData from '../data/articles.generated.json';
import { HERO_PILLARS, t } from '../data/content';
import type { ArticleSummary, Lang, PillarId, RepoItem, RepoSnapshot } from '../data/types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onToggleLang: () => void;
  paused: boolean;
  reducedMotion: boolean;
  onTogglePause: () => void;
  pillar: PillarId;
  onSelectPillar: (pillar: PillarId) => void;
  onTriggerPulse: () => void;
  snapshot: RepoSnapshot | null;
}

interface CommandEntry {
  id: string;
  group: string;
  icon: string;
  title: string;
  subtitle: string;
  badge?: string;
  accent?: string;
  keywords: string;
  run: () => void;
}

const articles = articlesData as ArticleSummary[];

function safeRepoUrl(repo: RepoItem): string | null {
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

export function CommandPalette({
  open,
  onClose,
  lang,
  onToggleLang,
  paused,
  reducedMotion,
  onTogglePause,
  pillar,
  onSelectPillar,
  onTriggerPulse,
  snapshot,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setSelectedIndex(0);
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const jumpTo = (hash: string) => {
    onClose();
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', hash);
    } else {
      window.location.hash = hash;
    }
  };

  const openExternal = (href: string) => {
    onClose();
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const navigateUrl = (href: string) => {
    onClose();
    window.location.href = href;
  };

  const entries = useMemo<CommandEntry[]>(() => {
    const navGroup = lang === 'zh' ? '页面导航' : 'NAVIGATION';
    const engineGroup = lang === 'zh' ? '3D 探索引擎' : '3D EXPLORATION ENGINE';
    const workGroup = lang === 'zh' ? '精选项目与文章' : 'FEATURED WORK & WRITING';
    const sysGroup = lang === 'zh' ? '系统控制' : 'SYSTEM CONTROLS';
    const repoGroup = lang === 'zh' ? '公开代码仓库' : 'PUBLIC REPOSITORIES';

    const base: CommandEntry[] = [
      {
        id: 'nav-top',
        group: navGroup,
        icon: '◈',
        title: lang === 'zh' ? '00 / 回到顶部舞台' : '00 / Hero 3D Stage',
        subtitle: lang === 'zh' ? '主视觉与实时 WebGL 探索引擎' : 'Interactive ThreeUI WebGL hero stage',
        badge: '#top',
        keywords: 'home top hero stage 首页 顶部',
        run: () => jumpTo('#top'),
      },
      {
        id: 'nav-work',
        group: navGroup,
        icon: '01',
        title: lang === 'zh' ? '01 / 精选作品' : '01 / Selected Work',
        subtitle: 'ShelbyFans · UpDown60 · Number Verse · ProofQuest · Neon Snake',
        badge: '#work',
        keywords: 'work projects portfolio 作品 项目',
        run: () => jumpTo('#work'),
      },
      {
        id: 'nav-ai',
        group: navGroup,
        icon: '02',
        title: lang === 'zh' ? '02 / AI 实战 · Laya 分流台' : '02 / Applied AI · Laya Triage',
        subtitle: lang === 'zh' ? '置信度判断与工单路由模拟器' : 'Interactive confidence routing & audit simulator',
        badge: '#applied-ai',
        keywords: 'applied ai laya agents triage 工单 智能体',
        run: () => jumpTo('#applied-ai'),
      },
      {
        id: 'nav-writing',
        group: navGroup,
        icon: '03',
        title: lang === 'zh' ? '03 / 写作与研究' : '03 / Writing & Research',
        subtitle: lang === 'zh' ? '静态长文与架构分析' : 'Long-form architecture notes & essays',
        badge: '#writing',
        keywords: 'writing blog articles notes 文章 博客 写作',
        run: () => jumpTo('#writing'),
      },
      {
        id: 'nav-about',
        group: navGroup,
        icon: '04',
        title: lang === 'zh' ? '04 / 关于 Alex Wang' : '04 / About Alex Wang',
        subtitle: 'huaigu · Bojack · AI × Web3',
        badge: '#about',
        keywords: 'about bio alex wang bojack huaigu 关于 简介',
        run: () => jumpTo('#about'),
      },
      {
        id: 'nav-repos',
        group: navGroup,
        icon: '05',
        title: lang === 'zh' ? '05 / 全部公开仓库检索' : '05 / Repository Archive',
        subtitle:
          lang === 'zh'
            ? `浏览与筛选全部 ${snapshot?.public_repo_count ?? 194} 个 GitHub 仓库`
            : `Browse & filter all ${snapshot?.public_repo_count ?? 194} public GitHub repositories`,
        badge: '#repositories',
        keywords: 'repositories archive github code 仓库 开源 搜索',
        run: () => jumpTo('#repositories'),
      },
      ...HERO_PILLARS.map((item) => ({
        id: `engine-${item.id}`,
        group: engineGroup,
        icon: item.symbol,
        title:
          lang === 'zh'
            ? `切换引擎：${item.label.zh}（${item.shaderTag.zh}）`
            : `Switch 3D World: ${item.label.en} (${item.shaderTag.en})`,
        subtitle: t(item.caption, lang),
        badge: pillar === item.id ? (lang === 'zh' ? '当前激活' : 'ACTIVE') : t(item.shaderTag, lang),
        accent: item.accent,
        keywords: `3d shader webgl engine ${item.id} ${item.label.en} ${item.label.zh} ${item.shaderTag.en}`,
        run: () => {
          onSelectPillar(item.id);
          jumpTo('#top');
        },
      })),
      ...(!paused
        ? [
            {
              id: 'engine-pulse',
              group: engineGroup,
              icon: '✧',
              title: lang === 'zh' ? '向当前 3D 场发送能量脉冲' : 'Send Energy Pulse to 3D Stage',
              subtitle: lang === 'zh' ? '触发粒子或液态光波激荡' : 'Trigger an interactive wave surge in the hero shader',
              badge: 'PULSE',
              accent: '#5eead4',
              keywords: 'pulse wave surge energy 脉冲 能量',
              run: () => {
                onTriggerPulse();
                jumpTo('#top');
              },
            },
          ]
        : []),
      ...articles.map((article) => ({
        id: `article-${article.slug}`,
        group: workGroup,
        icon: '✎',
        title: article.title,
        subtitle: `${article.date.replaceAll('-', '.')} · ${lang === 'zh' ? article.category : article.categoryEn}`,
        badge: lang === 'zh' ? `${article.minutes} 分钟` : `${article.minutes}m read`,
        keywords: `article writing post ${article.title} ${article.summary} ${article.slug}`,
        run: () => navigateUrl(`/writing/${article.slug}/`),
      })),
      {
        id: 'writing-index',
        group: workGroup,
        icon: '↗',
        title: lang === 'zh' ? '打开独立文章目录页 (/writing/)' : 'Open Full Writing Index (/writing/)',
        subtitle: lang === 'zh' ? '纯静态阅读视图' : 'Distraction-free static reading index',
        badge: '/writing/',
        keywords: 'writing index archive blog 全部文章 目录',
        run: () => navigateUrl('/writing/'),
      },
      {
        id: 'sys-lang',
        group: sysGroup,
        icon: '⇄',
        title: lang === 'zh' ? '切换界面语言为 English' : 'Switch Interface Language to 中文',
        subtitle: lang === 'zh' ? '中英双语即时切换并记忆偏好' : 'Toggle bilingual UI and persist preference',
        badge: lang === 'zh' ? 'EN' : '中文',
        keywords: 'language english chinese zh en 语言 中文 英文 翻译',
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      ...(!reducedMotion
        ? [
            {
              id: 'sys-motion',
              group: sysGroup,
              icon: paused ? '▶' : 'Ⅱ',
              title: paused
                ? lang === 'zh'
                  ? '恢复全部 3D WebGL 动效'
                  : 'Resume All 3D WebGL Shaders'
                : lang === 'zh'
                  ? '暂停全部 3D WebGL 动效'
                  : 'Pause All 3D WebGL Shaders',
              subtitle: lang === 'zh' ? '全局控制 GPU 粒子与着色器渲染' : 'Global GPU shader & canvas motion toggle',
              badge: paused ? 'PLAY' : 'PAUSE',
              keywords: 'motion pause play gpu shader webgl 暂停 播放 动效',
              run: () => {
                onTogglePause();
                onClose();
              },
            },
          ]
        : []),
      {
        id: 'sys-github',
        group: sysGroup,
        icon: '↗',
        title: lang === 'zh' ? '访问 GitHub 主页 (@huaigu)' : 'Open GitHub Profile (@huaigu)',
        subtitle: 'https://github.com/huaigu',
        badge: 'GitHub',
        keywords: 'github profile social source开源 主页',
        run: () => openExternal('https://github.com/huaigu'),
      },
    ];

    const normalizedQuery = query.trim().toLowerCase();
    const repoList = snapshot?.repositories ?? [];
    const matchedRepos: CommandEntry[] = [];

    if (repoList.length > 0) {
      const candidates = normalizedQuery
        ? repoList.filter((r) => {
            const hay = `${r.name} ${r.description ?? ''} ${r.language ?? ''} ${(r.topics ?? []).join(' ')}`.toLowerCase();
            return normalizedQuery.split(/\s+/).every((term) => hay.includes(term));
          })
        : repoList.filter((r) => !r.fork);

      candidates
        .slice()
        .sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.updated_at) - Date.parse(a.updated_at))
        .slice(0, normalizedQuery ? 10 : 5)
        .forEach((repo) => {
          const url = safeRepoUrl(repo);
          if (!url) return;
          matchedRepos.push({
            id: `repo-${repo.id}`,
            group: repoGroup,
            icon: repo.fork ? '⑂' : '⌘',
            title: repo.name,
            subtitle:
              repo.description ||
              (lang === 'zh' ? 'GitHub 公开仓库' : 'Public GitHub repository'),
            badge: [repo.language, repo.stargazers_count > 0 ? `★ ${repo.stargazers_count}` : null]
              .filter(Boolean)
              .join(' · ') || 'Repo ↗',
            keywords: `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase(),
            run: () => openExternal(url),
          });
        });
    }

    const all = [...base, ...matchedRepos];
    if (!normalizedQuery) return all;

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    return all.filter((entry) => {
      const hay = `${entry.title} ${entry.subtitle} ${entry.keywords} ${entry.badge ?? ''}`.toLowerCase();
      return terms.every((term) => hay.includes(term));
    });
  }, [lang, paused, reducedMotion, pillar, query, snapshot]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) => (entries.length ? (prev + 1) % entries.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) => (entries.length ? (prev - 1 + entries.length) % entries.length : 0));
      } else if (event.key === 'Enter' && entries[selectedIndex]) {
        event.preventDefault();
        entries[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, entries, selectedIndex, onClose]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(`[data-cmd-index="${selectedIndex}"]`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex, open]);

  if (!open) return null;

  // Group entries while keeping flat index for keyboard navigation
  const grouped: { group: string; items: { entry: CommandEntry; flatIndex: number }[] }[] = [];
  entries.forEach((entry, flatIndex) => {
    const last = grouped[grouped.length - 1];
    if (last && last.group === entry.group) {
      last.items.push({ entry, flatIndex });
    } else {
      grouped.push({ group: entry.group, items: [{ entry, flatIndex }] });
    }
  });

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'zh' ? '快速命令面板' : 'Command palette'}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="cmd-dialog">
        <div className="cmd-search-bar">
          <span className="cmd-search-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="8.8" cy="8.8" r="5.6" />
              <path d="M13.2 13.2L17.2 17.2" strokeLinecap="round" />
            </svg>
          </span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              lang === 'zh'
                ? '跳转章节、切换 3D 引擎、搜索文章或 194 个仓库…'
                : 'Jump to sections, switch 3D worlds, or search 194 repos…'
            }
            aria-label={lang === 'zh' ? '搜索命令或仓库' : 'Search commands or repositories'}
          />
          {query && (
            <button
              type="button"
              className="cmd-clear-btn"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label={lang === 'zh' ? '清空输入' : 'Clear query'}
            >
              ×
            </button>
          )}
          <button type="button" className="cmd-esc-btn" onClick={onClose}>
            ESC
          </button>
        </div>

        <div ref={listRef} className="cmd-results" role="listbox">
          {grouped.length === 0 ? (
            <div className="cmd-empty">
              {lang === 'zh' ? '没有匹配的命令或仓库' : 'No matching commands or repositories.'}
            </div>
          ) : (
            grouped.map((section) => (
              <div key={section.group} className="cmd-group">
                <div className="cmd-group__label">{section.group}</div>
                {section.items.map(({ entry, flatIndex }) => {
                  const isSelected = flatIndex === selectedIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-cmd-index={flatIndex}
                      className={`cmd-item${isSelected ? ' is-selected' : ''}`}
                      onMouseEnter={() => setSelectedIndex(flatIndex)}
                      onClick={entry.run}
                    >
                      <span
                        className="cmd-item__icon"
                        style={entry.accent ? { color: entry.accent, borderColor: `${entry.accent}55` } : undefined}
                        aria-hidden="true"
                      >
                        {entry.icon}
                      </span>
                      <span className="cmd-item__body">
                        <span className="cmd-item__title">{entry.title}</span>
                        <span className="cmd-item__sub">{entry.subtitle}</span>
                      </span>
                      {entry.badge && <span className="cmd-item__badge">{entry.badge}</span>}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> {lang === 'zh' ? '选择' : 'Navigate'}
          </span>
          <span>
            <kbd>↵</kbd> {lang === 'zh' ? '执行' : 'Open'}
          </span>
          <span>
            <kbd>ESC</kbd> {lang === 'zh' ? '关闭' : 'Close'}
          </span>
          <span className="cmd-footer__brand">OBSIDIAN SIGNAL // HUD</span>
        </div>
      </div>
    </div>
  );
}
