/**
 * Adapted from ThreeUI Community — AnimatedTopDock spring controller (MIT License, github.com/MengTo/threeui).
 * Enhanced for Obsidian Signal with GPU-only magnetic proximity physics (zero layout thrashing)
 * and spring-smoothed chromatic border spotlight tracking.
 */
export type TopDockOptions = {
  proximity: number;
  spring: number;
  damping: number;
  pullX: number;
  liftY: number;
  scaleBoost: number;
  disabled?: boolean;
};

type DockItemState = {
  element: HTMLElement;
  centerX: number;
  centerY: number;
  value: number;
  velocity: number;
  target: number;
  shiftX: number;
  shiftVelocity: number;
  targetShiftX: number;
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function createTopDockController(root: HTMLElement, getOptions: () => TopDockOptions) {
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const precisionQuery = window.matchMedia('(hover:hover) and (pointer:fine)');

  let items: DockItemState[] = [];
  let pods: HTMLElement[] = [];
  let rootRect = root.getBoundingClientRect();
  let enabled = false;
  let pointerActive = false;
  let dirty = false;
  let frame = 0;

  // Smooth spotlight coordinates relative to root
  let spotX = rootRect.width * 0.5;
  let spotY = rootRect.height * 0.5;
  let targetSpotX = spotX;
  let targetSpotY = spotY;
  let spotAlpha = 0;
  let targetSpotAlpha = 0;

  const collectItems = () => {
    const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-dock-item]'));
    pods = Array.from(root.querySelectorAll<HTMLElement>('[data-dock-pod]'));
    items = elements.map((element) => ({
      element,
      centerX: 0,
      centerY: 0,
      value: 0,
      velocity: 0,
      target: 0,
      shiftX: 0,
      shiftVelocity: 0,
      targetShiftX: 0,
    }));
  };

  const canAnimate = () =>
    !getOptions().disabled &&
    !reducedQuery.matches &&
    root.clientWidth > 0 &&
    window.innerWidth > 900 &&
    precisionQuery.matches;

  const measure = () => {
    if (items.length === 0) collectItems();
    enabled = canAnimate();
    for (const state of items) {
      state.element.style.transform = '';
      state.element.style.removeProperty('--dock-focus');
      state.element.dataset.dockNear = 'false';
      state.value = 0;
      state.velocity = 0;
      state.target = 0;
      state.shiftX = 0;
      state.shiftVelocity = 0;
      state.targetShiftX = 0;
    }
    rootRect = root.getBoundingClientRect();
    for (const state of items) {
      const rect = state.element.getBoundingClientRect();
      state.centerX = rect.left + rect.width * 0.5;
      state.centerY = rect.top + rect.height * 0.5;
    }
    pointerActive = false;
    targetSpotAlpha = 0;
    dirty = true;
    root.dataset.dockState = enabled ? 'idle' : 'static';
  };

  const refreshCenters = () => {
    rootRect = root.getBoundingClientRect();
    for (const state of items) {
      const rect = state.element.getBoundingClientRect();
      // Subtract current GPU translation so centers stay anchored to layout rest position
      state.centerX = rect.left - state.shiftX + rect.width * 0.5;
      state.centerY = rect.top + rect.height * 0.5;
    }
  };

  const setTargets = (clientX: number, clientY: number) => {
    rootRect = root.getBoundingClientRect();
    targetSpotX = clientX - rootRect.left;
    targetSpotY = clientY - rootRect.top;
    targetSpotAlpha = 1;

    if (!enabled) {
      root.style.setProperty('--spot-x', `${targetSpotX.toFixed(1)}px`);
      root.style.setProperty('--spot-y', `${targetSpotY.toFixed(1)}px`);
      root.style.setProperty('--spot-alpha', '0.85');
      for (const pod of pods) {
        pod.style.setProperty('--pod-spot-x', `${(targetSpotX - pod.offsetLeft).toFixed(1)}px`);
        pod.style.setProperty('--pod-spot-y', `${(targetSpotY - pod.offsetTop).toFixed(1)}px`);
      }
      return;
    }

    if (!pointerActive) refreshCenters();
    const options = getOptions();

    for (let index = 0; index < items.length; index += 1) {
      const state = items[index];
      const dx = clientX - state.centerX;
      const dy = clientY - state.centerY;
      const dist = Math.hypot(dx, dy * 1.35);
      const proximity = clamp(1 - dist / Math.max(1, options.proximity), 0, 1);
      const influence = proximity * proximity * (3 - 2 * proximity);
      state.target = influence;
      state.targetShiftX = clamp(dx * 0.08, -options.pullX, options.pullX) * influence;
      state.element.dataset.dockNear = influence > 0.18 ? 'true' : 'false';
    }

    pointerActive = true;
    dirty = true;
    root.dataset.dockState = 'active';
  };

  const reset = () => {
    pointerActive = false;
    targetSpotAlpha = 0;
    dirty = true;
    for (const state of items) {
      state.target = 0;
      state.targetShiftX = 0;
      state.element.dataset.dockNear = 'false';
    }
    if (!enabled) {
      root.style.setProperty('--spot-alpha', '0');
    }
  };

  const draw = () => {
    if (dirty) {
      const options = getOptions();
      let moving = false;

      // Smooth spotlight interpolation
      spotX += (targetSpotX - spotX) * 0.22;
      spotY += (targetSpotY - spotY) * 0.22;
      spotAlpha += (targetSpotAlpha - spotAlpha) * 0.14;

      if (Math.abs(targetSpotAlpha - spotAlpha) > 0.004 || (spotAlpha > 0.01 && Math.hypot(targetSpotX - spotX, targetSpotY - spotY) > 0.25)) {
        moving = true;
      } else {
        spotX = targetSpotX;
        spotY = targetSpotY;
        spotAlpha = targetSpotAlpha;
      }

      root.style.setProperty('--spot-x', `${spotX.toFixed(1)}px`);
      root.style.setProperty('--spot-y', `${spotY.toFixed(1)}px`);
      root.style.setProperty('--spot-alpha', spotAlpha.toFixed(3));
      for (const pod of pods) {
        pod.style.setProperty('--pod-spot-x', `${(spotX - pod.offsetLeft).toFixed(1)}px`);
        pod.style.setProperty('--pod-spot-y', `${(spotY - pod.offsetTop).toFixed(1)}px`);
      }

      if (enabled) {
        for (const state of items) {
          state.velocity += (state.target - state.value) * options.spring;
          state.velocity *= options.damping;
          state.value += state.velocity;

          state.shiftVelocity += (state.targetShiftX - state.shiftX) * options.spring;
          state.shiftVelocity *= options.damping;
          state.shiftX += state.shiftVelocity;

          const settled =
            Math.abs(state.target - state.value) < 0.001 &&
            Math.abs(state.velocity) < 0.001 &&
            Math.abs(state.targetShiftX - state.shiftX) < 0.02 &&
            Math.abs(state.shiftVelocity) < 0.02;

          if (settled) {
            state.value = state.target;
            state.velocity = 0;
            state.shiftX = state.targetShiftX;
            state.shiftVelocity = 0;
          } else {
            moving = true;
          }

          const v = clamp(state.value, 0, 1.12);
          if (v === 0 && state.shiftX === 0) {
            state.element.style.transform = '';
            state.element.style.removeProperty('--dock-focus');
          } else {
            const lift = -v * options.liftY;
            const scale = 1 + v * options.scaleBoost;
            state.element.style.transform = `translate3d(${state.shiftX.toFixed(2)}px, ${lift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
            state.element.style.setProperty('--dock-focus', v.toFixed(3));
          }
        }
      }

      if (!moving) {
        dirty = false;
        if (!pointerActive) root.dataset.dockState = enabled ? 'idle' : 'static';
      }
    }
    frame = requestAnimationFrame(draw);
  };

  const onPointerMove = (event: PointerEvent) => setTargets(event.clientX, event.clientY);
  const onWindowPointerMove = (event: PointerEvent) => {
    if (!pointerActive && targetSpotAlpha === 0) return;
    const rect = root.getBoundingClientRect();
    const outside =
      event.clientX < rect.left - 28 ||
      event.clientX > rect.right + 28 ||
      event.clientY < rect.top - 20 ||
      event.clientY > rect.bottom + 32;
    if (outside) reset();
  };

  let released = false;
  collectItems();
  document.fonts?.ready.then(() => {
    if (!released) measure();
  });

  const resizeObserver = new ResizeObserver(() => {
    measure();
  });
  resizeObserver.observe(root);

  root.addEventListener('pointermove', onPointerMove);
  root.addEventListener('pointerleave', reset);
  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  window.addEventListener('scroll', refreshCenters, { passive: true });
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
    window.removeEventListener('scroll', refreshCenters);
    reducedQuery.removeEventListener('change', measure);
    precisionQuery.removeEventListener('change', measure);
    for (const state of items) {
      state.element.style.transform = '';
      state.element.style.removeProperty('--dock-focus');
      delete state.element.dataset.dockNear;
    }
  };
}
