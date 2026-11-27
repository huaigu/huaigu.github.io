import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/types';
import { createTopDockController } from '../threeui/topDockController';

interface TopDockNavProps {
  lang: Lang;
  onToggleLang: () => void;
  paused: boolean;
  reducedMotion: boolean;
  onTogglePause: () => void;
}

const NAV_ITEMS = [
  { id: 'work', href: '#work', en: 'Work', zh: '作品' },
  { id: 'writing', href: '#writing', en: 'Writing', zh: '文章' },
  { id: 'about', href: '#about', en: 'About', zh: '关于我' },
  { id: 'repositories', href: '#repositories', en: 'Repos', zh: '仓库' },
] as const;

export function TopDockNav({ lang, onToggleLang, paused, reducedMotion, onTogglePause }: TopDockNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>('work');
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  // ThreeUI magnetic spring proximity controller on desktop fine pointers
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    return createTopDockController(nav, () => ({
      proximity: 128,
      spring: 0.19,
      damping: 0.72,
      widthGrowth: 14,
      heightGrowth: 10,
      drop: 3,
      disabled: pausedRef.current,
    }));
  }, []);

  // Scroll-spy for active section indicator
  useEffect(() => {
    const ids = ['work', 'applied-ai', 'writing', 'about', 'repositories'];
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.34;
      let current = 'work';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = id === 'applied-ai' ? 'work' : id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating ThreeUI AnimatedTopDock */}
      <header className="dock-shell" role="banner">
        <nav
          ref={navRef}
          className="dock-nav"
          aria-label={lang === 'zh' ? '主导航' : 'Main navigation'}
        >
          <a
            href="#top"
            className="dock-item dock-brand"
            data-dock-item
            aria-label={lang === 'zh' ? 'huaigu，回到顶部' : 'huaigu, back to top'}
          >
            <span className="dock-brand-mark" aria-hidden="true">h·</span>
            <span>huaigu</span>
          </a>

          <span className="dock-divider" aria-hidden="true" />

          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`dock-item${activeId === item.id ? ' is-active' : ''}`}
              data-dock-item
            >
              {lang === 'zh' ? item.zh : item.en}
            </a>
          ))}

          <span className="dock-divider" aria-hidden="true" />

          <button
            type="button"
            className="dock-item dock-util"
            data-dock-item
            onClick={onToggleLang}
            aria-label={lang === 'zh' ? '切换至英文' : 'Switch to Chinese'}
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </button>

          <button
            type="button"
            className="dock-item dock-util"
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
            <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
            <span>{paused ? (lang === 'zh' ? '播放' : 'Play') : lang === 'zh' ? '暂停' : 'Live'}</span>
          </button>

          <a
            href="https://github.com/huaigu"
            target="_blank"
            rel="noopener noreferrer"
            className="dock-item dock-github"
            data-dock-item
          >
            GitHub ↗
          </a>
        </nav>
      </header>

      {/* Mobile Compact Top Glass Bar */}
      <div className="mobile-top-bar">
        <a href="#top" className="mobile-top-brand">
          <span className="dock-brand-mark" aria-hidden="true">h·</span>
          <span>huaigu</span>
        </a>
        <div className="mobile-top-actions">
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
            className="mobile-chip-btn"
            onClick={onTogglePause}
            disabled={reducedMotion}
            aria-pressed={paused}
            aria-label={paused ? 'Play motion' : 'Pause motion'}
          >
            {paused ? '▶' : 'Ⅱ'}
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
      <nav className="mobile-bottom-dock" aria-label={lang === 'zh' ? '移动端导航' : 'Mobile navigation'}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={activeId === item.id ? 'is-active' : ''}
          >
            {lang === 'zh' ? item.zh : item.en}
          </a>
        ))}
      </nav>
    </>
  );
}
