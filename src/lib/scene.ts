// The workshop pictures and everything that moves in them. Drawn on a canvas over
// the picture, one canvas pixel per picture pixel. There are two arrangements of the
// same objects: a wide bench for computers and an upright one for phones.

/** What each pixel of a mask picture belongs to (red channel / 10). */
const PART = {
  server: 1, darts: 2, scope: 3, board: 4, arm: 5, machine: 6, monitor: 7, guitar: 8, tube: 9, card: 10,
  ball: 11, vault: 12, sign: 13, map: 14, window: 18, monitorGlass: 19, scopeGlass: 20, machineGlass: 21,
};

type Point = [number, number];

/** An object on the bench that opens a project. All positions are in picture pixels. */
export interface Spot {
  id: string;
  /** The name on its tag. */
  tag: string;
  /** Middle of the tag's top edge. */
  tagAt: Point;
  box: [number, number, number, number];
  parts: number[];
}

export interface Scene {
  name: "wide" | "tall";
  w: number;
  h: number;
  picture: string;
  mask: string;
  spots: Spot[];
  /** Top left corner of what moves. */
  monitor: Point;
  scope: Point;
  game: Point;
  serverLights: Point;
  spark: Point;
  hologram: Point;
  steam?: Point;
  /** The city: x, y, width, height. */
  sky: [number, number, number, number];
}

const objects: Record<string, { tag: string; parts: number[] }> = {
  server: { tag: "Home server", parts: [PART.server] },
  dartboard: { tag: "Dartboard", parts: [PART.darts] },
  grove: { tag: "Grove Guide", parts: [PART.map] },
  workbench: { tag: "Workbench", parts: [PART.scope, PART.scopeGlass] },
  nanny: { tag: "ComputerUseNanny", parts: [PART.board, PART.arm] },
  console: { tag: "Console", parts: [PART.machine, PART.machineGlass] },
  "8bitify": { tag: "8bitify", parts: [PART.monitor, PART.monitorGlass] },
  maketabs: { tag: "MakeTabs", parts: [PART.guitar] },
  boulevard: { tag: "Boulevard", parts: [PART.sign] },
  retro: { tag: "Retro Creator", parts: [PART.tube] },
  amd: { tag: "AMD prices", parts: [PART.card] },
  fifa: { tag: "FIFA Tracker", parts: [PART.ball] },
  libro: { tag: "Libro", parts: [PART.vault] },
};
const spot = (id: string, box: Spot["box"], tagAt: Point): Spot => ({ id, box, tagAt, ...objects[id] });

export const wide: Scene = {
  name: "wide",
  w: 960,
  h: 410,
  picture: "/img/city.png",
  mask: "/img/mask.png",
  spots: [
    spot("server", [118, 170, 207, 322], [162, 326]),
    spot("dartboard", [125, 61, 222, 156], [173, 159]),
    spot("grove", [226, 149, 258, 206], [242, 210]),
    spot("workbench", [220, 255, 312, 320], [266, 326]),
    spot("nanny", [328, 186, 437, 326], [382, 330]),
    spot("console", [444, 283, 546, 332], [495, 337]),
    spot("8bitify", [535, 187, 715, 336], [625, 337]),
    spot("maketabs", [700, 12, 772, 228], [738, 221]),
    spot("boulevard", [773, 69, 837, 158], [805, 161]),
    spot("retro", [721, 249, 798, 315], [784, 238]),
    spot("amd", [797, 270, 862, 314], [839, 256]),
    spot("fifa", [718, 286, 752, 336], [735, 339]),
    spot("libro", [780, 299, 825, 334], [803, 339]),
  ],
  monitor: [577, 218],
  scope: [230, 274],
  game: [467, 303],
  serverLights: [188, 203],
  spark: [406, 273],
  hologram: [718, 286],
  steam: [548, 314],
  sky: [265, 83, 386, 134],
};

