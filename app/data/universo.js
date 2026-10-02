// Concept map of the "Sobre mí" page. Copy (labels and blurbs) lives in
// translations (`about.universe.nodes[id]`); this file is structure only.

// `angle` points away from the center (degrees, screen coordinates).
export const GROUPS = [
  { id: "design", color: "#0445af", angle: 225 },
  { id: "clients", color: "#c2410c", angle: 315 },
  { id: "dev", color: "#15803d", angle: 135 },
  { id: "business", color: "#7e22ce", angle: 45 },
];

export const NODES = {
  design: ["ux-research", "design-system", "prototyping", "accessibility", "branding", "hierarchy"],
  clients: ["brief", "discovery", "scope", "feedback", "proposal", "trust"],
  dev: ["frontend", "mvp", "custom-apps", "saas", "performance", "deploy"],
  business: ["b2b", "startups", "local-business", "conversion", "scalability", "metrics"],
};

// Links between terms of different groups (the hubs and the center are
// connected automatically).
export const CROSS_LINKS = [
  ["ux-research", "discovery"],
  ["design-system", "scalability"],
  ["design-system", "frontend"],
  ["prototyping", "feedback"],
  ["branding", "local-business"],
  ["accessibility", "performance"],
  ["brief", "custom-apps"],
  ["scope", "mvp"],
  ["proposal", "conversion"],
  ["trust", "deploy"],
  ["saas", "b2b"],
  ["mvp", "startups"],
  ["metrics", "ux-research"],
  ["hierarchy", "conversion"],
];

// Positions inside the map as percentages (x, y).
// "wide": hubs on the diagonals, satellites fanned out on two staggered rings.
// "tall" (phones): a tall canvas, one band per group: the hub on top and the
// satellites in two staggered columns below it. Its height is TALL_HEIGHT px.
const WIDE = { rx: 14, ry: 14.5, ring: 1.9, spread: 150, edge: [9, 91, 5, 95], hubDist: [22, 21] };
export const TALL_HEIGHT = 940;
const TALL = { top: 26, firstHub: 90, band: 210, left: [48, 96, 144], right: [72, 120, 168], cols: [25, 75] };
const rad = (d) => (d * Math.PI) / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r2 = (v) => Math.round(v * 100) / 100;

function layoutWide() {
  const { rx, ry, hubDist, ring, spread, edge } = WIDE;
  const pos = { center: { x: 50, y: 50 } };
  for (const g of GROUPS) {
    const hx = 50 + Math.cos(rad(g.angle)) * hubDist[0];
    const hy = 50 + Math.sin(rad(g.angle)) * hubDist[1];
    pos[g.id] = { x: r2(hx), y: r2(hy) };
    const ids = NODES[g.id];
    const step = spread / (ids.length - 1);
    ids.forEach((id, i) => {
      const a = g.angle - spread / 2 + i * step;
      const k = i % 2 ? ring : 1;
      pos[id] = {
        x: r2(clamp(hx + Math.cos(rad(a)) * rx * k, edge[0], edge[1])),
        y: r2(clamp(hy + Math.sin(rad(a)) * ry * k, edge[2], edge[3])),
      };
    });
  }
  return pos;
}

function layoutTall() {
  const { top, firstHub, band, left, right, cols } = TALL;
  const pct = (y) => r2((y / TALL_HEIGHT) * 100);
  const pos = { center: { x: 50, y: pct(top) } };
  GROUPS.forEach((g, gi) => {
    const hy = firstHub + gi * band;
    pos[g.id] = { x: 50, y: pct(hy) };
    NODES[g.id].forEach((id, i) => {
      // Alternate columns so neighbors never share a row.
      const col = i % 2;
      const dy = (col ? right : left)[Math.floor(i / 2)];
      pos[id] = { x: cols[col], y: pct(hy + dy) };
    });
  });
  return pos;
}

export const layoutMap = (kind) => (kind === "tall" ? layoutTall() : layoutWide());

export const EDGES = [
  ...GROUPS.map((g) => ["center", g.id]),
  ...GROUPS.flatMap((g) => NODES[g.id].map((id) => [g.id, id])),
  ...CROSS_LINKS,
];
