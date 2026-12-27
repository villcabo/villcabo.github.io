import {
  ACESFilmicToneMapping,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Vector3,
  WebGLRenderer,
  type Material,
} from "three";
import { PROFILE } from "@/content/profile";
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  FRAME_IDLE,
  FRAME_SELECTED,
  PLATE_THICKNESS,
  createCard,
  createStudioEnvironment,
} from "./card";
import { NARROW_BREAKPOINT, clamp01, openGap, poseAt, posesFor, smooth, type Pose, type Stop } from "./poses";
import { stageSignals } from "./signals";
import { createCardTextures, createShadowTexture } from "./textures";

const MAX_FRAME_MS = 64;
const EDGE = Math.PI / 2;

/**
 * Renders the card on the canvas and keeps it in step with the page scroll.
 * Resolves, once the first frame can be drawn, to a function that releases everything.
 */
export async function createStage(canvas: HTMLCanvasElement): Promise<() => void> {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const heading = document.querySelector("h1");
  // Only the first family: next/font adds a local fallback face that fails to load where Arial is missing.
  const font = (heading && getComputedStyle(heading).fontFamily.split(",")[0]) || "sans-serif";
  const textures = await createCardTextures({
    name: PROFILE.name,
    font,
    anisotropy: renderer.capabilities.getMaxAnisotropy(),
  });

  const scene = new Scene();
  const environment = createStudioEnvironment(renderer);
  scene.environment = environment.texture;
  const light = new DirectionalLight(0xffffff, 1.4);
  light.position.set(-3, 4, 6);
  const { card, plates, frames } = createCard(textures);
  const shadowTexture = createShadowTexture();
  const shadowMaterial = new MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false });
  const shadow = new Mesh(new PlaneGeometry(7, 5), shadowMaterial);
  shadow.position.z = -2.2;
  scene.add(light, card, shadow);

  const camera = new PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.z = 9;

  const sections = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
  const cover = document.querySelector<HTMLElement>("[data-cover]");
  const labels = document.querySelector<HTMLElement>(".labels");
  const labelItems = labels ? [...labels.querySelectorAll<HTMLElement>("li")] : [];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const pointer = { x: 0, y: 0 };
  const anchor = new Vector3();

  let narrow = false;
  let stops: Stop[] = [];
  let covered: Stop = { start: Infinity, end: -Infinity };

  const measure = () => {
    const viewport = innerHeight;
    narrow = innerWidth < NARROW_BREAKPOINT;
    stops = sections.map(({ offsetTop, offsetHeight }) => ({
      start: offsetTop,
      end: offsetTop + Math.max(0, offsetHeight - viewport),
    }));
    if (cover) covered = { start: cover.offsetTop, end: cover.offsetTop + cover.offsetHeight - viewport };
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  };
  measure();
  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(document.body);
  resizeObserver.observe(canvas);
  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX / innerWidth - 0.5;
      pointer.y = event.clientY / innerHeight - 0.5;
    },
    { passive: true, signal: listeners.signal },
  );

  const placeLabels = (gap: number) => {
    if (!labels) return;
    const opacity = clamp01((gap / openGap(narrow) - 0.75) * 4);
    labels.style.opacity = String(opacity);
    if (opacity === 0) return;
    card.updateMatrixWorld();
    let floor = 0;
    labelItems.forEach((label, index) => {
      const plate = plates[index];
      if (!plate) return;
      anchor
        .set(CARD_WIDTH / 2, -CARD_HEIGHT / 2 + 0.15, 0)
        .applyMatrix4(plate.matrixWorld)
        .project(camera);
      const left = (anchor.x / 2 + 0.5) * canvas.clientWidth + (narrow ? 14 : 52);
      const top = Math.max((0.5 - anchor.y / 2) * canvas.clientHeight - 14, floor);
      label.style.maxWidth = `${canvas.clientWidth - left - 14}px`;
      label.style.transform = `translate(${left}px, ${top}px)`;
      floor = top + label.offsetHeight + 10;
    });
  };

  const placeFrames = (amount: number, follow: number) => {
    frames.forEach((frame, index) => {
      const { mesh } = frame;
      const closed = smooth(clamp01((amount - 0.5) * 3.4 - index * 0.17));
      frame.lift += ((frame.part === stageSignals.part ? 1 : 0) - frame.lift) * follow;
      mesh.visible = closed > 0.002;
      mesh.scale.setScalar(0.5 + closed * 0.5);
      mesh.rotation.x = (1 - closed) * (index % 2 ? 0.7 : -0.7);
      mesh.position.z = frame.lift * 0.42 - 0.04;
      mesh.material.color.lerpColors(FRAME_IDLE, FRAME_SELECTED, frame.lift);
    });
  };

  const initial = poseAt(scrollY, stops, posesFor(narrow));
  const pose: Pose = reducedMotion.matches
    ? { ...initial }
    : { ...initial, ry: initial.ry - 2.1, scale: initial.scale * 0.7 };
  let last = performance.now();

  renderer.setAnimationLoop((now) => {
    const elapsed = Math.min(MAX_FRAME_MS, Math.max(0, now - last));
    last = now;
    if (scrollY >= covered.start && scrollY <= covered.end) return;

    const still = reducedMotion.matches;
    const target = poseAt(scrollY, stops, posesFor(narrow));
    const follow = still ? 1 : 1 - Math.exp(-elapsed / 140);
    for (const key of Object.keys(pose) as (keyof Pose)[]) pose[key] += (target[key] - pose[key]) * follow;
    stageSignals.spin = still ? 0 : stageSignals.spin * Math.exp(-elapsed / 260);

    const upright = Math.abs(pose.rz) > 1;
    const sway = still || pose.gap > 0.1 || upright ? 0 : 1;
    card.position.set(pose.x, pose.y + Math.sin(now / 1900) * 0.035 * sway, 0);
    card.rotation.set(
      pose.rx + pointer.y * 0.28 * sway,
      pose.ry + stageSignals.spin + pointer.x * 0.42 * sway,
      pose.rz,
    );
    card.scale.setScalar(pose.scale);
    plates.forEach((plate, index) => {
      plate.position.z = (plates.length / 2 - index - 1) * (PLATE_THICKNESS + pose.gap);
    });
    placeFrames(pose.frame, follow);

    shadow.position.x = pose.x + 0.25;
    shadow.position.y = pose.y - 0.75;
    shadow.scale.setScalar(pose.scale * (1 + pose.gap * 0.3));
    shadowMaterial.opacity = Math.max(0, 1 - (Math.abs(pose.rz) / EDGE) * 1.15) * 0.62 * (1 - Math.min(0.7, pose.gap));

    renderer.render(scene, camera);
    placeLabels(pose.gap);
  });

  return () => {
    renderer.setAnimationLoop(null);
    listeners.abort();
    resizeObserver.disconnect();
    scene.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.geometry.dispose();
      for (const material of [object.material].flat() as Material[]) material.dispose();
    });
    for (const texture of [...Object.values(textures), shadowTexture]) texture.dispose();
    environment.dispose();
    renderer.dispose();
  };
}
