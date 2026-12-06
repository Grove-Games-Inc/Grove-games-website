import * as THREE from "three";

function makePixelCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable");
  ctx.imageSmoothingEnabled = false;
  return { canvas, ctx };
}

function toNearestTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createStoneRoadTexture(repeatX = 1, repeatY = 14) {
  const { canvas, ctx } = makePixelCanvas(32, 32);
  ctx.fillStyle = "#2A3638";
  ctx.fillRect(0, 0, 32, 32);

  // Subtle sandstone/cobble pixel blocks
  const tones = ["#354446", "#2E3B3D", "#3D4B4A", "#46544F"];
  for (let y = 0; y < 32; y += 4) {
    const rowOffset = (y / 4) % 2 === 0 ? 0 : 4;
    for (let x = -4; x < 32; x += 8) {
      ctx.fillStyle = tones[((x + y) >> 2) & 3];
      ctx.fillRect(x + rowOffset + 1, y + 1, 6, 3);
    }
  }
  // Subtle sandy curb highlights
  ctx.fillStyle = "#7D6A52";
  ctx.fillRect(0, 0, 2, 32);
  ctx.fillRect(30, 0, 2, 32);

  return toNearestTexture(canvas, repeatX, repeatY);
}

export function createGrassTerrainTexture(repeatX = 12, repeatY = 12) {
  const { canvas, ctx } = makePixelCanvas(32, 32);
  ctx.fillStyle = "#193027";
  ctx.fillRect(0, 0, 32, 32);

  const greens = ["#1F3A2F", "#264637", "#152921", "#2D4E3B"];
  for (let i = 0; i < 64; i++) {
    ctx.fillStyle = greens[i % greens.length];
    const x = (i * 7) % 31;
    const y = (i * 11) % 31;
    ctx.fillRect(x, y, 2, 2);
  }
  return toNearestTexture(canvas, repeatX, repeatY);
}

export function createIndianFacadeTexture(
  wallBase = "#C78E6B",
  trimColor = "#6E3D2E",
  litWindows = true,
) {
  const { canvas, ctx } = makePixelCanvas(48, 64);

  // Weathered plaster wall
  ctx.fillStyle = wallBase;
  ctx.fillRect(0, 0, 48, 64);

  // Subtle plaster wear pixels
  ctx.fillStyle = "rgba(20, 20, 20, 0.12)";
  for (let i = 0; i < 40; i++) {
    ctx.fillRect((i * 13) % 46, (i * 19) % 60, 2, 1);
  }

  // Stone plinth base
  ctx.fillStyle = "#3E4A47";
  ctx.fillRect(0, 56, 48, 8);

  // Roof cornice trim
  ctx.fillStyle = trimColor;
  ctx.fillRect(0, 0, 48, 5);
  ctx.fillRect(0, 30, 48, 2);

  // Upper windows
  const winPositions = [8, 30];
  for (const wx of winPositions) {
    ctx.fillStyle = "#2E2018";
    ctx.fillRect(wx, 11, 10, 14);
    ctx.fillStyle = litWindows ? "#FFB547" : "#18333A";
    ctx.fillRect(wx + 2, 13, 6, 10);
    // Window mullion
    ctx.fillStyle = "#4A2D1E";
    ctx.fillRect(wx + 4, 13, 2, 10);
    ctx.fillRect(wx + 2, 17, 6, 2);
  }

  // Ground floor carved wooden door + small shop/window
  ctx.fillStyle = "#3B2316";
  ctx.fillRect(7, 37, 12, 19);
  ctx.fillStyle = "#5C3824";
  ctx.fillRect(9, 39, 8, 17);

  ctx.fillStyle = "#2E2018";
  ctx.fillRect(27, 39, 13, 12);
  ctx.fillStyle = litWindows ? "#FFD486" : "#18333A";
  ctx.fillRect(29, 41, 9, 8);

  return toNearestTexture(canvas);
}

export function createTerracottaRoofTexture() {
  const { canvas, ctx } = makePixelCanvas(32, 32);
  ctx.fillStyle = "#8C3D2B";
  ctx.fillRect(0, 0, 32, 32);
  for (let y = 0; y < 32; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? "#A64E38" : "#753122";
    ctx.fillRect(0, y, 32, 2);
  }
  return toNearestTexture(canvas, 2, 2);
}

export function createChaiStallTexture() {
  const { canvas, ctx } = makePixelCanvas(48, 48);
  // Dark interior backdrop
  ctx.fillStyle = "#1B120C";
  ctx.fillRect(0, 0, 48, 48);

  // Striped fabric awning at top
  for (let x = 0; x < 48; x += 6) {
    ctx.fillStyle = (x / 6) % 2 === 0 ? "#D97A36" : "#F5E6CF";
    ctx.fillRect(x, 0, 6, 11);
  }

  // Warm interior glow
  ctx.fillStyle = "#FFB547";
  ctx.fillRect(18, 13, 12, 8);

  // Wooden counter
  ctx.fillStyle = "#6E4226";
  ctx.fillRect(2, 28, 44, 18);
  ctx.fillStyle = "#8C5835";
  ctx.fillRect(2, 28, 44, 3);

  // Brass kettle & kulhad cups on counter
  ctx.fillStyle = "#E4BE70";
  ctx.fillRect(10, 22, 6, 6);
  ctx.fillStyle = "#C86D51";
  ctx.fillRect(22, 24, 3, 4);
  ctx.fillRect(27, 24, 3, 4);
  ctx.fillRect(32, 24, 3, 4);

  return toNearestTexture(canvas);
}

