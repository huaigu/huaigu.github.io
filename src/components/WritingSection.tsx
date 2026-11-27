import { useEffect, useRef } from 'react';
import articlesData from '../data/articles.generated.json';
import type { ArticleSummary, Lang } from '../data/types';
import { runDecodeEffect } from '../threeui/articleHeadingDecode';

interface WritingSectionProps {
  lang: Lang;
  paused: boolean;
}

const articles = articlesData as ArticleSummary[];

export function WritingSection({ lang, paused }: WritingSectionProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el || paused) return undefined;

    let cancelDecode = () => {};
    let triggered = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !triggered) {
          triggered = true;
          cancelDecode = runDecodeEffect(el, 620);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelDecode();
    };
  }, [lang, paused]);

  return (
    <section className="section-block wrap" id="writing" aria-labelledby="writing-title">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">{lang === 'zh' ? '03 / 写作与研究' : '03 / THINKING IN PUBLIC'}</p>
          <h2 id="writing-title" ref={headingRef} className="section-title">
            {lang === 'zh' ? (
              <>
                写下来的
                <br />
                <em>想法与实践。</em>
              </>
            ) : (
              <>
                Thinking,
                <br />
                <em>in public.</em>
              </>
            )}
          </h2>
        </div>

        <div>
          <p className="section-aside">
            {lang === 'zh'
              ? '关于 AI、智能体，以及开发实践的思考。静态 Markdown 生成，专注阅读体验。'
              : 'Notes on AI, agents, and the way we build. Pre-rendered from Markdown for fast, distraction-free reading.'}
          </p>
          <a className="writing-all-btn" href="/writing/">
            <span>{lang === 'zh' ? '全部文章' : 'All writing'}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <ol className="writing-home-list">
        {articles.slice(0, 3).map((article) => (
          <li key={article.slug} className="writing-row">
            <div className="writing-row__date">
              <time dateTime={article.date}>{article.date.replaceAll('-', '.')}</time>
            </div>
            <div>
              <h3 className="writing-row__title" lang={article.language}>
                <a href={`/writing/${article.slug}/`}>{article.title}</a>
              </h3>
              <p className="writing-row__summary" lang={article.language}>
                {article.summary}
              </p>
              <div className="writing-row__meta">
                <span>{lang === 'zh' ? article.category : article.categoryEn}</span>
                <span>{lang === 'zh' ? `约 ${article.minutes} 分钟` : `${article.minutes} min read`}</span>
                <span>
                  {article.language === 'zh-CN'
                    ? lang === 'zh'
                      ? '中文原文'
                      : 'In Chinese'
                    : lang === 'zh'
                      ? '英文原文'
                      : 'In English'}
                </span>
              </div>
            </div>
            <span className="writing-row__arrow" aria-hidden="true">
              →
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
