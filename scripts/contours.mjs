// Generates src/contours.mjs: decorative topographic contour lines (marching squares
// over a few gaussian hills). Run: node scripts/contours.mjs > src/contours.mjs
const W = 560, H = 420, S = 6;
const hills = [
  [370, 160, 62, 0.95], [300, 210, 90, 0.35], [215, 300, 55, 0.6],
  [470, 300, 48, 0.5], [150, 110, 75, 0.4], [510, 70, 50, 0.3], [90, 330, 60, 0.25],
];
const f = (x, y) => hills.reduce((s, [cx, cy, r, h]) => s + h * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * r * r)), 0)
  + 0.05 * Math.sin(x / 41 + y / 67) * Math.cos(y / 31 - x / 90) + 0.03 * Math.sin(x / 19) * Math.sin(y / 23);
const nx = Math.floor(W / S) + 1, ny = Math.floor(H / S) + 1;
const g = []; for (let j = 0; j < ny; j++) { g[j] = []; for (let i = 0; i < nx; i++) g[j][i] = f(i * S, j * S); }
const levels = []; for (let l = 0.1; l < 1.0; l += 0.07) levels.push(l);
const key = (p) => p.map((v) => v.toFixed(2)).join(",");
const paths = [];
levels.forEach((L, li) => {
  const segs = [];
  const interp = (x1, y1, v1, x2, y2, v2) => { const t = (L - v1) / (v2 - v1); return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const x = i * S, y = j * S;
    const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], d = g[j + 1][i];
    const e = [];
    if ((a < L) !== (b < L)) e.push(interp(x, y, a, x + S, y, b));
    if ((b < L) !== (c < L)) e.push(interp(x + S, y, b, x + S, y + S, c));
    if ((c < L) !== (d < L)) e.push(interp(x + S, y + S, c, x, y + S, d));
    if ((d < L) !== (a < L)) e.push(interp(x, y + S, d, x, y, a));
    if (e.length === 2) segs.push(e); else if (e.length === 4) { segs.push([e[0], e[1]]); segs.push([e[2], e[3]]); }
  }
  // chain segments
  const adj = new Map(); const add = (k, s) => { if (!adj.has(k)) adj.set(k, []); adj.get(k).push(s); };
  segs.forEach((s, idx) => { add(key(s[0]), idx); add(key(s[1]), idx); });
  const used = new Set();
  for (let s0 = 0; s0 < segs.length; s0++) {
    if (used.has(s0)) continue; used.add(s0);
    let line = [segs[s0][0], segs[s0][1]];
    for (const dir of [1, -1]) {
      for (;;) {
        const end = dir === 1 ? line[line.length - 1] : line[0];
        const next = (adj.get(key(end)) || []).find((k) => !used.has(k));
        if (next === undefined) break; used.add(next);
        const s = segs[next]; const p = key(s[0]) === key(end) ? s[1] : s[0];
        dir === 1 ? line.push(p) : line.unshift(p);
      }
    }
    // simplify: keep every 3rd point
    const pts = line.filter((_, k) => k % 3 === 0 || k === line.length - 1);
    if (pts.length < 4) continue;
    const r = (v) => Math.round(v);
    let d = `M${r(pts[0][0])} ${r(pts[0][1])}`;
    for (let k = 0; k < pts.length - 1; k++) {
      const p0 = pts[k - 1] || pts[k], p1 = pts[k], p2 = pts[k + 1], p3 = pts[k + 2] || p2;
      d += `C${r(p1[0] + (p2[0] - p0[0]) / 6)} ${r(p1[1] + (p2[1] - p0[1]) / 6)} ${r(p2[0] - (p3[0] - p1[0]) / 6)} ${r(p2[1] - (p3[1] - p1[1]) / 6)} ${r(p2[0])} ${r(p2[1])}`;
    }
    paths.push(`<path${li % 4 === 3 ? ' class="index"' : ""} d="${d}"/>`);
  }
});
const svg = `<svg class="contours" viewBox="0 0 ${W} ${H}" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">${paths.join("")}<g class="summit"><circle cx="370" cy="160" r="4"/><circle cx="370" cy="160" r="11"/></g></svg>`;
process.stdout.write(`// Generated topographic contour lines (decorative). Regenerate rather than hand-edit.\nexport const contours = ${JSON.stringify(svg)};\n`);
