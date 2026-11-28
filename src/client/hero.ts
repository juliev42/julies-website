import { ResilienceRenderer } from "../lib/resilienceRenderer.js";
import { resiliencePhysics, ResilienceSimulation } from "../lib/resilienceSimulation.js";

const hover = { strength: 0.28, radius: 7, lifetime: 1450 };
const tap = { strength: 0.72, radius: 9, lifetime: 2250 };
const hoverInterval = 80;
const fadeDuration = 660;

type Impulse = { x: number; y: number; shape: typeof hover };

export function mountResilience(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  const hero = canvas.closest<HTMLElement>("[data-resilience-hero]");
  if (!context || !hero) return;

  const simulation = new ResilienceSimulation();
  const renderer = new ResilienceRenderer(canvas, context, simulation);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  const listeners = new AbortController();
  const { signal } = listeners;

  let inView = false;
  let frameId = 0;
  let previous = 0;
  let lastDraw = 0;
  let waveTime = 0;
  let elapsed = 0;
  let settleAt = 0;
  let pending: Impulse | undefined;
  let lastImpact = -Infinity;
  let lastX = -Infinity;
  let lastY = -Infinity;

  const canAnimate = () => inView && !document.hidden && !reducedMotion.matches;

  function stop() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    previous = 0;
    lastDraw = 0;
    elapsed = 0;
    settleAt = 0;
    pending = undefined;
    lastImpact = -Infinity;
    lastX = -Infinity;
    lastY = -Infinity;
    simulation.reset();
  }

  function frame(now: number) {
    frameId = 0;
    if (!canAnimate()) {
      stop();
      return;
    }

    if (pending) {
      const { x, y, shape: { strength, radius, lifetime } } = pending;
      // A shallow trough around the impulse sends a short wave outward
      // instead of building up displacement wherever the pointer lingers.
      simulation.disturb(x, y, -0.16 * strength, 1.65 * radius);
      simulation.disturb(x, y, strength, radius);
      settleAt = Math.max(settleAt, now + lifetime);
      pending = undefined;
    }

    const { stepMs } = resiliencePhysics;
    const delta = previous ? Math.min(now - previous, 4 * stepMs) : stepMs;
    waveTime += delta;
    previous = now;
    if (now < settleAt) {
      elapsed += delta;
      while (elapsed >= stepMs) {
        simulation.step();
        elapsed -= stepMs;
      }
    } else if (settleAt) {
      simulation.reset();
      elapsed = 0;
      settleAt = 0;
    }

    const drawInterval = coarsePointer.matches ? 30 : 14;
    if (now - lastDraw >= drawInterval) {
      const rippleWeight = Math.max(0, Math.min(1, (settleAt - now) / fadeDuration));
      renderer.draw(waveTime / 1000, rippleWeight);
      lastDraw = now;
    }
    frameId = requestAnimationFrame(frame);
  }

  function syncPlayback() {
    if (!canAnimate()) {
      stop();
      if (reducedMotion.matches) renderer.draw();
    } else if (!frameId) {
      frameId = requestAnimationFrame(frame);
    }
  }

  function disturb(event: PointerEvent, shape: typeof hover) {
    if (!canAnimate()) return;
    const now = performance.now();
    if (shape === hover && (pending?.shape === tap || now - lastImpact < hoverInterval
      || Math.hypot(event.clientX - lastX, event.clientY - lastY) < 10)) return;

    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return;

    lastImpact = now;
    lastX = event.clientX;
    lastY = event.clientY;
    pending = { x, y, shape };
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    renderer.resize(width, height);
    renderer.draw(reducedMotion.matches ? undefined : waveTime / 1000);
  }

  const resizeObserver = new ResizeObserver(resize);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  });

  hero.addEventListener("pointermove", event => {
    if (event.pointerType !== "touch") disturb(event, hover);
  }, { passive: true, signal });
  hero.addEventListener("pointerdown", event => {
    if (event.isPrimary && event.button === 0) disturb(event, tap);
  }, { passive: true, signal });
  window.addEventListener("resize", resize, { passive: true, signal });
  document.addEventListener("visibilitychange", syncPlayback, { signal });
  reducedMotion.addEventListener("change", syncPlayback, { signal });

  resizeObserver.observe(canvas);
  intersectionObserver.observe(canvas);
  resize();

  return () => {
    stop();
    listeners.abort();
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
  };
}

let unmount: ReturnType<typeof mountResilience>;

function initialize() {
  const canvas = document.querySelector<HTMLCanvasElement>("#resilience-field");
  if (canvas && !unmount) unmount = mountResilience(canvas);
}

initialize();
window.addEventListener("pagehide", () => {
  unmount?.();
  unmount = undefined;
});
window.addEventListener("pageshow", initialize);
