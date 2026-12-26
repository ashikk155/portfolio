type Draw = (x: CanvasRenderingContext2D) => void;
const W = 1200, H = 700;

/** Draw something in 2D, then hand back random points from inside it. */
function sample(draw: Draw, height: number) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.fillStyle = x.strokeStyle = "#fff";
  x.lineCap = x.lineJoin = "round";
  draw(x);
  const d = x.getImageData(0, 0, W, H).data, hits: number[] = [];
  for (let i = 0; i < W * H; i++) if (d[i * 4 + 3] > 128) hits.push(i);
  const k = height / H;
  return (depth = 0.28): [number, number, number] => {
    const i = hits[(Math.random() * hits.length) | 0] ?? 0;
    return [((i % W) + Math.random() - W / 2) * k, (H / 2 - ((i / W) | 0) - Math.random()) * k, (Math.random() - 0.5) * depth];
  };
}

const line = (x: CanvasRenderingContext2D, w: number, ...p: number[]) => {
  x.lineWidth = w; x.beginPath(); x.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]);
  x.stroke();
};
const poly = (x: CanvasRenderingContext2D, ...p: number[]) => {
  x.beginPath(); x.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]);
  x.closePath(); x.fill();
};
const words = (lines: string[], size: number, font: string): Draw => (x) => {
  x.font = `900 ${size}px ${font}`;
  if ("fontStretch" in x) x.fontStretch = "expanded";
  x.textAlign = "center"; x.textBaseline = "middle";
  lines.forEach((l, i) => x.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * size * 0.88, 1180));
};

export const shapeNames = ["position", "house", "road", "body", "hand", "photo", "cap", "hello"] as const;
export type ShapeName = (typeof shapeNames)[number];

/** Builds point clouds for the shapes a page uses. Unused ones stay at zero. */
export function buildShapes(n: number, used: Set<ShapeName>, small: boolean, font: string) {
  const R = Math.random;
  const r = new Float32Array(n * 4).map(() => R());
  const out = Object.fromEntries(shapeNames.map((k) => [k, new Float32Array(n * 3)])) as Record<ShapeName, Float32Array>;
  const fill = (k: ShapeName, point: (i: number) => number[]) => {
    if (used.has(k)) for (let i = 0; i < n; i++) out[k].set(point(i), i * 3);
  };

  if (used.has("position")) fill("position", ((s) => () => s())(sample(small ? words(["ASHIK", "TOMY"], 330, font) : words(["ASHIK TOMY"], 210, font), 5.6)));
  if (used.has("hello")) fill("hello", ((s) => () => s())(sample(words(["HELLO"], 330, font), 5.6)));
  if (used.has("house")) {
    const walls = sample((x) => { line(x, 34, 300, 350, 600, 90, 900, 350); line(x, 34, 370, 320, 370, 640, 830, 640, 830, 320); line(x, 30, 770, 150, 770, 235); }, 4.6);
    const heart = sample((x) => {
      const cx = 600, cy = 455, s = 105;
      x.beginPath(); x.moveTo(cx, cy + s);
      x.bezierCurveTo(cx - s * 1.7, cy - s * 0.1, cx - s * 0.9, cy - s * 1.25, cx, cy - s * 0.4);
      x.bezierCurveTo(cx + s * 0.9, cy - s * 1.25, cx + s * 1.7, cy - s * 0.1, cx, cy + s); x.fill();
    }, 4.6);
    fill("house", (i) => (r[i * 4] < 0.34 ? heart() : walls()));
  }
  fill("road", () => {
    const gx = ((R() * 5) | 0) - 2, gz = ((R() * 5) | 0) - 2, h = 0.25 + ((gx * 7 + gz * 13 + 40) % 5) * 0.24;
    const side = () => (R() < 0.5 ? -0.3 : 0.3), along = () => (R() - 0.5) * 0.6, X = gx * 1.05, Z = gz * 1.05;
    if (R() < 0.34) return [X + side(), R() * h, Z + side()];
    const y = R() < 0.6 ? h : 0;
    return R() < 0.5 ? [X + side(), y, Z + along()] : [X + along(), y, Z + side()];
  });
  if (used.has("body")) fill("body", ((s) => () => s())(sample((x) => {
    x.beginPath(); x.arc(600, 95, 52, 0, 7); x.fill();
    line(x, 92, 600, 215, 600, 380); line(x, 36, 570, 195, 505, 310, 480, 420); line(x, 36, 630, 195, 695, 310, 722, 420);
    line(x, 46, 578, 400, 560, 530, 548, 665); line(x, 46, 622, 400, 642, 530, 655, 665);
  }, 4.4)));
  if (used.has("hand")) fill("hand", ((s) => () => s())(sample((x) => {
    x.beginPath(); x.roundRect(480, 370, 230, 240, 70); x.fill();
    line(x, 96, 595, 560, 595, 690); line(x, 56, 508, 400, 470, 270, 452, 165); line(x, 58, 568, 385, 558, 230, 553, 95);
    line(x, 57, 630, 385, 645, 235, 655, 115); line(x, 50, 688, 410, 728, 295, 750, 205); line(x, 60, 500, 530, 405, 450, 340, 360);
  }, 4.7)));
  if (used.has("photo")) fill("photo", ((s) => () => s())(sample((x) => {
    x.lineWidth = 26; x.strokeRect(375, 45, 450, 590); x.lineWidth = 9; x.strokeRect(420, 90, 360, 385);
    x.beginPath(); x.arc(707, 172, 42, 0, 7); x.fill();
    poly(x, 425, 470, 425, 390, 520, 240, 610, 380, 665, 310, 775, 440, 775, 470);
    line(x, 12, 500, 555, 700, 555);
  }, 4.9)));
  if (used.has("cap")) {
    const board = sample((x) => { poly(x, 600, 110, 1010, 270, 600, 430, 190, 270); x.clearRect(0, 0, 0, 0); }, 4.6);
    const rim = sample((x) => { line(x, 15, 600, 110, 1010, 270, 600, 430, 190, 270, 600, 110); }, 4.6);
    const base = sample((x) => { x.beginPath(); x.moveTo(385, 372); x.lineTo(385, 520); x.quadraticCurveTo(600, 640, 815, 520); x.lineTo(815, 372); x.lineTo(600, 456); x.closePath(); x.fill(); }, 4.6);
    const tassel = sample((x) => { line(x, 13, 600, 270, 930, 320, 930, 500); poly(x, 912, 490, 948, 490, 968, 610, 892, 610); }, 4.6);
    fill("cap", (i) => { const q = r[i * 4]; return q > 0.9 ? tassel(0.12) : q > 0.62 ? base(0.8) : q > 0.4 ? rim(0.1) : board(0.1); });
  }
  return { r, shapes: out };
}