export function createBanyanFoliageTexture() {
  const { canvas, ctx } = makePixelCanvas(48, 40);
  ctx.clearRect(0, 0, 48, 40);

  const drawCluster = (cx: number, cy: number, r: number, color: string) => {
    ctx.fillStyle = color;
    for (let y = -r; y <= r; y++) {
      for (let x = -r; x <= r; x++) {
        if (x * x + y * y <= r * r) {
          ctx.fillRect(cx + x, cy + y, 1, 1);
        }
      }
    }
  };

  drawCluster(24, 18, 14, "#1C3B2B");
  drawCluster(14, 21, 10, "#244A35");
  drawCluster(34, 21, 10, "#244A35");
  drawCluster(24, 13, 11, "#356644");
  drawCluster(19, 11, 7, "#5B8C4A");
  drawCluster(29, 12, 7, "#8D9E5C");

  return toNearestTexture(canvas);
}

export function createBicycleTexture() {
  const { canvas, ctx } = makePixelCanvas(32, 24);
  ctx.clearRect(0, 0, 32, 24);

  // Wheels
  const drawWheel = (cx: number, cy: number) => {
    ctx.fillStyle = "#182224";
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      ctx.fillRect(
        Math.round(cx + Math.cos(ang) * 5),
        Math.round(cy + Math.sin(ang) * 5),
        1,
        1,
      );
    }
    ctx.fillStyle = "#8C9D9B";
    ctx.fillRect(cx, cy, 1, 1);
  };
  drawWheel(7, 17);
  drawWheel(24, 17);

  // Frame
  ctx.fillStyle = "#3E6B75";
  ctx.fillRect(7, 11, 14, 2);
  ctx.fillRect(13, 8, 2, 9);
  ctx.fillRect(21, 7, 2, 10);
  // Tiffin carrier box on back
  ctx.fillStyle = "#C6CECA";
  ctx.fillRect(4, 9, 6, 4);
  // Seat & handlebars
  ctx.fillStyle = "#4A2D1E";
  ctx.fillRect(11, 7, 4, 2);
  ctx.fillRect(20, 6, 4, 2);

  return toNearestTexture(canvas);
}

export function createWaterTexture(repeatX = 8, repeatY = 8) {
  const { canvas, ctx } = makePixelCanvas(32, 32);
  ctx.fillStyle = "#0F3842";
  ctx.fillRect(0, 0, 32, 32);

  for (let y = 0; y < 32; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? "#18535E" : "#12424D";
    ctx.fillRect((y * 3) % 24, y, 8, 1);
  }
  ctx.fillStyle = "#FFB547";
  ctx.fillRect(6, 12, 5, 1);
  ctx.fillRect(18, 24, 6, 1);

  return toNearestTexture(canvas, repeatX, repeatY);
}

export function createRangoliTexture() {
  const { canvas, ctx } = makePixelCanvas(48, 48);
  ctx.clearRect(0, 0, 48, 48);

  const cx = 24;
  const cy = 24;
  const drawRing = (r: number, color: string) => {
    ctx.fillStyle = color;
    for (let a = 0; a < 48; a++) {
      const ang = (a / 48) * Math.PI * 2;
      ctx.fillRect(
        Math.round(cx + Math.cos(ang) * r),
        Math.round(cy + Math.sin(ang) * r),
        2,
        2,
      );
    }
  };

  drawRing(20, "#E4BE70");
  drawRing(15, "#C84B6B");
  drawRing(10, "#2C8C99");
  drawRing(5, "#FFB547");

  ctx.fillStyle = "#F5E6CF";
  ctx.fillRect(cx - 2, cy - 2, 4, 4);

  return toNearestTexture(canvas);
}

export function createGroveBannerTexture() {
  const { canvas, ctx } = makePixelCanvas(24, 36);
  ctx.fillStyle = "#922E24";
  ctx.fillRect(0, 0, 24, 32);
  // Pointed banner tail
  ctx.fillRect(2, 32, 8, 2);
  ctx.fillRect(14, 32, 8, 2);
  // Amber border & sprout emblem
  ctx.fillStyle = "#FFB547";
  ctx.fillRect(2, 2, 20, 1);
  ctx.fillRect(11, 14, 2, 10);
  ctx.fillRect(6, 11, 5, 4);
  ctx.fillRect(13, 9, 5, 4);
  return toNearestTexture(canvas);
}