export const tall: Scene = {
  name: "tall",
  w: 390,
  h: 530,
  picture: "/img/city-tall.png",
  mask: "/img/mask-tall.png",
  spots: [
    spot("dartboard", [9, 9, 107, 103], [58, 105]),
    spot("grove", [130, 27, 162, 83], [147, 7]),
    spot("boulevard", [189, 11, 253, 99], [221, 105]),
    spot("maketabs", [295, 8, 388, 229], [340, 233]),
    spot("server", [8, 126, 91, 272], [57, 288]),
    spot("8bitify", [102, 137, 282, 288], [264, 287]),
    spot("workbench", [8, 333, 100, 398], [54, 416]),
    spot("nanny", [115, 307, 253, 401], [190, 416]),
    spot("console", [276, 357, 377, 407], [326, 416]),
    spot("retro", [14, 435, 90, 496], [56, 506]),
    spot("amd", [120, 448, 195, 493], [156, 506]),
    spot("fifa", [233, 456, 266, 506], [250, 506]),
    spot("libro", [317, 471, 362, 506], [340, 506]),
  ],
  monitor: [144, 168],
  scope: [18, 352],
  game: [298, 378],
  serverLights: [78, 159],
  spark: [223, 349],
  hologram: [233, 456],
  sky: [0, 307, 390, 48],
};

export function loadMask({ w: W, h: H, mask }: Scene): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onerror = reject;
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const g = c.getContext("2d")!;
      g.drawImage(img, 0, 0);
      const rgba = g.getImageData(0, 0, W, H).data;
      resolve(Uint8Array.from({ length: W * H }, (_, i) => Math.round(rgba[i * 4] / 10)));
    };
    img.src = mask;
  });
}

/** A fixed "random" number from 0 to 1, so that every frame agrees with the last. */
const rnd = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

// colour, colour on every second line, first row on the screen
const NOTES: [string, string, number][] = [
  ["#ff3d9a", "#b32b6e", 1], ["#2fe6e0", "#22a5a1", 3], ["#ffab3d", "#b87b2c", 7], ["#9a6bff", "#6e4db8", 2],
];

