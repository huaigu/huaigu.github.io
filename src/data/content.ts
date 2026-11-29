import type { Lang, PillarId } from './types';

export interface BiText {
  en: string;
  zh: string;
}

export const t = (bi: BiText, lang: Lang): string => (lang === 'zh' ? bi.zh : bi.en);

export const META_COPY = {
  title: {
    en: 'Alex Wang · huaigu — Curiosity, made real.',
    zh: 'Alex Wang · huaigu — 让好奇心成为现实。',
  },
  description: {
    en: 'Alex Wang, also known as Bojack / huaigu. AI agents, encrypted applications, on-chain games, and developer tools. Explore the work and the complete public repository archive.',
    zh: 'Alex Wang，也叫 Bojack / huaigu。探索 AI 智能体、加密应用、链上游戏和开发工具，了解我的作品与全部公开代码仓库。',
  },
};

export const TYPEWRITER_PHRASES: Record<Lang, readonly string[]> = {
  en: ['AI that takes action.', 'Games with a private side.', 'Tools for curious builders.'],
  zh: ['会行动的 AI 智能体。', '把选择藏好的加密游戏。', '给好奇开发者的实用工具。'],
};

export interface PillarMeta {
  id: PillarId;
  symbol: string;
  hotkey: string;
  index: BiText;
  label: BiText;
  caption: BiText;
  stack: BiText;
  linkHref: string;
  linkLabel: BiText;
  shaderTag: BiText;
  telemetry: BiText;
  flow: readonly [BiText, BiText, BiText];
  accent: string;
}

export const HERO_PILLARS: readonly PillarMeta[] = [
  {
    id: 'ai',
    symbol: '⌘',
    hotkey: '1',
    index: { en: '01 / AI NETWORK · WORKFLOWS', zh: '01 / AI 神经网络与工作流' },
    label: { en: 'AI network', zh: 'AI 网络' },
    caption: { en: 'Classify. Check. Route.', zh: '识别意图，判断置信度，再分流。' },
    stack: { en: 'Python · FastAPI · Agent routing', zh: 'Python · FastAPI · 智能体路由' },
    linkHref: '#applied-ai',
    linkLabel: { en: 'Explore the Laya examples', zh: '查看 Laya 实战示例' },
    shaderTag: { en: 'NEURAL MESH', zh: '神经突触网' },
    telemetry: { en: '11K NODES · LIVE SYNAPSES', zh: '1.1万节点 · 实时突触脉冲' },
    flow: [
      { en: 'INTENT', zh: '意图识别' },
      { en: 'SCORE 0.94', zh: '置信 0.94' },
      { en: 'AUTO-ROUTE', zh: '自动分流' },
    ],
    accent: '#5eead4',
  },
  {
    id: 'privacy',
    symbol: '◈',
    hotkey: '2',
    index: { en: '02 / PRIVATE NETWORK · FHE', zh: '02 / 隐私网络与密态计算' },
    label: { en: 'Private network', zh: '隐私网络' },
    caption: { en: 'Keep the choice encrypted.', zh: '让选择留在密文里。' },
    stack: { en: 'Solidity · Zama FHEVM · zkTLS', zh: 'Solidity · Zama FHEVM · zkTLS' },
    linkHref: '#work',
    linkLabel: { en: 'Explore privacy projects', zh: '查看隐私计算项目' },
    shaderTag: { en: 'CHROME VAULT', zh: '零知液态金库' },
    telemetry: { en: 'GYROID SDF · ZK ORBITALS', zh: '陀螺晶格 · 零知识星环' },
    flow: [
      { en: 'INPUT', zh: '明文输入' },
      { en: 'FHE CIPHER', zh: '同态密文' },
      { en: 'ZK SETTLE', zh: '零知结算' },
    ],
    accent: '#a78bfa',
  },
  {
    id: 'play',
    symbol: '◎',
    hotkey: '3',
    index: { en: '03 / REAL-TIME PLAY · SYNC', zh: '03 / 实时竞技与共享状态' },
    label: { en: 'Real-time play', zh: '实时游戏' },
    caption: { en: 'Shared worlds. Live state.', zh: '共享世界，实时同步。' },
    stack: { en: 'TypeScript · React · Multisynq', zh: 'TypeScript · React · Multisynq' },
    linkHref: '#project-neon-snake',
    linkLabel: { en: 'Explore multiplayer work', zh: '查看多人游戏项目' },
    shaderTag: { en: 'HYPER ARENA', zh: '跃迁竞技场' },
    telemetry: { en: 'SYNTH GRID · 60HZ TUNNEL', zh: '霓虹网格 · 60HZ 同步场' },
    flow: [
      { en: 'INPUT <8MS', zh: '极速输入' },
      { en: 'MULTISYNQ', zh: '状态同步' },
      { en: '60HZ ROOM', zh: '实时房间' },
    ],
    accent: '#fbbf24',
  },
];

