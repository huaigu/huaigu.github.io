import { INTERESTS, t } from '../data/content';
import type { Lang } from '../data/types';
import { ConstellationCanvas } from '../threeui/ConstellationCanvas';

interface AboutSectionProps {
  lang: Lang;
  paused: boolean;
}

export function AboutSection({ lang, paused }: AboutSectionProps) {
  return (
    <section className="section-block about-band" id="about" aria-labelledby="about-title">
      <ConstellationCanvas paused={paused} />

      <div className="wrap about-grid">
        <div>
          <p className="section-eyebrow">
            {lang === 'zh' ? '04 / 代码仓库背后的我' : '04 / THE PERSON BEHIND THE REPOS'}
          </p>
          <h2 id="about-title" className="section-title">
            {lang === 'zh' ? (
              <>
                一个好奇，
                <br />
                牵出<em>下一个。</em>
              </>
            ) : (
              <>
                One curiosity
                <br />
                leads to <em>another.</em>
              </>
            )}
          </h2>

          <div className="identity-card">
            <div className="identity-monogram" aria-hidden="true">
              aw<span>↗</span>
            </div>
            <div>
              <strong>Alex Wang</strong>
              <span className="identity-card__sub">
                {lang === 'zh' ? 'GitHub 上叫 huaigu，也叫 Bojack' : 'huaigu on GitHub · also Bojack'}
              </span>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <p className="about-lead">
            {lang === 'zh'
              ? '我喜欢把有意思的想法，做成真正能用的东西。'
              : 'I like the part where an interesting idea becomes something you can actually use.'}
          </p>
          <p>
            {lang === 'zh'
              ? '我做 Solidity 合约、链上游戏、FHE 开发工具，也尝试让 AI 解决实际问题。碰到难点，就先做个 Demo 弄明白，再把学到的东西整理成工具、示例和笔记。'
              : 'My work spans Solidity contracts, on-chain games, FHE developer tools, and practical AI experiments. I build demos to understand the hard parts, then turn what I learn into tools, examples, and notes.'}
          </p>
          <p>
            {lang === 'zh'
              ? '这里有我自己做的项目，也有拿来研究和学习的 Fork。这些尝试，都记录了我是怎么一路探索过来的。'
              : "Some repositories are projects I've built. Others are forks I explore and learn from. Both belong here—the experiments are part of the story."}
          </p>

          <div className="interest-grid">
            {INTERESTS.map((interest) => (
              <div key={interest.en} className="interest-pill">
                {t(interest, lang)}
              </div>
            ))}
          </div>

          <a
            className="glass-cta"
            href="https://github.com/huaigu/huaigu"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{lang === 'zh' ? '在 GitHub 认识我' : 'Meet me on GitHub'}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
