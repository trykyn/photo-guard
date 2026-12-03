// 손글씨 서명 생성기: 중심선 점들 → Catmull-Rom 곡선 → 펜 압력/기울기에 따라 굵기가 변하는 선
const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');
const SLANT = Math.tan(22 * Math.PI / 180), BASE = 260;
const sk = ([x, y]) => [x + (BASE - y) * SLANT, y];

function spline(pts, n = 14) {
  const P = [pts[0], ...pts, pts[pts.length - 1]], out = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    for (let t = 0; t < 1; t += 1 / n) {
      const t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// 굵기: 기본 × 펜 각도(세로획이 살짝 굵게) × 시작·끝 가늘게(빠른 펜)
function stroke(pts, { w = 6, taperIn = 0.12, taperOut = 0.25, nib = 1 } = {}) {
  const s = spline(pts.map(sk));
  const L = [0]; for (let i = 1; i < s.length; i++) L.push(L[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]));
  const tot = L[L.length - 1];
  let out = '';
  for (let i = 1; i < s.length; i++) {
    const u = L[i] / tot;
    const a = Math.atan2(s[i][1] - s[i - 1][1], s[i][0] - s[i - 1][0]);
    const dir = 0.72 + 0.28 * Math.abs(Math.sin(a - 0.5)) ** 1.5 * nib + 0.28 * (1 - nib);
    const tin = Math.min(1, u / taperIn), tout = Math.min(1, (1 - u) / taperOut);
    const ww = w * dir * (0.25 + 0.75 * Math.sqrt(Math.min(tin, tout)));
    out += `<line x1="${s[i - 1][0].toFixed(1)}" y1="${s[i - 1][1].toFixed(1)}" x2="${s[i][0].toFixed(1)}" y2="${s[i][1].toFixed(1)}" stroke-width="${ww.toFixed(2)}"/>`;
  }
  return out;
}

module.exports = { stroke, sk };

if (require.main === module) {
  const strokes = require('./sig-strokes.js');
  const body = strokes.map(([p, o]) => stroke(p, o)).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="460" viewBox="0 0 1000 460"><rect width="1000" height="460" fill="#f3f2ef"/>
  <g stroke="#161616" stroke-linecap="round" fill="none">${body}</g></svg>`;
  fs.writeFileSync('sig.png', new Resvg(svg, { fitTo: { mode: 'width', value: 1000 } }).render().asPng());
}
