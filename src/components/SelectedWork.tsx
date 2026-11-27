import { useCallback, type MouseEvent } from 'react';
import type { Lang } from '../data/types';
import { CrtArcade } from '../threeui/CrtArcade';
import { DotMatrix } from '../threeui/DotMatrix';
import { EmeraldHorizon } from '../threeui/EmeraldHorizon';
import { PortalField } from '../threeui/PortalField';
import { StreamConvergence } from '../threeui/StreamConvergence';

interface SelectedWorkProps {
  lang: Lang;
  paused: boolean;
}

export function SelectedWork({ lang, paused }: SelectedWorkProps) {
  const onCardPointer = useCallback((event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, []);

  return (
    <section className="section-block wrap" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">{lang === 'zh' ? '01 / 精选作品' : '01 / SELECTED WORK'}</p>
          <h2 id="work-title" className="section-title">
            {lang === 'zh' ? (
              <>
                每个想法，
                <br />
                <span className="muted">都有点真东西。</span>
              </>
            ) : (
              <>
                Ideas with
                <br />
                <span className="muted">something to show.</span>
              </>
            )}
          </h2>
        </div>
        <p className="section-aside">
          {lang === 'zh'
            ? '创作者平台、加密预测，还有适合一起玩的游戏。从我的项目里，选出这五个。'
            : 'Creator platforms, encrypted predictions, and games made to be played together. Five projects from my workbench.'}
        </p>
      </div>

      <div className="work-grid">
        {/* 01 / ShelbyFans — Full-width Cinema Feature */}
        <article className="project-card project-card--wide" onMouseMove={onCardPointer}>
          <div className="project-stage">
            <StreamConvergence paused={paused} />
            <div className="project-stage__scrim" aria-hidden="true" />
            <div className="stage-kicker">
              <span>{lang === 'zh' ? '视频 · 创作者 · APTOS' : 'VIDEO · CREATORS · APTOS'}</span>
              <span>STREAM CONVERGENCE</span>
            </div>

            <div className="stage-center">
              <div className="shelby-hud">
                <div className="shelby-hud__top">
                  <div>
                    shelby<span>fans</span>
                  </div>
                  <span className="shelby-hud__badge">
                    {lang === 'zh' ? '创作者工作室' : 'CREATOR STUDIO'}
                  </span>
                </div>
                <div className="shelby-hud__screen">
                  <span className="shelby-hud__play">▶</span>
                  <span className="shelby-hud__quote">
                    {lang === 'zh' ? (
                      <>
                        拍下来。
                        <br />
                        分享出去。
                      </>
                    ) : (
                      <>
                        Make it.
                        <br />
                        Share it.
                      </>
                    )}
                  </span>
                </div>
                <div className="shelby-hud__foot">
                  <span>{lang === 'zh' ? '基于 SHELBY PROTOCOL' : 'POWERED BY SHELBY PROTOCOL'}</span>
                  <span>00:00 / ∞</span>
                </div>
              </div>
            </div>

            <div className="stage-foot">
              <span>{lang === 'zh' ? '给创作者的视频一个新去处' : 'A NEW HOME FOR CREATOR VIDEO'}</span>
              <span>01 / 05</span>
            </div>
          </div>

          <div className="project-body">
            <div className="project-tags">
              <span>{lang === 'zh' ? '视频 / 创作者平台' : 'VIDEO / CREATOR PLATFORMS'}</span>
              <span>01</span>
            </div>
            <h3>ShelbyFans</h3>
            <p>
              {lang === 'zh'
                ? '基于 Shelby Protocol 和 Aptos 的视频订阅与播放平台。探索直接上传、钱包访问，以及创作者分享作品的新方式。'
                : 'A video subscription and playback platform built on Shelby Protocol and Aptos. Exploring direct uploads, wallet-based access, and new ways for creators to share their work.'}
            </p>
            <div className="project-chips">
              <span>{lang === 'zh' ? '创作者上传' : 'Creator uploads'}</span>
              <span>{lang === 'zh' ? '内容发现' : 'Content discovery'}</span>
              <span>{lang === 'zh' ? '视频订阅' : 'Video subscriptions'}</span>
            </div>
            <div className="project-footer">
              <span>Next.js · Shelby · Aptos</span>
              <span className="project-badge">{lang === 'zh' ? '开发网原型' : 'Devnet prototype'}</span>
            </div>
            <p className="private-note">{lang === 'zh' ? '源码未公开' : 'Private source'}</p>
          </div>
        </article>

        {/* 02 / UpDown60 */}
        <article className="project-card" onMouseMove={onCardPointer}>
          <a
            href="https://github.com/huaigu/UpDown60"
            target="_blank"
            rel="noopener noreferrer"
            className="project-stage"
            tabIndex={-1}
            aria-hidden="true"
          >
            <EmeraldHorizon paused={paused} />
            <div className="project-stage__scrim" />
            <div className="stage-kicker">
              <span>{lang === 'zh' ? '两个方向，一轮见分晓' : 'TWO DIRECTIONS · ONE ROUND'}</span>
              <span>EMERALD HORIZON</span>
            </div>
            <div className="stage-center">
              <div className="updown-hud">
                <span className="updown-dir updown-dir--up">
                  ↗<small>{lang === 'zh' ? '涨' : 'UP'}</small>
                </span>
                <div className="updown-clock">
                  <strong>60</strong>
                  <span>{lang === 'zh' ? '分钟一轮' : 'MIN ROUNDS'}</span>
                </div>
                <span className="updown-dir updown-dir--down">
                  ↘<small>{lang === 'zh' ? '跌' : 'DOWN'}</small>
                </span>
              </div>
            </div>
            <div className="stage-foot">
              <span>{lang === 'zh' ? '加密选择 · 链上揭晓' : 'ENCRYPTED CHOICE · ON-CHAIN REVEAL'}</span>
              <span>02 / 05</span>
            </div>
          </a>

          <div className="project-body">
            <div className="project-tags">
              <span>{lang === 'zh' ? 'FHE / 预测实验' : 'FHE / PREDICTION EXPERIMENT'}</span>
              <span>02</span>
            </div>
            <h3>
              <a href="https://github.com/huaigu/UpDown60" target="_blank" rel="noopener noreferrer">
                <span>UpDown60</span>
                <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>
              {lang === 'zh'
                ? '一个以 60 分钟为一轮的比特币涨跌预测 Demo。选择的方向在揭晓前保持加密，每轮通过 Chainlink 价格数据在 Sepolia 上结算。'
                : 'A Bitcoin up-or-down prediction demo with 60-minute rounds. Directions stay encrypted until reveal, with Chainlink price data settling each round on Sepolia.'}
            </p>
            <div className="project-footer">
              <span>Zama FHEVM · Next.js · Chainlink</span>
              <span className="project-badge">{lang === 'zh' ? 'Sepolia 演示' : 'Sepolia demo'}</span>
            </div>
          </div>
        </article>

        {/* 03 / Number Verse Arena */}
        <article className="project-card" onMouseMove={onCardPointer}>
          <a
            href="https://github.com/huaigu/number-verse-arena"
            target="_blank"
            rel="noopener noreferrer"
            className="project-stage"
            tabIndex={-1}
            aria-hidden="true"
          >
            <DotMatrix paused={paused} />
            <div className="project-stage__scrim" />
            <div className="stage-kicker">
              <span>{lang === 'zh' ? '小数字，大博弈' : 'SMALL NUMBERS · BIG MIND GAMES'}</span>
              <span>DOT MATRIX</span>
            </div>
            <div className="stage-center">
              <div className="number-hud">
                <span className="num-tile num-tile--1">
                  07<small>{lang === 'zh' ? '你的选择' : 'YOUR MOVE'}</small>
                </span>
                <span className="num-tile num-tile--2">
                  ?<small>{lang === 'zh' ? '隐藏密文' : 'HIDDEN'}</small>
                </span>
                <span className="num-tile num-tile--3">
                  23<small>{lang === 'zh' ? '竞技场' : 'ARENA'}</small>
                </span>
              </div>
            </div>
            <div className="stage-foot">
              <span>{lang === 'zh' ? '加密游戏的一次实验' : 'AN EXPERIMENT IN ENCRYPTED PLAY'}</span>
              <span>03 / 05</span>
            </div>
          </a>

          <div className="project-body">
            <div className="project-tags">
              <span>{lang === 'zh' ? 'FHE / 多人游戏' : 'FHE / MULTIPLAYER GAMES'}</span>
              <span>03</span>
            </div>
            <h3>
              <a href="https://github.com/huaigu/number-verse-arena" target="_blank" rel="noopener noreferrer">
                <span>Number Verse Arena</span>
                <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>
              {lang === 'zh'
                ? '选一个数字，希望没人和你选的一样。这款多人 Web3 游戏用 Zama FHEVM 探索加密选择，选中独一无二的数字，就能分享奖池。'
                : 'Pick a number. Hope nobody else picks it. A multiplayer Web3 game exploring encrypted choices with Zama FHEVM, where unique numbers share the prize pool.'}
            </p>
            <div className="project-footer">
              <span>React · Zama FHEVM · Solidity</span>
              <span className="project-badge">{lang === 'zh' ? '测试网实验' : 'Testnet experiment'}</span>
            </div>
          </div>
        </article>

        {/* 04 / ProofQuest */}
        <article className="project-card" onMouseMove={onCardPointer}>
          <a
            href="https://github.com/huaigu/proofquest-web3-adventures"
            target="_blank"
            rel="noopener noreferrer"
            className="project-stage"
            tabIndex={-1}
            aria-hidden="true"
          >
            <PortalField paused={paused} />
            <div className="project-stage__scrim" />
            <div className="stage-kicker">
              <span>{lang === 'zh' ? '完成任务，拿出证明' : 'DO THE QUEST · SHOW THE PROOF'}</span>
              <span>PORTAL FIELD</span>
            </div>
            <div className="stage-center">
              <div className="proof-hud">
                <span className="proof-node">
                  <i>01</i>
                  <b>{lang === 'zh' ? '任务' : 'Quest'}</b>
                  <small>{lang === 'zh' ? '接受挑战' : 'CHALLENGE'}</small>
                </span>
                <span className="proof-arrow">→</span>
                <span className="proof-node proof-node--main">
                  <i>✓</i>
                  <b>{lang === 'zh' ? '证明' : 'Proof'}</b>
                  <small>{lang === 'zh' ? 'zkTLS 验证' : 'ZKTLS VERIFY'}</small>
                </span>
                <span className="proof-arrow">→</span>
                <span className="proof-node">
                  <i>03</i>
                  <b>{lang === 'zh' ? '奖励' : 'Reward'}</b>
                  <small>{lang === 'zh' ? '链上发放' : 'ON-CHAIN'}</small>
                </span>
              </div>
            </div>
            <div className="stage-foot">
              <span>{lang === 'zh' ? '线上任务 → 链上奖励' : 'ONLINE TASKS → ON-CHAIN REWARDS'}</span>
              <span>04 / 05</span>
            </div>
          </a>

          <div className="project-body">
            <div className="project-tags">
              <span>{lang === 'zh' ? 'ZKTLS / WEB3 任务' : 'ZKTLS / WEB3 QUESTS'}</span>
              <span>04</span>
            </div>
            <h3>
              <a href="https://github.com/huaigu/proofquest-web3-adventures" target="_blank" rel="noopener noreferrer">
                <span>ProofQuest</span>
                <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>
              {lang === 'zh'
                ? '把线上任务与链上奖励连接起来的任务平台。通过 React 界面、Fastify 后端和 Solidity 合约，探索用 zkTLS 验证任务完成情况。'
                : 'A quest platform connecting online tasks with on-chain rewards. A React interface, Fastify backend, and Solidity contracts explore task verification with zkTLS.'}
            </p>
            <div className="project-footer">
              <span>React · Fastify · Solidity · zkTLS</span>
              <span className="project-badge">{lang === 'zh' ? '非 Fork 仓库' : 'Source repo'}</span>
            </div>
          </div>
        </article>

        {/* 05 / Neon Snake Glitch Arena — Live Curved CRT Shader! */}
        <article className="project-card" id="project-neon-snake" onMouseMove={onCardPointer}>
          <a
            href="https://github.com/huaigu/neon-snake-glitch-arena"
            target="_blank"
            rel="noopener noreferrer"
            className="project-stage"
            tabIndex={-1}
            aria-hidden="true"
          >
            <CrtArcade paused={paused} />
            <div className="stage-kicker">
              <span>{lang === 'zh' ? '街机游戏，一起玩才过瘾' : 'THE ARCADE IS BETTER TOGETHER'}</span>
              <span>WEBGL CRT</span>
            </div>
            <div className="stage-foot">
              <span>{lang === 'zh' ? '再来一局？' : 'ONE MORE ROUND?'}</span>
              <span>05 / 05</span>
            </div>
          </a>

          <div className="project-body">
            <div className="project-tags">
              <span>{lang === 'zh' ? '多人 / 街机' : 'MULTIPLAYER / ARCADE'}</span>
              <span>05</span>
            </div>
            <h3>
              <a href="https://github.com/huaigu/neon-snake-glitch-arena" target="_blank" rel="noopener noreferrer">
                <span>Neon Snake Glitch Arena</span>
                <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>
              {lang === 'zh'
                ? '给贪吃蛇加上霓虹画面、多人房间和实时观战。可以用钱包登录，也可以直接以游客身份加入，由 Multisynq 完成实时同步。'
                : 'A multiplayer take on Snake with neon visuals, shared rooms, and live spectators. Join with a wallet or as a guest, with real-time sync powered by Multisynq.'}
            </p>
            <div className="project-footer">
              <span>React · Multisynq · TypeScript</span>
              <span className="project-badge">{lang === 'zh' ? '多人游戏' : 'Multiplayer game'}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
