/**
 * Lightweight module-level state shared between the DOM (scroll / pointer)
 * and the WebGL scene. Written from a single rAF loop, read inside useFrame,
 * so it never triggers React re-renders.
 */

export type SectionId =
  | "accueil"
  | "a-propos"
  | "chiffres"
  | "competences"
  | "experiences"
  | "projets"
  | "initiatives"
  | "disciplines"
  | "formation"
  | "vision"
  | "contact";

export const sceneState = {
  /** 0 → 1 over the whole document */
  progress: 0,
  /** smoothed progress actually rendered */
  smooth: 0,
  /** index of the section currently owning the viewport (0 → 8) */
  stageTarget: 0,
  /** eased stage value used by the scene */
  stageSmooth: 0,
  /** pointer in normalized device coords (-1 … 1) */
  pointer: { x: 0, y: 0 },
  /** smoothed pointer */
  pointerSmooth: { x: 0, y: 0 },
  /** true while the visitor prefers reduced motion */
  reduced: false,
  /** 0 → 1 focus value exposed by the hero (used to brighten the core) */
  focus: 0,
};

export function setPointer(clientX: number, clientY: number) {
  sceneState.pointer.x = (clientX / window.innerWidth) * 2 - 1;
  sceneState.pointer.y = (clientY / window.innerHeight) * 2 - 1;
}

export function updateScrollProgress() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  sceneState.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/** Piecewise interpolation across evenly spaced keyframes. */
export function keyframes(t: number, values: number[]) {
  const clamped = clamp(t) * (values.length - 1);
  const i = Math.floor(clamped);
  const f = clamped - i;
  const a = values[Math.min(i, values.length - 1)];
  const b = values[Math.min(i + 1, values.length - 1)];
  return lerp(a, b, f);
}
