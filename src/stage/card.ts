import {
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  ShapeGeometry,
  type WebGLRenderer,
} from "three";
import { HARNESS_PARTS } from "@/content/types";
import type { createCardTextures } from "./textures";

export const CARD_WIDTH = 3.37;
export const CARD_HEIGHT = 2.125;
export const PLATE_THICKNESS = 0.022;
const CORNER = 0.135;
const RAIL = 0.075;
const PLATE_COLORS = [0xa4abb2, 0xe09a68, 0x6f9fce, 0x6db39c, 0xdcc18c];
export const FRAME_IDLE = new Color(0xb4bac0);
export const FRAME_SELECTED = new Color(0xe09a68);

function roundedRect(width: number, height: number, radius: number) {
  const x = width / 2;
  const y = height / 2;
  const quarter = Math.PI / 2;
  return new Shape()
    .moveTo(-x + radius, -y)
    .lineTo(x - radius, -y)
    .absarc(x - radius, -y + radius, radius, -quarter, 0, false)
    .lineTo(x, y - radius)
    .absarc(x - radius, y - radius, radius, 0, quarter, false)
    .lineTo(-x + radius, y)
    .absarc(-x + radius, y - radius, radius, quarter, Math.PI, false)
    .lineTo(-x, -y + radius)
    .absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5, false) as Shape;
}

/** Soft boxes around the card. Metal shows only what it reflects, so these are the real light source. */
export function createStudioEnvironment(renderer: WebGLRenderer) {
  const room = new Scene();
  room.background = new Color(0x8d949c);
  const softBox = (size: [number, number], position: [number, number, number], power: number, tint = 0xffffff) => {
    const material = new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(power), side: DoubleSide });
    const panel = new Mesh(new PlaneGeometry(...size), material);
    panel.position.set(...position);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  };
  softBox([9, 2.2], [0, 7, 4], 9);
  softBox([1.2, 9], [-7, 1, 4], 7, 0xe8f1ff);
  softBox([1.6, 8], [7, 0, 3], 6, 0xfff0e0);
  softBox([8, 0.7], [0, -6, 5], 3);
  softBox([3, 3], [2, 3, 9], 2.2);
  softBox([12, 7], [0, 4, -8], 3.2);
  softBox([3, 8], [8, 0, -5], 2.4);
  softBox([3, 8], [-8, 0, -5], 2.4);

  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(room, 0.035);
  generator.dispose();
  return target;
}

export function createCard(textures: Awaited<ReturnType<typeof createCardTextures>>) {
  const card = new Group();
  const shape = roundedRect(CARD_WIDTH, CARD_HEIGHT, CORNER);
  const plateGeometry = new ExtrudeGeometry(shape, {
    depth: PLATE_THICKNESS - 0.008,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 3,
    curveSegments: 24,
  });
  const faceGeometry = new ShapeGeometry(shape, 24);
  const position = faceGeometry.getAttribute("position");
  const uv = faceGeometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, position.getX(i) / CARD_WIDTH + 0.5, position.getY(i) / CARD_HEIGHT + 0.5);
  }

  const plates = PLATE_COLORS.map((color) => {
    const plate = new Group();
    const material = new MeshPhysicalMaterial({
      color,
      metalness: 1,
      roughness: 0.3,
      clearcoat: 0.25,
      clearcoatRoughness: 0.3,
    });
    plate.add(new Mesh(plateGeometry, material));
    card.add(plate);
    return plate;
  });

  const front = new Mesh(
    faceGeometry,
    new MeshPhysicalMaterial({
      map: textures.color,
      roughnessMap: textures.roughness,
      bumpMap: textures.bump,
      bumpScale: 1.4,
      metalness: 1,
      roughness: 0.85,
      clearcoat: 0.12,
      clearcoatRoughness: 0.4,
    }),
  );
  front.position.z = PLATE_THICKNESS - 0.003;
  plates.at(0)?.add(front);

  const back = new Mesh(
    faceGeometry,
    new MeshPhysicalMaterial({ map: textures.back, metalness: 0.55, roughness: 0.42 }),
  );
  back.rotation.y = Math.PI;
  back.position.z = -0.0055;
  plates.at(-1)?.add(back);

  const frames = HARNESS_PARTS.map((part, index) => {
    const grow = 0.34 + index * 0.3;
    const radius = CORNER + grow / 2;
    const outline = roundedRect(CARD_WIDTH + grow, CARD_HEIGHT + grow, radius);
    outline.holes.push(roundedRect(CARD_WIDTH + grow - RAIL * 2, CARD_HEIGHT + grow - RAIL * 2, radius - RAIL));
    const geometry = new ExtrudeGeometry(outline, {
      depth: 0.09,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 24,
    }).translate(0, 0, -0.045);
    const material = new MeshPhysicalMaterial({
      color: FRAME_IDLE,
      metalness: 1,
      roughness: 0.26,
      clearcoat: 0.3,
      clearcoatRoughness: 0.25,
    });
    const mesh = new Mesh(geometry, material);
    card.add(mesh);
    return { part, mesh, lift: 0 };
  });

  return { card, plates, frames };
}
