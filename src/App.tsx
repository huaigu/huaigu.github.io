import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppliedAiSection } from './components/AppliedAiSection';
import { ClosingCta } from './components/ClosingCta';
import { CommandPalette } from './components/CommandPalette';
import { HeroStage } from './components/HeroStage';
import { RepositoryArchive } from './components/RepositoryArchive';
import { SelectedWork } from './components/SelectedWork';
import { TopDockNav } from './components/TopDockNav';
import { WritingSection } from './components/WritingSection';
import { MARQUEE_ITEMS, META_COPY, t } from './data/content';
import type { Lang, PillarId, RepoSnapshot } from './data/types';

const LANG_STORAGE_KEY = 'huaigu-portfolio-language';

function readInitialLang(): Lang {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

function readEmbeddedSnapshot(): RepoSnapshot | null {
  if (typeof document === 'undefined') return null;
  try {
    const embedded = document.getElementById('repo-data');
    if (embedded?.textContent?.trim()) {
      const parsed = JSON.parse(embedded.textContent) as RepoSnapshot;
      if (parsed.owner === 'huaigu' && Array.isArray(parsed.repositories)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to async fetch below.
  }
  return null;
}

export function App() {
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [userPaused, setUserPaused] = useState(false);
  const [pillar, setPillar] = useState<PillarId>('ai');
  const [pulseTick, setPulseTick] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [snapshot, setSnapshot] = useState<RepoSnapshot | null>(readEmbeddedSnapshot);
  const [loadError, setLoadError] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const paused = userPaused || reducedMotion;

  // Sync <html lang> and page title/meta description on language switch
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t(META_COPY.title, lang);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t(META_COPY.description, lang));
  }, [lang]);

  // Listen for OS prefers-reduced-motion changes
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Scroll reading progress hairline
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Fetch repos.json only when embedded #repo-data is absent (e.g. during vite dev)
  useEffect(() => {
    if (snapshot) return undefined;
    let cancelled = false;
    async function loadRepos() {
      try {
        const response = await fetch('./assets/portfolio/repos.json');
        if (!response.ok) throw new Error('Unable to fetch repos.json');
        const parsed = (await response.json()) as RepoSnapshot;
        if (!cancelled && parsed.owner === 'huaigu' && Array.isArray(parsed.repositories)) {
          setSnapshot(parsed);
        } else if (!cancelled) {
          setLoadError(true);
        }
      } catch {
        if (!cancelled) setLoadError(true);
      }
    }
    loadRepos();
    return () => {
      cancelled = true;
    };
  }, [snapshot]);

  const toggleLang = () => {
    const next: Lang = lang === 'en' ? 'zh' : 'en';
    setLang(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore private-mode storage errors.
    }
  };

  // Global Cmd/Ctrl+K shortcut for Obsidian Command Palette
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const sourceCount = snapshot?.source_repo_count ?? 41;
  const forkCount = snapshot?.fork_repo_count ?? 153;
  const totalRepoCount = snapshot?.public_repo_count ?? sourceCount + forkCount;

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">
        {lang === 'zh' ? '跳到正文' : 'Skip to content'}
      </a>

      <TopDockNav
        lang={lang}
        onToggleLang={toggleLang}
        paused={paused}
        reducedMotion={reducedMotion}
        onTogglePause={() => setUserPaused((p) => !p)}
        pillar={pillar}
        onSelectPillar={setPillar}
        repoCount={totalRepoCount}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        lang={lang}
        onToggleLang={toggleLang}
        paused={paused}
        reducedMotion={reducedMotion}
        onTogglePause={() => setUserPaused((p) => !p)}
        pillar={pillar}
        onSelectPillar={setPillar}
        onTriggerPulse={() => setPulseTick((n) => n + 1)}
        snapshot={snapshot}
      />

      <main id="main">
        <HeroStage
          lang={lang}
          paused={paused}
          pillar={pillar}
          onSelectPillar={setPillar}
          pulseTick={pulseTick}
          onTriggerPulse={() => setPulseTick((n) => n + 1)}
        />

        {/* Telemetry Stats Band */}
        <section className="stats-band" aria-label={lang === 'zh' ? '开源统计' : 'Repository overview'}>
          <div className="wrap stats-grid">
            <div className="stat-cell">
              <strong className="stat-value">{sourceCount}</strong>
              <span className="stat-label">{lang === 'zh' ? '非 Fork 仓库' : 'source repositories'}</span>
            </div>
            <div className="stat-cell">
              <strong className="stat-value">{forkCount}</strong>
              <span className="stat-label">{lang === 'zh' ? 'Fork 与探索' : 'forks & explorations'}</span>
            </div>
            <div className="stat-cell">
              <strong className="stat-value">
                AI<span className="stat-times">×</span>Web3
              </strong>
              <span className="stat-label">{lang === 'zh' ? '我的兴趣交汇处' : 'where my interests meet'}</span>
            </div>
            <a href="#repositories" className="stats-cta">
              <div>{lang === 'zh' ? '查看全部公开仓库' : 'The whole collection'}</div>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        {/* Kinetic Technology Ribbon */}
        <div className={`marquee-band${paused ? ' is-paused' : ''}`}>
          <p className="sr-only">
            {lang === 'zh'
              ? '技术与兴趣：AI 智能体、TypeScript、Solidity、全同态加密、zkTLS、游戏系统和开源。'
              : 'Technologies and interests: AI agents, TypeScript, Solidity, FHEVM, zkTLS, game systems, and open source.'}
          </p>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-group">
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item.en}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 28 }}>
                    <span>{t(item, lang)}</span>
                    <span className="marquee-star">✳</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <SelectedWork lang={lang} paused={paused} />
        <AppliedAiSection lang={lang} paused={paused} />
        <WritingSection lang={lang} paused={paused} />
        <AboutSection lang={lang} paused={paused} />
        <RepositoryArchive lang={lang} snapshot={snapshot} loadError={loadError} />
        <ClosingCta lang={lang} paused={paused} />
      </main>
    </>
  );
}
