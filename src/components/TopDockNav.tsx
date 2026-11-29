import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { HERO_PILLARS, t } from '../data/content';
import type { Lang, PillarId } from '../data/types';
import { createTopDockController } from '../threeui/topDockController';

interface TopDockNavProps {
  lang: Lang;
  onToggleLang: () => void;
  paused: boolean;
  reducedMotion: boolean;
  onTogglePause: () => void;
  pillar: PillarId;
  onSelectPillar: (pillar: PillarId) => void;
  repoCount: number;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: 'work', index: '01', href: '#work', en: 'Work', zh: '作品' },
  { id: 'writing', index: '02', href: '#writing', en: 'Writing', zh: '文章' },
  { id: 'about', index: '03', href: '#about', en: 'About', zh: '关于我' },
  { id: 'repositories', index: '04', href: '#repositories', en: 'Repos', zh: '仓库' },
] as const;

type SectionId = 'stage' | 'work' | 'applied-ai' | 'writing' | 'about' | 'repositories';

const SECTION_LABELS: Record<SectionId, { en: string; zh: string }> = {
  stage: { en: '00 · 3D STAGE', zh: '00 · 三维舞台' },
  work: { en: '01 · SELECTED WORK', zh: '01 · 精选作品' },
  'applied-ai': { en: '02 · APPLIED AI', zh: '02 · AI 实战' },
  writing: { en: '03 · WRITING', zh: '03 · 写作研究' },
  about: { en: '04 · ABOUT', zh: '04 · 关于我' },
  repositories: { en: '05 · REPO ARCHIVE', zh: '05 · 开源仓库' },
};