export function drawScene(g: CanvasRenderingContext2D, scene: Scene, mask: Uint8Array, f: number, over: Spot | null) {
  const { w: W, h: H } = scene;
  const dot = (x: number, y: number, color: string, only?: number) => {
    x |= 0;
    y |= 0;
    if (x < 0 || x >= W || (only !== undefined && mask[y * W + x] !== only)) return;
    g.fillStyle = color;
    g.fillRect(x, y, 1, 1);
  };
  g.clearRect(0, 0, W, H);

  // The monitor: notes roll to the left.
  {
    const [X, Y] = scene.monitor, w = 118, h = 53, glass = PART.monitorGlass;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) dot(X + x, Y + y, (x + f) % 30 === 0 ? "#134050" : y % 6 === 5 ? "#08192a" : y % 2 ? "#06131c" : "#081824", glass);
    NOTES.forEach(([light, dark, row], k) => {
      for (let n = Math.floor(f / 13) - 1; n < f / 13 + 11; n++) {
        if (rnd(n * 5 + k * 31) < 0.4) continue;
        const start = n * 13 - f + Math.floor(rnd(n * 3 + k * 17) * 6), long = 5 + Math.floor(rnd(n * 7 + k) * 3) * 3, r = row + Math.floor(rnd(n * 11 + k * 5) * 3);
        for (let x = Math.max(0, start); x < Math.min(w, start + long); x++) for (let y = 0; y < 4; y++) dot(X + x, Y + r * 6 + y, x < 1 ? "#fff" : y % 2 ? dark : light, glass);
      }
    });
    for (let y = 0; y < h; y++) dot(X, Y + y, "#e6fffd", glass);
  }

  // The oscilloscope.
  const [sx, sy] = scene.scope;
  for (let y = 0; y < 31; y++) for (let x = 0; x < 47; x++) {
    const wave = Math.abs(y - (15.5 - 9.3 * Math.sin(x * 0.3 - f * 0.32))) < 1.05;
    dot(sx + x, sy + y, wave ? (y % 2 ? "#74c98a" : "#9dffb4") : x % 8 === 4 || y % 6 === 2 ? "#0c3c31" : y % 2 ? "#051a18" : "#07221f", PART.scopeGlass);
  }

  // The game machine: a road that comes closer.
  const [gx, gy] = scene.game;
  for (let j = 1; j < 19; j++) for (let x = 0; x < 57; x++) {
    const z = 60 / (j + 1) + f * 0.35, line = Math.abs(((x - 28.5) / (j + 2)) % 1.5) < 0.16;
    dot(gx + x, gy + j, line || z % 4 < 0.55 + j * 0.02 ? "#c43a9c" : "#160a30", PART.machineGlass);
  }

  // Outside: traffic, rain, warning lights.
  const [cx, cy, cw, ch] = scene.sky, lap = cw + 34;
  for (let i = 0; i < 9; i++) {
    const dir = i % 2 ? 1 : -1, speed = 0.7 + rnd(i) * 1.6, y = cy + (0.46 + rnd(i * 7) * 0.39) * ch, x = cx - 14 + ((((rnd(i * 3) * lap + dir * f * speed) % lap) + lap) % lap);
    for (let t = 0; t < 7; t++) dot(x - dir * t, y, t < 1 ? "#ffffff" : t < 3 ? (dir > 0 ? "#ff6f6f" : "#ffe7a8") : dir > 0 ? "#8e2a48" : "#8a6a58", PART.window);
  }
  g.globalAlpha = 0.35;
  for (let i = 0; i < 46; i++) {
    const x = cx + rnd(i) * cw, y = cy + ((rnd(i * 5) * ch + f * (4 + rnd(i * 3) * 4)) % ch);
    for (let t = 0; t < 4; t++) dot(x - t * 0.3, y - t, "#b7c8ff", PART.window);
  }
  g.globalAlpha = 1;
  for (let i = 0; i < 10; i++) if (((f >> 2) + i * 3) % 9 < 5) dot(cx + 35 + i * 34, cy + (0.36 + rnd(i * 9) * 0.15) * ch, "#ff4d5e", PART.window);

  // Server lights, sparks at the soldering tip, steam from the noodles, the hologram's scan line.
  const [lx, ly] = scene.serverLights, [px, py] = scene.spark, [hx, hy] = scene.hologram;
  for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) if (rnd(i * 9 + k * 5 + (f >> 2)) > 0.5) dot(lx + k * 3, ly + i * 13, ["#2fe6e0", "#ffab3d", "#7dff9a"][(i + k) % 3], PART.server);
  for (let i = 0; i < 6; i++) if (rnd(i + f * 3) > 0.45) {
    const r = rnd(i * 7 + f) * 7;
    dot(px + (rnd(i + f) - 0.5) * r * 2, py + rnd(i * 3 + f) * r, ["#fff6d8", "#ffab3d", "#ff7a4d"][i % 3]);
  }
  if (scene.steam) for (let i = 0; i < 12; i++) {
    const t = ((f * 0.6 + i * 5) % 40) / 40, x = scene.steam[0] + 3 * Math.sin(t * 8 + i) * (t + 0.3) + ((i % 3) - 1) * 2, y = scene.steam[1] - t * 34;
    g.globalAlpha = (1 - t) * 0.45;
    dot(x, y, "#d8d6ec");
    dot(x + 1, y, "#d8d6ec");
  }
  g.globalAlpha = 0.5;
  for (let x = 0; x < 35; x++) dot(hx + x, hy + ((f * 0.8) % 36), "#ffffff", PART.ball);
  g.globalAlpha = 1;

  // A light edge round the object that is picked.
  if (over) {
    const [x0, y0, x1, y1] = over.box, on = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && over.parts.includes(mask[y * W + x]);
    for (let y = Math.max(0, y0 - 2); y <= Math.min(H - 1, y1 + 2); y++) for (let x = Math.max(0, x0 - 2); x <= Math.min(W - 1, x1 + 2); x++) {
      if (!on(x, y) && (on(x + 1, y) || on(x - 1, y) || on(x, y + 1) || on(x, y - 1))) dot(x, y, f % 6 < 3 ? "#ffffff" : "#a8fffb");
    }
  }
}
