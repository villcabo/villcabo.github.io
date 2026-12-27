export interface Pose {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  /** Distance between the plates of the card. */
  gap: number;
  /** 0 hides the harness frames, 1 closes them around the card. */
  frame: number;
}

/** Scroll range, in pixels, in which a section holds its pose. */
export interface Stop {
  start: number;
  end: number;
}

const EDGE = Math.PI / 2;
const flat = { gap: 0, frame: 0 };

// One pose per [data-scene] section, in page order.
const WIDE: readonly Pose[] = [
  { x: 0.95, y: 0.42, rx: -0.4, ry: -0.46, rz: 0.15, scale: 1.02, ...flat },
  { x: 0.02, y: -0.16, rx: 0, ry: EDGE - 0.05, rz: EDGE, scale: 0.9, ...flat },
  { x: 1.6, y: 0, rx: -0.12, ry: -0.8, rz: -0.26, scale: 1.08, ...flat },
  { x: -1.6, y: 0, rx: -0.25, ry: 0.62, rz: 0.12, scale: 1.05, ...flat },
  { x: 0.1, y: 0.05, rx: -1.02, ry: 0, rz: 0.62, scale: 0.7, gap: 0.86, frame: 0 },
  { x: -1.75, y: -0.05, rx: -0.5, ry: 0.62, rz: 0.14, scale: 0.62, gap: 0, frame: 1 },
  { x: 1.55, y: 0, rx: 0.1, ry: Math.PI - 0.38, rz: 0.06, scale: 1, ...flat },
];

const NARROW: readonly Pose[] = [
  { x: 0, y: 1, rx: -0.42, ry: -0.42, rz: 0.2, scale: 0.56, ...flat },
  { x: -0.86, y: -0.6, rx: 0, ry: EDGE + 0.06, rz: EDGE, scale: 0.82, ...flat },
  { x: 0, y: 1, rx: 0.1, ry: -0.7, rz: -0.3, scale: 0.56, ...flat },
  { x: 0, y: 1.15, rx: -0.3, ry: 0.5, rz: 0.14, scale: 0.52, ...flat },
  { x: -0.5, y: -0.3, rx: -1, ry: 0, rz: 0.62, scale: 0.24, gap: 2.7, frame: 0 },
  { x: 0, y: 1.12, rx: -0.5, ry: 0.55, rz: 0.12, scale: 0.33, gap: 0, frame: 1 },
  { x: 0, y: 1, rx: 0.1, ry: Math.PI - 0.32, rz: 0.06, scale: 0.56, ...flat },
];

export const NARROW_BREAKPOINT = 864;
export const posesFor = (narrow: boolean) => (narrow ? NARROW : WIDE);
export const openGap = (narrow: boolean) => Math.max(...posesFor(narrow).map((pose) => pose.gap));

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
export const smooth = (t: number) => t * t * (3 - 2 * t);

export function mixPose(from: Pose, to: Pose, t: number): Pose {
  const mixed = { ...from };
  for (const key of Object.keys(from) as (keyof Pose)[]) mixed[key] = from[key] + (to[key] - from[key]) * t;
  return mixed;
}

export function poseAt(scroll: number, stops: readonly Stop[], poses: readonly Pose[]): Pose {
  const next = stops.findIndex((stop) => scroll < stop.start);
  const index = next === -1 ? stops.length - 1 : Math.max(0, next - 1);
  const pose = poses[index];
  const stop = stops[index];
  if (!pose || !stop) throw new Error("Every [data-scene] section needs a pose");

  const target = poses[index + 1];
  const nextStop = stops[index + 1];
  if (!target || !nextStop || scroll <= stop.end) return pose;
  return mixPose(pose, target, smooth(clamp01((scroll - stop.end) / (nextStop.start - stop.end))));
}
