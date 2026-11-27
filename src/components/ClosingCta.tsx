import type { Lang } from '../data/types';
import { LiquidMetalButton } from '../threeui/LiquidMetalButton';
import { SemanticBloom } from '../threeui/SemanticBloom';

interface ClosingCtaProps {
  lang: Lang;
  paused: boolean;
}

export function ClosingCta({ lang, paused }: ClosingCtaProps) {
  const bloomLines: [string, string] =
    lang === 'zh' ? ['一起做点', '有意思的东西。'] : ["Let's build", 'something interesting.'];

  return (
    <>
      <section className="closing-section" aria-label={lang === 'zh' ? '联系与开源' : 'Connect on GitHub'}>
        <div className="wrap">
          <p className="closing-eyebrow">
            {lang === 'zh' ? '总有下一个值得探索的想法。' : 'ALWAYS ANOTHER IDEA WORTH EXPLORING.'}
          </p>

          <SemanticBloom lines={bloomLines} paused={paused} />

          <div className="closing-bottom">
            <p>
              {lang === 'zh'
                ? '看看代码，关注一次实验，或者在 GitHub 上聊聊。'
                : 'Find my code, follow an experiment, or start a conversation on GitHub.'}
            </p>
            <LiquidMetalButton
              href="https://github.com/huaigu"
              target="_blank"
              rel="noopener noreferrer"
              paused={paused}
            >
              <span>{lang === 'zh' ? '在 GitHub 找到我' : 'Find me on GitHub'}</span>
              <span aria-hidden="true">↗</span>
            </LiquidMetalButton>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap site-footer__inner">
          <a href="#top" className="footer-brand">
            huaigu<span>/</span>Alex Wang
          </a>
          <span className="footer-note">
            {lang === 'zh' ? '因好奇而创造，在开源中分享。' : 'Built with curiosity. Shared in the open.'}
          </span>
          <a href="#top" className="footer-top">
            {lang === 'zh' ? '回到顶部 ↑' : 'Back to top ↑'}
          </a>
        </div>
      </footer>
    </>
  );
}