export const MARQUEE_ITEMS: readonly BiText[] = [
  { en: 'AI AGENTS', zh: 'AI 智能体' },
  { en: 'TYPESCRIPT', zh: 'TYPESCRIPT' },
  { en: 'SOLIDITY', zh: 'SOLIDITY' },
  { en: 'FHEVM', zh: '全同态加密 FHE' },
  { en: 'ZKTLS', zh: 'ZKTLS 证明' },
  { en: 'GAME SYSTEMS', zh: '游戏系统' },
  { en: 'FASTAPI', zh: 'FASTAPI' },
  { en: 'OPEN SOURCE', zh: '开源探索' },
];

export interface LayaDemoTicket {
  id: string;
  text: BiText;
  intent: BiText;
  confidence: number;
  route: BiText;
  status: 'auto' | 'review';
  stage: 'layers' | 'nodes' | 'flow';
  auditCode: string;
}

export const LAYA_DEMO_TICKETS: readonly LayaDemoTicket[] = [
  {
    id: 'transfer',
    text: { en: '“My transfer hasn’t arrived.”', zh: '“我的转账还没到账。”' },
    intent: { en: 'payment.transfer_delay', zh: '支付 · 转账延迟排查' },
    confidence: 0.94,
    route: { en: 'POST /v1/routes/payments-priority', zh: '自动分流 → 支付高优处理队列' },
    status: 'auto',
    stage: 'layers',
    auditCode: 'AUDIT#94A · PASS >= 0.85',
  },
  {
    id: 'invoice',
    text: { en: '“Need a corporate VAT invoice reissued.”', zh: '“帮我重开一张企业增值税发票。”' },
    intent: { en: 'billing.invoice_reissue', zh: '账务 · 发票重开申请' },
    confidence: 0.89,
    route: { en: 'POST /v1/routes/billing-selfservice', zh: '自动分流 → 账务自助工单接口' },
    status: 'auto',
    stage: 'flow',
    auditCode: 'AUDIT#89B · PASS >= 0.85',
  },
  {
    id: 'ambiguous',
    text: { en: '“My account looks weird after changing phones.”', zh: '“换了手机之后账号好像有点不太对劲。”' },
    intent: { en: 'security.device_binding_uncertain', zh: '风控 · 设备异常（置信度不足）' },
    confidence: 0.62,
    route: { en: 'FLAG /v1/triage/human-escalation', zh: '置信度拦截 → 人工复核与数据审计' },
    status: 'review',
    stage: 'nodes',
    auditCode: 'AUDIT#62C · FLAG < 0.85',
  },
];

export const INTERESTS: readonly BiText[] = [
  { en: 'AI agents & workflows', zh: 'AI 智能体与工作流' },
  { en: 'Privacy with FHE / ZK', zh: 'FHE / ZK 隐私技术' },
  { en: 'Web3 & on-chain games', zh: 'Web3 与链上游戏' },
  { en: 'Tools for other builders', zh: '给开发者的工具' },
];

export const REPO_CATEGORIES: readonly { id: string; label: BiText }[] = [
  { id: 'all', label: { en: 'Everything', zh: '全部' } },
  { id: 'ai', label: { en: 'AI & agents', zh: 'AI 与智能体' } },
  { id: 'web3', label: { en: 'Web3 & privacy', zh: 'Web3 与隐私' } },
  { id: 'tools', label: { en: 'Developer tools', zh: '开发工具' } },
  { id: 'creative', label: { en: 'Creative & play', zh: '创意与游戏' } },
];
