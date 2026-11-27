/**
 * Adapted from ThreeUI Community — AnimatedTopDock spring controller (MIT License, github.com/MengTo/threeui).
 */
export type TopDockOptions = {
  proximity: number;
  spring: number;
  damping: number;
  widthGrowth: number;
  heightGrowth: number;
  drop: number;
  disabled?: boolean;
};

type DockItemState = {
  element: HTMLElement;
  baseWidth: number;
  baseHeight: number;
  value: number;
  velocity: number;
  target: number;
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function createTopDockController(root: HTMLElement, getOptions: () => TopDockOptions) {
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const precisionQuery = window.matchMedia('(hover:hover) and (pointer:fine)');
  const items: DockItemState[] = Array.from(root.querySelectorAll<HTMLElement>('[data-dock-item]')).map((element) => ({
    element,
    baseWidth: 0,
    baseHeight: 0,
    value: 0,
    velocity: 0,
    target: 0,
  }));

  let enabled = false;
  let pointerActive = false;
  let dirty = false;
  let frame = 0;

  const canAnimate = () =>
    !getOptions().disabled && !reducedQuery.matches && root.clientWidth > 0 && window.innerWidth > 900 && precisionQuery.matches;

  const measure = () => {
    enabled = canAnimate();
    for (const state of items) {
      state.element.style.width = '';
      state.element.style.height = '';
      state.element.style.transform = '';
      state.element.dataset.dockNear = 'false';
    }
    for (const state of items) {
      const rect = state.element.getBoundingClientRect();
      state.baseWidth = rect.width;
      state.baseHeight = rect.height;
      state.value = 0;
      state.velocity = 0;
      state.target = 0;
    }
    pointerActive = false;
    dirty = false;
    root.dataset.dockState = enabled ? 'idle' : 'static';
  };

  const setTargets = (clientX: number) => {
    if (!enabled) return;
    const options = getOptions();
    const rects = items.map((state) => state.element.getBoundingClientRect());
    for (let index = 0; index < items.length; index += 1) {
      const rect = rects[index];
      const center = rect.left + rect.width * 0.5;
      const proximity = clamp(1 - Math.abs(clientX - center) / Math.max(1, options.proximity), 0, 1);
      const influence = proximity * proximity * (3 - 2 * proximity);
      items[index].target = influence;
      items[index].element.dataset.dockNear = influence > 0.12 ? 'true' : 'false';
    }
    pointerActive = true;
    dirty = true;
    root.dataset.dockState = 'active';
  };

  const reset = () => {
    pointerActive = false;
    dirty = true;
    items.forEach((state) => {
      state.target = 0;
      state.element.dataset.dockNear = 'false';
    });
  };

  const applyLayout = () => {
    const options = getOptions();
    for (const state of items) {
      const value = clamp(state.value, 0, 1.08);
      const extraWidth = Math.min(options.widthGrowth, state.baseWidth * 0.18);
      state.element.style.width = `${(state.baseWidth + extraWidth * value).toFixed(2)}px`;
      state.element.style.height = `${(state.baseHeight + options.heightGrowth * value).toFixed(2)}px`;
      state.element.style.transform = `translateY(${(value * options.drop).toFixed(2)}px)`;
    }
  };

  const draw = () => {
    if (enabled && dirty) {
      const options = getOptions();
      let moving = false;
      for (const state of items) {
        state.velocity += (state.target - state.value) * options.spring;
        state.velocity *= options.damping;
        state.value += state.velocity;
        if (Math.abs(state.target - state.value) < 0.001 && Math.abs(state.velocity) < 0.001) {
          state.value = state.target;
          state.velocity = 0;
        } else {
          moving = true;
        }
      }
      applyLayout();
      if (!moving) {
        dirty = false;
        if (items.every((state) => state.target === 0)) root.dataset.dockState = 'idle';
      }
    }
    frame = requestAnimationFrame(draw);
  };

  const onPointerMove = (event: PointerEvent) => setTargets(event.clientX);
  const onWindowPointerMove = (event: PointerEvent) => {
    if (!pointerActive) return;
    const rootRect = root.getBoundingClientRect();
    const outside =
      event.clientX < rootRect.left - 12 ||
      event.clientX > rootRect.right + 12 ||
      event.clientY < rootRect.top - 12 ||
      event.clientY > rootRect.bottom + 24;
    if (outside) reset();
  };

  let released = false;
  document.fonts?.ready.then(() => {
    if (!released) measure();
  });

  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(root.parentElement ?? root);
  root.addEventListener('pointermove', onPointerMove);
  root.addEventListener('pointerleave', reset);
  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  reducedQuery.addEventListener('change', measure);
  precisionQuery.addEventListener('change', measure);
  measure();
  frame = requestAnimationFrame(draw);

  return () => {
    released = true;
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    root.removeEventListener('pointermove', onPointerMove);
    root.removeEventListener('pointerleave', reset);
    window.removeEventListener('pointermove', onWindowPointerMove);
    reducedQuery.removeEventListener('change', measure);
    precisionQuery.removeEventListener('change', measure);
    for (const state of items) {
      state.element.style.width = '';
      state.element.style.height = '';
      state.element.style.transform = '';
      delete state.element.dataset.dockNear;
    }
  };
}
