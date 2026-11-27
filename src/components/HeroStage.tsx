import { useEffect, useState, type CSSProperties } from 'react';
import { HERO_PILLARS, TYPEWRITER_PHRASES, t } from '../data/content';
import type { Lang, PillarId } from '../data/types';
import { LiquidForm } from '../threeui/LiquidForm';
import { LiquidMetalButton } from '../threeui/LiquidMetalButton';
import { OrbitalSphere } from '../threeui/OrbitalSphere';
import { WarpField } from '../threeui/WarpField';

interface HeroStageProps {
  lang: Lang;
  paused: boolean;
}

export function HeroStage({ lang, paused }: HeroStageProps) {
  const [pillar, setPillar] = useState<PillarId>('ai');
  const [pulseTick, setPulseTick] = useState(0);
  const [typedText, setTypedText] = useState(TYPEWRITER_PHRASES[lang][0]);

  const activeMeta = HERO_PILLARS.find((item) => item.id === pillar) ?? HERO_PILLARS[0];

  // Smooth bilingual typewriter matching original phrases
  useEffect(() => {
    const phrases = TYPEWRITER_PHRASES[lang];
    if (paused) {
      setTypedText(phrases[0]);
      return undefined;
    }

    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = false;
    let timer = 0;

    const step = () => {
      const current = Array.from(phrases[phraseIdx]);
      if (!deleting) {
        charIdx += 1;
        setTypedText(current.slice(0, charIdx).join(''));
        if (charIdx >= current.length) {
          deleting = true;
          timer = window.setTimeout(step, 2000);
          return;
        }
        timer = window.setTimeout(step, 68);
      } else {
        charIdx -= 1;
        setTypedText(current.slice(0, charIdx).join(''));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          timer = window.setTimeout(step, 280);
          return;
        }
        timer = window.setTimeout(step, 34);
      }
    };

    setTypedText(phrases[0]);
    deleting = true;
    timer = window.setTimeout(step, 2100);

    return () => window.clearTimeout(timer);
  }, [lang, paused]);

  return (
    <section
      id="top"
      className="hero-stage"
      aria-labelledby="hero-title"
      style={{ '--pillar-accent': activeMeta.accent } as CSSProperties}
    >
      {/* Live 3D ThreeUI Stage — switches cleanly between 3 WebGL/Three.js worlds */}
      <div className="hero-backdrop" aria-hidden="true">
        {pillar === 'ai' && <OrbitalSphere paused={paused} pulseTick={pulseTick} />}
        {pillar === 'privacy' && <LiquidForm paused={paused} pulseTick={pulseTick} />}
        {pillar === 'play' && <WarpField paused={paused} pulseTick={pulseTick} />}
      </div>

      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <span className="status-pulse" aria-hidden="true" />
            <span>
              {lang === 'zh'
                ? '动手创造 · 保持探索 · 分享开源'
                : 'BUILDER · EXPLORER · OPEN SOURCE'}
            </span>
          </div>

          <h1 id="hero-title" className="hero-title">
            {lang === 'zh' ? (
              <>
                让好奇心，
                <br />
                <em>成为现实。</em>
              </>
            ) : (
              <>
                Curiosity,
                <br />
                <em>made real.</em>
              </>
            )}
          </h1>

          <p className="hero-intro">
            {lang === 'zh' ? (
              <>
                我是 Alex Wang，你可能更熟悉我的名字 <strong>Bojack</strong> 或{' '}
                <strong>huaigu</strong>。
              </>
            ) : (
              <>
                I&apos;m Alex Wang. You might know me as <strong>Bojack</strong> or{' '}
                <strong>huaigu</strong>.
              </>
            )}
          </p>

          <p className="hero-desc">
            {lang === 'zh'
              ? '我把想法做成能用的软件：AI 智能体、开发工具、加密游戏，还有链上世界。'
              : 'I turn ideas into working software—from AI agents and developer tools to encrypted games and on-chain worlds.'}
          </p>

          <div className="hero-terminal">
            <span className="hero-terminal__tag">{lang === 'zh' ? '想法 → 代码' : 'IDEAS → CODE'}</span>
            <p className="hero-terminal__line" aria-hidden="true">
              <span className="hero-terminal__prompt">›</span>
              <span>{typedText}</span>
              <span className="typing-caret" />
            </p>
            <span className="sr-only">
              {lang === 'zh'
                ? '我构建 AI 智能体、加密游戏和实用的开发工具。'
                : 'I build AI agents, encrypted games, and useful developer tools.'}
            </span>
          </div>

          <div className="hero-actions">
            <LiquidMetalButton href="#work" paused={paused}>
              <span>{lang === 'zh' ? '看看我的作品' : 'Explore my work'}</span>
              <span aria-hidden="true">↘</span>
            </LiquidMetalButton>

            <a href="#about" className="glass-cta">
              <span>{lang === 'zh' ? '认识一下我' : 'A little about me'}</span>
              <i className="glass-cta__ring" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Exploration Engine HUD */}
        <aside
          className="engine-hud"
          aria-label={lang === 'zh' ? '探索这些项目背后的技术' : 'Explore the technologies behind my projects'}
        >
          <div className="engine-hud__header">
            <span>{lang === 'zh' ? '探索引擎' : 'EXPLORATION ENGINE'}</span>
            <span className="engine-hud__badge">{t(activeMeta.shaderTag, lang)}</span>
          </div>

          <div className="engine-tabs" role="group" aria-label={lang === 'zh' ? '选择一个技术方向' : 'Pick a system'}>
            {HERO_PILLARS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="engine-tab"
                aria-pressed={pillar === item.id}
                onClick={() => setPillar(item.id)}
              >
                <span className="engine-tab__sym" aria-hidden="true">
                  {item.symbol}
                </span>
                <span>{t(item.label, lang)}</span>
              </button>
            ))}
          </div>

          <div className="engine-detail" aria-live="polite" aria-atomic="true">
            <span className="engine-detail__index">{t(activeMeta.index, lang)}</span>
            <p className="engine-detail__caption">{t(activeMeta.caption, lang)}</p>
            <p className="engine-detail__stack">{t(activeMeta.stack, lang)}</p>
            <a href={activeMeta.linkHref} className="engine-detail__link">
              <span>{t(activeMeta.linkLabel, lang)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="engine-hud__footer">
            <button
              type="button"
              className="pulse-btn"
              disabled={paused}
              onClick={() => setPulseTick((n) => n + 1)}
            >
              <span aria-hidden="true">✧</span>
              <span>{lang === 'zh' ? '发送能量脉冲' : 'Send a pulse'}</span>
            </button>
            <span className="engine-hud__hint">
              {lang === 'zh' ? '移动指针交互 3D 场' : 'POINTER REACTIVE'}
            </span>
          </div>
        </aside>
      </div>

      <div className="wrap hero-foot">
        <span>{lang === 'zh' ? '跟着好奇心走' : 'FOLLOW THE CURIOSITY'}</span>
        <span>{lang === 'zh' ? '向下探索 ↓' : 'SCROLL TO EXPLORE ↓'}</span>
      </div>
    </section>
  );
}