function ObsidianPrismMark({ paused }: { paused: boolean }) {
  return (
    <span className={`obs-prism${paused ? ' is-paused' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" className="obs-prism__svg">
        {/* Outer counter-rotating orbital telemetry ring */}
        <circle
          cx="16"
          cy="16"
          r="13.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 4 2 4"
          className="obs-prism__orbit"
        />
        {/* Isometric faceted obsidian crystal */}
        <polygon
          points="16,3.8 26.6,9.9 26.6,22.1 16,28.2 5.4,22.1 5.4,9.9"
          className="obs-prism__shell"
        />
        <polygon
          points="16,3.8 26.6,9.9 16,16"
          className="obs-prism__facet-top"
        />
        <polygon
          points="5.4,9.9 16,3.8 16,16"
          className="obs-prism__facet-left"
        />
        <polygon
          points="16,16 26.6,9.9 26.6,22.1 16,28.2"
          className="obs-prism__facet-right"
        />
        {/* Crisp geometric monogram */}
        <path
          d="M12.2 10.6v10.8M12.2 15.8h4.9c1.45 0 2.4.95 2.4 2.4v3.2"
          stroke="#040810"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20.4" cy="11.4" r="1.55" fill="#ffffff" />
      </svg>
    </span>
  );
}

export function TopDockNav({
  lang,
  onToggleLang,
  paused,
  reducedMotion,
  onTogglePause,
  pillar,
  onSelectPillar,
  repoCount,
  onOpenCommand,
}: TopDockNavProps) {
  const chassisRef = useRef<HTMLDivElement>(null);
  const navTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const mobileProgressRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const [section, setSection] = useState<SectionId>('stage');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activePill, setActivePill] = useState<{ x: number; w: number; ready: boolean }>({
    x: 0,
    w: 0,
    ready: false,
  });
  const [hoverPill, setHoverPill] = useState<{ x: number; w: number; visible: boolean }>({
    x: 0,
    w: 0,
    visible: false,
  });

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const activeNavId =
    section === 'stage' || section === 'work' || section === 'applied-ai' ? 'work' : section;

  const activePillarMeta = HERO_PILLARS.find((item) => item.id === pillar) ?? HERO_PILLARS[0];

  // Sync gliding active & hover pills inside the center nav track
  const measurePills = useCallback(() => {
    const track = navTrackRef.current;
    const activeEl = itemRefs.current[activeNavId];
    if (track && activeEl) {
      setActivePill({
        x: activeEl.offsetLeft,
        w: activeEl.offsetWidth,
        ready: true,
      });
    }
    if (track && hoveredNav && itemRefs.current[hoveredNav]) {
      const hoverEl = itemRefs.current[hoveredNav]!;
      setHoverPill({
        x: hoverEl.offsetLeft,
        w: hoverEl.offsetWidth,
        visible: true,
      });
    } else {
      setHoverPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    }
  }, [activeNavId, hoveredNav]);

  useLayoutEffect(() => {
    measurePills();
  }, [measurePills, lang, repoCount, isScrolled]);

  useEffect(() => {
    const track = navTrackRef.current;
    if (!track) return undefined;
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measurePills();
    });
    const ro = new ResizeObserver(() => measurePills());
    ro.observe(track);
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [measurePills]);

  // Magnetic spring proximity & chromatic border spotlight controller
  useEffect(() => {
    const chassis = chassisRef.current;
    if (!chassis) return undefined;
    return createTopDockController(chassis, () => ({
      proximity: 118,
      spring: 0.2,
      damping: 0.74,
      pullX: 4.5,
      liftY: 2.2,
      scaleBoost: 0.032,
      disabled: pausedRef.current,
    }));
  }, []);

  // Scroll-spy, wide-HUD -> compact-capsule morphing, and GPU laser progress bar
  useEffect(() => {
    const ids: Exclude<SectionId, 'stage'>[] = ['work', 'applied-ai', 'writing', 'about', 'repositories'];
    let raf = 0;

    const update = () => {
      raf = 0;
      const scrollY = window.scrollY;
      const scrolledNow = scrollY > 56;
      setIsScrolled((prev) => (prev === scrolledNow ? prev : scrolledNow));

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
      const transform = `scaleX(${ratio.toFixed(4)})`;
      if (progressBarRef.current) progressBarRef.current.style.transform = transform;
      if (mobileProgressRef.current) mobileProgressRef.current.style.transform = transform;

      const probeY = scrollY + window.innerHeight * 0.34;
      let nextSection: SectionId = 'stage';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          nextSection = id;
        }
      }
      setSection((prev) => (prev === nextSection ? prev : nextSection));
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

  const telemetryText =
    section === 'stage'
      ? `00 · ${t(activePillarMeta.shaderTag, lang)}`
      : t(SECTION_LABELS[section], lang);

  return (
    <>
      {/* Desktop Obsidian Signal Architectural HUD -> Floating Command Capsule */}
      <header
        className={`obs-header${isScrolled ? ' is-scrolled' : ''}`}
        role="banner"
        style={{ '--header-accent': activePillarMeta.accent } as CSSProperties}
      >
        <div ref={chassisRef} className="obs-chassis">
          {/* Unified outer capsule rim & laser progress bar (intensifies when docked on scroll) */}
          <div className="obs-capsule-shell" aria-hidden="true">
            <span ref={progressBarRef} className="obs-capsule-progress" />
          </div>

          {/* LEFT POD: Identity Prism + Live Section / Shader Telemetry */}
          <div className="obs-pod obs-pod--brand" data-dock-pod>
            <a
              href="#top"
              className="obs-brand"
              data-dock-item
              aria-label={lang === 'zh' ? 'huaigu，回到顶部' : 'huaigu, back to top'}
            >
              <ObsidianPrismMark paused={paused} />
              <span className="obs-brand__stack">
                <span className="obs-brand__top">
                  <strong className="obs-brand__handle">huaigu</strong>
                  <span className="obs-brand__sub">/ Alex Wang</span>
                </span>
                <span className="obs-brand__telemetry" aria-live="polite">
                  <i className={`obs-beacon${paused ? ' is-paused' : ''}`} aria-hidden="true" />
                  <span>{telemetryText}</span>
                </span>
              </span>
            </a>

            {/* Live 3D World Frequency Dots — switch hero WebGL shaders straight from the header */}
            <div
              className="obs-world-dots"
              role="group"
              aria-label={lang === 'zh' ? '切换顶部 3D 场景' : 'Switch hero 3D world'}
            >
              {HERO_PILLARS.map((item) => {
                const active = pillar === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`obs-world-dot${active ? ' is-active' : ''}`}
                    style={{ '--dot-color': item.accent } as CSSProperties}
                    aria-pressed={active}
                    title={`${t(item.label, lang)} · ${t(item.shaderTag, lang)}`}
                    aria-label={`${t(item.label, lang)} (${t(item.shaderTag, lang)})`}
                    onClick={() => {
                      onSelectPillar(item.id);
                      if (window.scrollY > window.innerHeight * 0.7) {
                        document.getElementById('top')?.scrollIntoView({
                          behavior: reducedMotion ? 'auto' : 'smooth',
                        });
                      }
                    }}
                  >
                    <span aria-hidden="true">{item.symbol}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ARCHITECTURAL LASER BRIDGE (retracts smoothly into center capsule on scroll) */}
          <div className="obs-bridge" aria-hidden="true">
            <span className="obs-bridge__tick">+</span>
            <span className="obs-bridge__line">
              <i className={`obs-bridge__pulse${paused ? ' is-paused' : ''}`} />
            </span>
            <span className="obs-bridge__tick">+</span>
          </div>

          {/* CENTER POD: Prismatic Magnetic Navigation Deck */}
          <nav
            className="obs-pod obs-pod--nav"
            data-dock-pod
            aria-label={lang === 'zh' ? '主导航' : 'Main navigation'}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <span className="obs-reticle obs-reticle--tl" aria-hidden="true" />
            <span className="obs-reticle obs-reticle--tr" aria-hidden="true" />
            <span className="obs-reticle obs-reticle--bl" aria-hidden="true" />
            <span className="obs-reticle obs-reticle--br" aria-hidden="true" />

            <div ref={navTrackRef} className="obs-nav-track">
              {/* Gliding ghost hover pill */}
              <span
                className={`obs-nav-pill obs-nav-pill--hover${hoverPill.visible ? ' is-visible' : ''}`}
                style={{
                  width: `${hoverPill.w}px`,
                  transform: `translate3d(${hoverPill.x}px, 0, 0)`,
                }}
                aria-hidden="true"
              />
              {/* Spring-gliding liquid-aurora active capsule */}
              <span
                className={`obs-nav-pill obs-nav-pill--active${activePill.ready ? ' is-ready' : ''}${
                  section === 'stage' ? ' is-ambient' : ''
                }`}
                style={{
                  width: `${activePill.w}px`,
                  transform: `translate3d(${activePill.x}px, 0, 0)`,
                }}
                aria-hidden="true"
              />

              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id && section !== 'stage';
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[item.id] = el;
                    }}
                    href={item.href}
                    className={`obs-nav-link${isActive ? ' is-active' : ''}${
                      activeNavId === item.id && section === 'stage' ? ' is-primed' : ''
                    }`}
                    data-dock-item
                    aria-current={isActive ? 'location' : undefined}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onFocus={() => setHoveredNav(item.id)}
                    onBlur={() => setHoveredNav(null)}
                  >
                    <span className="obs-nav-link__idx" aria-hidden="true">
                      {item.index}
                    </span>
                    <span className="obs-nav-link__label">{lang === 'zh' ? item.zh : item.en}</span>
                    {item.id === 'repositories' && (
                      <span className="obs-nav-link__count" aria-hidden="true">
                        {repoCount}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* ARCHITECTURAL LASER BRIDGE */}
          <div className="obs-bridge" aria-hidden="true">
            <span className="obs-bridge__tick">+</span>
            <span className="obs-bridge__line">
              <i className={`obs-bridge__pulse obs-bridge__pulse--rev${paused ? ' is-paused' : ''}`} />
            </span>
            <span className="obs-bridge__tick">+</span>
          </div>

          {/* RIGHT POD: Command Trigger + Shader Equalizer + Lang + GitHub Uplink */}
          <div className="obs-pod obs-pod--actions" data-dock-pod>
            <button
              type="button"
              className="obs-action-btn obs-cmd-btn"
              data-dock-item
              onClick={onOpenCommand}
              aria-label={lang === 'zh' ? '打开快速命令面板 (Command+K)' : 'Open command palette (Command+K)'}
              title={lang === 'zh' ? '搜索与快速跳转 (⌘K)' : 'Quick jump & repo search (⌘K)'}
            >
              <svg className="obs-cmd-btn__icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="7" cy="7" r="4.6" />
                <path d="M10.5 10.5L14 14" strokeLinecap="round" />
              </svg>
              <span className="obs-cmd-btn__label">{lang === 'zh' ? '检索' : 'Cmd'}</span>
              <kbd className="obs-kbd">⌘K</kbd>
            </button>

            <span className="obs-sep" aria-hidden="true" />

            <button
              type="button"
              className={`obs-action-btn obs-eq-btn${paused ? ' is-paused' : ''}`}
              data-dock-item
              onClick={onTogglePause}
              disabled={reducedMotion}
              aria-pressed={paused}
              title={
                reducedMotion
                  ? lang === 'zh'
                    ? '已遵循系统减少动态效果'
                    : 'Reduced motion enabled'
                  : paused
                    ? lang === 'zh'
                      ? '播放所有 3D 动效'
                      : 'Play all 3D motion'
                    : lang === 'zh'
                      ? '暂停所有 3D 动效'
                      : 'Pause all 3D motion'
              }
            >
              <span className="obs-eq" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="obs-eq-btn__text">
                {paused ? (lang === 'zh' ? '已暂停' : 'PAUSED') : lang === 'zh' ? '实时' : 'LIVE'}
              </span>
            </button>

            <button
              type="button"
              className="obs-action-btn obs-lang-btn"
              data-dock-item
              onClick={onToggleLang}
              aria-label={lang === 'zh' ? '切换至英文' : 'Switch to Chinese'}
            >
              <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
              <span className="obs-lang-btn__slash">/</span>
              <span className={lang === 'zh' ? 'is-on' : ''}>中</span>
            </button>

            <a
              href="https://github.com/huaigu"
              target="_blank"
              rel="noopener noreferrer"
              className="obs-action-btn obs-github-btn"
              data-dock-item
            >
              <svg className="obs-github-btn__icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0.2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 8 0.2Z" />
              </svg>
              <span>GitHub</span>
              <span className="obs-github-btn__arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Compact Obsidian HUD Bar */}
      <div
        className="mobile-top-bar"
        style={{ '--header-accent': activePillarMeta.accent } as CSSProperties}
      >
        <span ref={mobileProgressRef} className="mobile-top-bar__progress" aria-hidden="true" />
        <a href="#top" className="mobile-top-brand">
          <ObsidianPrismMark paused={paused} />
          <span className="mobile-top-brand__text">
            <strong>huaigu</strong>
            <small>{telemetryText}</small>
          </span>
        </a>
        <div className="mobile-top-actions">
          <button
            type="button"
            className="mobile-chip-btn"
            onClick={onOpenCommand}
            aria-label={lang === 'zh' ? '打开搜索与命令面板' : 'Open search & command palette'}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="7" cy="7" r="4.6" />
              <path d="M10.5 10.5L14 14" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="mobile-chip-btn"
            onClick={onToggleLang}
            aria-label={lang === 'zh' ? '切换至英文' : 'Switch to Chinese'}
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
          <button
            type="button"
            className={`mobile-chip-btn mobile-eq-chip${paused ? ' is-paused' : ''}`}
            onClick={onTogglePause}
            disabled={reducedMotion}
            aria-pressed={paused}
            aria-label={paused ? 'Play motion' : 'Pause motion'}
          >
            <span className="obs-eq" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
          <a
            href="https://github.com/huaigu"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-chip-btn is-accent"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      {/* Mobile Thumb-Friendly Floating Bottom Glass Dock */}
      <nav
        className="mobile-bottom-dock"
        aria-label={lang === 'zh' ? '移动端导航' : 'Mobile navigation'}
        style={{ '--header-accent': activePillarMeta.accent } as CSSProperties}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeNavId === item.id && section !== 'stage';
          return (
            <a
              key={item.id}
              href={item.href}
              className={isActive ? 'is-active' : ''}
            >
              <small aria-hidden="true">{item.index}</small>
              <span>{lang === 'zh' ? item.zh : item.en}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
