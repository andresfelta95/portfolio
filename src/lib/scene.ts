// The workshop picture and everything that moves in it. Drawn on a canvas over
// public/img/city.png, one canvas pixel per picture pixel.

export const W = 960;
export const H = 410;

/** What each pixel of public/img/mask.png belongs to (red channel / 10). */
const PART = {
  server: 1, darts: 2, scope: 3, board: 4, arm: 5, machine: 6, monitor: 7, guitar: 8, tube: 9, card: 10,
  ball: 11, vault: 12, sign: 13, map: 14, window: 18, monitorGlass: 19, scopeGlass: 20, machineGlass: 21,
};

/** An object on the bench that opens a project: its box in picture pixels and its parts in the mask. */
export interface Spot {
  id: string;
  box: [number, number, number, number];
  parts: number[];
}

export const spots: Spot[] = [
  { id: "server", box: [118, 170, 207, 322], parts: [PART.server] },
  { id: "dartboard", box: [125, 61, 222, 156], parts: [PART.darts] },
  { id: "grove", box: [226, 149, 258, 206], parts: [PART.map] },
  { id: "workbench", box: [220, 255, 312, 320], parts: [PART.scope, PART.scopeGlass] },
  { id: "nanny", box: [328, 186, 437, 326], parts: [PART.board, PART.arm] },
  { id: "console", box: [444, 283, 546, 332], parts: [PART.machine, PART.machineGlass] },
  { id: "8bitify", box: [535, 187, 715, 336], parts: [PART.monitor, PART.monitorGlass] },
  { id: "maketabs", box: [700, 12, 772, 228], parts: [PART.guitar] },
  { id: "boulevard", box: [773, 69, 837, 158], parts: [PART.sign] },
  { id: "retro", box: [721, 249, 798, 315], parts: [PART.tube] },
  { id: "amd", box: [797, 270, 862, 314], parts: [PART.card] },
  { id: "fifa", box: [718, 286, 752, 336], parts: [PART.ball] },
  { id: "libro", box: [780, 299, 825, 334], parts: [PART.vault] },
];

export function loadMask(): Promise<Uint8Array> {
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
    img.src = "/img/mask.png";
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

export function drawScene(g: CanvasRenderingContext2D, mask: Uint8Array, f: number, over: Spot | null) {
  const dot = (x: number, y: number, color: string, only?: number) => {
    x |= 0;
    y |= 0;
    if (only !== undefined && mask[y * W + x] !== only) return;
    g.fillStyle = color;
    g.fillRect(x, y, 1, 1);
  };
  g.clearRect(0, 0, W, H);

  // The monitor: notes roll to the left.
  {
    const X = 577, Y = 218, w = 118, h = 53, glass = PART.monitorGlass;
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
  for (let y = 0; y < 31; y++) for (let x = 0; x < 47; x++) {
    const wave = Math.abs(y - (15.5 - 9.3 * Math.sin(x * 0.3 - f * 0.32))) < 1.05;
    dot(230 + x, 274 + y, wave ? (y % 2 ? "#74c98a" : "#9dffb4") : x % 8 === 4 || y % 6 === 2 ? "#0c3c31" : y % 2 ? "#051a18" : "#07221f", PART.scopeGlass);
  }

  // The game machine: a road that comes closer.
  for (let j = 1; j < 19; j++) for (let x = 0; x < 57; x++) {
    const z = 60 / (j + 1) + f * 0.35, line = Math.abs(((x - 28.5) / (j + 2)) % 1.5) < 0.16;
    dot(467 + x, 303 + j, line || z % 4 < 0.55 + j * 0.02 ? "#c43a9c" : "#160a30", PART.machineGlass);
  }

  // Outside: traffic, rain, warning lights.
  for (let i = 0; i < 9; i++) {
    const dir = i % 2 ? 1 : -1, speed = 0.7 + rnd(i) * 1.6, y = 145 + rnd(i * 7) * 52, x = 251 + ((((rnd(i * 3) * 420 + dir * f * speed) % 420) + 420) % 420);
    for (let t = 0; t < 7; t++) dot(x - dir * t, y, t < 1 ? "#ffffff" : t < 3 ? (dir > 0 ? "#ff6f6f" : "#ffe7a8") : dir > 0 ? "#8e2a48" : "#8a6a58", PART.window);
  }
  g.globalAlpha = 0.35;
  for (let i = 0; i < 46; i++) {
    const x = 265 + rnd(i) * 386, y = 83 + ((rnd(i * 5) * 140 + f * (4 + rnd(i * 3) * 4)) % 140);
    for (let t = 0; t < 4; t++) dot(x - t * 0.3, y - t, "#b7c8ff", PART.window);
  }
  g.globalAlpha = 1;
  for (let i = 0; i < 10; i++) if (((f >> 2) + i * 3) % 9 < 5) dot(300 + i * 34, 132 + rnd(i * 9) * 20, "#ff4d5e", PART.window);

  // Server lights, sparks at the soldering tip, steam from the noodles, the hologram's scan line.
  for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) if (rnd(i * 9 + k * 5 + (f >> 2)) > 0.5) dot(188 + k * 3, 203 + i * 13, ["#2fe6e0", "#ffab3d", "#7dff9a"][(i + k) % 3], PART.server);
  for (let i = 0; i < 6; i++) if (rnd(i + f * 3) > 0.45) {
    const r = rnd(i * 7 + f) * 7;
    dot(406 + (rnd(i + f) - 0.5) * r * 2, 273 + rnd(i * 3 + f) * r, ["#fff6d8", "#ffab3d", "#ff7a4d"][i % 3]);
  }
  for (let i = 0; i < 12; i++) {
    const t = ((f * 0.6 + i * 5) % 40) / 40, x = 548 + 3 * Math.sin(t * 8 + i) * (t + 0.3) + ((i % 3) - 1) * 2, y = 314 - t * 34;
    g.globalAlpha = (1 - t) * 0.45;
    dot(x, y, "#d8d6ec");
    dot(x + 1, y, "#d8d6ec");
  }
  g.globalAlpha = 0.5;
  for (let x = 718; x < 753; x++) dot(x, 286 + ((f * 0.8) % 36), "#ffffff", PART.ball);
  g.globalAlpha = 1;

  // A light edge round the object that is picked.
  if (over) {
    const [x0, y0, x1, y1] = over.box, on = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && over.parts.includes(mask[y * W + x]);
    for (let y = Math.max(0, y0 - 2); y <= Math.min(H - 1, y1 + 2); y++) for (let x = Math.max(0, x0 - 2); x <= Math.min(W - 1, x1 + 2); x++) {
      if (!on(x, y) && (on(x + 1, y) || on(x - 1, y) || on(x, y + 1) || on(x, y - 1))) dot(x, y, f % 6 < 3 ? "#ffffff" : "#a8fffb");
    }
  }
}
