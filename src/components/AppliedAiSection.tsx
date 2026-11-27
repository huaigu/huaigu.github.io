import { useState } from 'react';
import { LAYA_DEMO_TICKETS, t } from '../data/content';
import type { Lang } from '../data/types';
import { DiagnosticsCanvas, type DiagnosticVariant } from '../threeui/DiagnosticsCanvas';
import { LiquidMetalButton } from '../threeui/LiquidMetalButton';

interface AppliedAiSectionProps {
  lang: Lang;
  paused: boolean;
}

const STEPS: ReadonlyArray<{
  num: string;
  stage: DiagnosticVariant;
  title: { en: string; zh: string };
  desc: { en: string; zh: string };
}> = [
  {
    num: '01',
    stage: 'layers',
    title: { en: 'Understand the intent', zh: '理解意图' },
    desc: {
      en: 'Classify the request and inspect the prediction.',
      zh: '给请求分类，并检查模型的预测结果。',
    },
  },
  {
    num: '02',
    stage: 'nodes',
    title: { en: 'Check the confidence', zh: '检查置信度' },
    desc: {
      en: 'Apply routing thresholds and flag uncertain cases.',
      zh: '按阈值分流，把拿不准的情况标出来。',
    },
  },
  {
    num: '03',
    stage: 'flow',
    title: { en: 'Make it usable', zh: '让它真正可用' },
    desc: {
      en: 'Connect service endpoints, business rules, and audits.',
      zh: '接上服务接口、业务规则和审计记录。',
    },
  },
];

export function AppliedAiSection({ lang, paused }: AppliedAiSectionProps) {
  const [ticketIdx, setTicketIdx] = useState(0);
  const [diagMode, setDiagMode] = useState<DiagnosticVariant>('layers');

  const ticket = LAYA_DEMO_TICKETS[ticketIdx];

  const handleTicketSelect = (index: number) => {
    setTicketIdx(index);
    setDiagMode(LAYA_DEMO_TICKETS[index].stage);
  };

  return (
    <section className="section-block laya-section" id="applied-ai" aria-labelledby="laya-title">
      <div className="wrap laya-grid">
        <div className="laya-copy">
          <p className="section-eyebrow">{lang === 'zh' ? '02 / AI 实践' : '02 / APPLIED AI'}</p>
          <h2 id="laya-title" className="section-title">
            {lang === 'zh' ? (
              <>
                从模型预测，
                <br />
                到<em>真正能用的流程。</em>
              </>
            ) : (
              <>
                From a prediction
                <br />
                to a <em>practical workflow.</em>
              </>
            )}
          </h2>
          <p className="laya-subtitle">{lang === 'zh' ? '把 Laya 用起来' : 'Laya, in practice'}</p>
          <p>
            {lang === 'zh'
              ? '模型给工单分好类之后，接下来做什么？这组实战示例把中文意图分类、置信度检查、分流规则、数据审计和 FastAPI 服务串了起来。'
              : 'What happens after a model classifies a support ticket? These hands-on examples connect Chinese-language intent classification to confidence checks, routing rules, data audits, and a FastAPI service.'}
          </p>
          <p>
            {lang === 'zh'
              ? '从 Notebook 里的模型，到业务里能用的流程。这是一组小而实用的示例，配有中英文说明。'
              : 'A small, practical collection for taking a model out of a notebook and into a business workflow—with English and Chinese guides.'}
          </p>

          <div className="laya-actions">
            <LiquidMetalButton
              href="https://github.com/huaigu/laya-article-examples"
              target="_blank"
              rel="noopener noreferrer"
              paused={paused}
            >
              <span>{lang === 'zh' ? '查看 Laya 实战示例' : 'Explore the Laya examples'}</span>
              <span aria-hidden="true">↗</span>
            </LiquidMetalButton>
          </div>
        </div>

        {/* Interactive Laya Diagnostics Console powered by ThreeUI DiagnosticsPanel */}
        <div className="laya-console">
          <div className="laya-console__top">
            <span>{lang === 'zh' ? '示例管道 · 交互演示' : 'INSIDE THE EXAMPLES · INTERACTIVE'}</span>
            <span>PYTHON / FASTAPI</span>
          </div>

          <div
            className="laya-ticket-picker"
            role="group"
            aria-label={lang === 'zh' ? '选择一条测试工单' : 'Pick a sample ticket'}
          >
            {LAYA_DEMO_TICKETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="laya-ticket-btn"
                aria-pressed={ticketIdx === idx}
                onClick={() => handleTicketSelect(idx)}
              >
                {lang === 'zh' ? `工单 #0${idx + 1}` : `Ticket #0${idx + 1}`}
              </button>
            ))}
          </div>

          <div className="laya-split">
            <div className="laya-diag-box">
              <DiagnosticsCanvas variant={diagMode} paused={paused} />
              <span className="laya-diag-label">
                {diagMode === 'layers'
                  ? 'LAYERS // CLASSIFY'
                  : diagMode === 'nodes'
                    ? 'NODES // THRESHOLD'
                    : 'FLOW // FASTAPI'}
              </span>
            </div>

            <div className="laya-trace" aria-live="polite">
              <div>
                <div className="laya-trace__row" style={{ marginBottom: 8 }}>
                  <span>{lang === 'zh' ? '客户请求' : 'CUSTOMER REQUEST'}</span>
                  <span>{ticket.auditCode}</span>
                </div>
                <p className="laya-trace__quote">{t(ticket.text, lang)}</p>
              </div>

              <div>
                <div className="laya-trace__row" style={{ marginBottom: 6 }}>
                  <span>{lang === 'zh' ? '意图预测' : 'INTENT'}</span>
                  <strong>{t(ticket.intent, lang)}</strong>
                </div>
                <div className="laya-trace__row" style={{ marginBottom: 6 }}>
                  <span>{lang === 'zh' ? '置信度' : 'CONFIDENCE'}</span>
                  <strong>{Math.round(ticket.confidence * 100)}%</strong>
                </div>
                <div className="laya-confidence-bar">
                  <div
                    className={`laya-confidence-fill ${ticket.status === 'auto' ? 'is-auto' : 'is-review'}`}
                    style={{ width: `${Math.round(ticket.confidence * 100)}%` }}
                  />
                </div>
              </div>

              <div className={`laya-route-pill ${ticket.status === 'review' ? 'is-review' : ''}`}>
                {t(ticket.route, lang)}
              </div>
            </div>
          </div>

          <div className="laya-steps" role="group" aria-label={lang === 'zh' ? '流程阶段' : 'Pipeline stages'}>
            {STEPS.map((step) => (
              <button
                key={step.num}
                type="button"
                className={`laya-step${diagMode === step.stage ? ' is-active' : ''}`}
                onClick={() => setDiagMode(step.stage)}
              >
                <span className="laya-step__num">{step.num}</span>
                <strong>{t(step.title, lang)}</strong>
                <p>{t(step.desc, lang)}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
