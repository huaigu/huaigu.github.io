/**
 * Adapted from ThreeUI Community — ArticleHeadingDecode (MIT License, github.com/MengTo/threeui).
 * Kinetic scramble-decode reveal when section headings enter viewport.
 */
const POOL = '#%&@$/\\<>*+=~ABCDEFGHKMNPRSTUVWXYZ0123456789';

export function runDecodeEffect(element: HTMLElement, duration = 640): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const nodes: Array<{ node: Text; original: string }> = [];
  const walk = (node: Node) => {
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE && child.textContent?.trim()) {
        nodes.push({ node: child as Text, original: child.textContent });
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    }
  };
  walk(element);

  const total = nodes.reduce((acc, item) => acc + item.original.length, 0);
  if (!total) return () => {};

  const start = performance.now();
  let frame = 0;

  const tick = (now: number) => {
    const progress = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = 1 - Math.pow(1 - progress, 2);
    let budget = Math.floor(eased * total);

    for (const item of nodes) {
      const len = item.original.length;
      const revealed = Math.min(len, Math.max(0, budget));
      budget -= revealed;

      if (revealed >= len) {
        item.node.textContent = item.original;
        continue;
      }

      let out = item.original.slice(0, revealed);
      const scrambleCount = Math.min(len - revealed, 4);
      for (let i = 0; i < scrambleCount; i += 1) {
        const ch = item.original[revealed + i];
        out += ch === ' ' ? ' ' : POOL[(Math.random() * POOL.length) | 0];
      }
      out += item.original.slice(revealed + scrambleCount);
      item.node.textContent = out;
    }

    if (progress < 1) {
      frame = requestAnimationFrame(tick);
    }
  };

  frame = requestAnimationFrame(tick);
  return () => {
    if (frame) cancelAnimationFrame(frame);
    for (const item of nodes) item.node.textContent = item.original;
  };
}
