import { CanvasTexture, SRGBColorSpace } from "three";

const WIDTH = 2048;
const HEIGHT = 1292;

type Paint = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;

function surface(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: false });
  if (!ctx) throw new Error("Canvas 2D is not available");
  return { canvas, ctx };
}

function toTexture(paint: Paint, { color, anisotropy }: { color: boolean; anisotropy: number }) {
  const { canvas, ctx } = surface(WIDTH, HEIGHT);
  paint(ctx, WIDTH, HEIGHT);
  const texture = new CanvasTexture(canvas);
  if (color) texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

function brushedMetal(ctx: CanvasRenderingContext2D, width: number, height: number, base: number, spread: number) {
  ctx.fillStyle = `rgb(${base} ${base} ${base})`;
  ctx.fillRect(0, 0, width, height);
  for (let y = 0; y < height; y++) {
    const tone = base + (Math.random() - 0.5) * spread;
    ctx.fillStyle = `rgb(${tone} ${tone} ${tone} / .7)`;
    ctx.fillRect(0, y, width, 1);
  }
}

function chip(ctx: CanvasRenderingContext2D, line: string, fill: string) {
  const x = 130;
  const y = 440;
  ctx.fillStyle = fill;
  ctx.strokeStyle = line;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(x, y, 250, 196, 34);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(x + 84, y + 50, 82, 96, 20);
  for (const offset of [50, 98, 146]) {
    ctx.moveTo(x, y + offset);
    ctx.lineTo(x + 84, y + offset);
    ctx.moveTo(x + 166, y + offset);
    ctx.lineTo(x + 250, y + offset);
  }
  ctx.moveTo(x + 125, y);
  ctx.lineTo(x + 125, y + 50);
  ctx.moveTo(x + 125, y + 146);
  ctx.lineTo(x + 125, y + 196);
  ctx.stroke();
}

function readLuminance(image: HTMLImageElement) {
  const { ctx } = surface(image.naturalWidth, image.naturalHeight);
  ctx.drawImage(image, 0, 0);
  const { data, width, height } = ctx.getImageData(0, 0, image.naturalWidth, image.naturalHeight);
  return (u: number, v: number) => {
    const x = Math.min(width - 1, Math.floor(u * width));
    const y = Math.min(height - 1, Math.floor(v * height));
    return (data[(y * width + x) * 4] ?? 0) / 255;
  };
}

function engrave(
  ctx: CanvasRenderingContext2D,
  {
    ink,
    name,
    font,
    luminance,
  }: { ink: string; name: string; font: string; luminance: (u: number, v: number) => number },
) {
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.font = `400 128px ${font}`;
  ctx.letterSpacing = "-4px";
  ctx.fillText(name, 130, HEIGHT - 130);

  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(420, 538, 34 + i * 32, -0.72, 0.72);
    ctx.stroke();
  }

  // The portrait is drawn like a laser engraving: one row of lines, thicker where the photo is brighter.
  const portraitWidth = HEIGHT * (150 / 180);
  const left = WIDTH - portraitWidth - 20;
  const row = 10;
  for (let y = row; y < HEIGHT; y += row) {
    for (let x = 0; x < portraitWidth; x += 3) {
      const u = x / portraitWidth;
      const v = y / HEIGHT;
      const fade = Math.max(0, Math.min(1, (1 - Math.hypot((u - 0.5) / 0.5, (v - 0.56) / 0.62)) * 3.2));
      const thickness = luminance(u, v) ** 1.35 * fade * row * 0.92;
      if (thickness > 0.6) ctx.fillRect(left + x, y - thickness / 2, 3.2, thickness);
    }
  }
}

export async function createCardTextures({
  name,
  font,
  anisotropy,
}: {
  name: string;
  font: string;
  anisotropy: number;
}) {
  const [portrait, qr] = await Promise.all([
    loadImage("/portrait.png"),
    loadImage("/qr.svg"),
    // A missing font must not cost the whole card: the canvas falls back to the next family.
    document.fonts.load(`400 128px ${font}`, name).catch(() => []),
  ]);
  const luminance = readLuminance(portrait);

  const front = (metal: [number, number], chipColors: [string, string], ink: string, color: boolean) =>
    toTexture(
      (ctx, width, height) => {
        brushedMetal(ctx, width, height, ...metal);
        chip(ctx, ...chipColors);
        engrave(ctx, { ink, name, font, luminance });
      },
      { color, anisotropy },
    );

  return {
    color: front([96, 12], ["#5b4527", "#e2bd82"], "#e9edf0", true),
    roughness: front([108, 46], ["#aaa", "#444"], "#3a3a3a", false),
    bump: front([200, 16], ["#666", "#fff"], "#333", false),
    back: toTexture(
      (ctx, width, height) => {
        brushedMetal(ctx, width, height, 104, 12);
        ctx.fillStyle = "#f4f6f7";
        ctx.beginPath();
        ctx.roundRect(width / 2 - 400, height / 2 - 400, 800, 800, 46);
        ctx.fill();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(qr, width / 2 - 340, height / 2 - 340, 680, 680);
      },
      { color: true, anisotropy },
    ),
  };
}

export function createShadowTexture() {
  const { canvas, ctx } = surface(256, 256);
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgb(25 32 40 / .62)");
  gradient.addColorStop(0.45, "rgb(25 32 40 / .22)");
  gradient.addColorStop(1, "rgb(25 32 40 / 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}
