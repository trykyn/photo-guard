const { Resvg } = require('@resvg/resvg-js'); const fs = require('fs');
const { stroke } = require('./sig.js'); const strokes = require('./sig-strokes.js');
const F = 'C:/Users/eunji/AppData/Local/Temp/claude/s/628311622387/scratchpad/fonts/';
const out = process.argv[2], bg = process.argv[3];
const sig = strokes.map(([p, o]) => stroke(p, o)).join('');
const CX = 450;
for (const [cn, col] of [['white', '#ffffff'], ['black', '#141414']]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="560" viewBox="0 0 1000 560">
    ${bg ? `<rect width="1000" height="560" fill="${cn === 'white' ? '#3a3834' : '#f3f2ef'}"/>` : ''}
    <g stroke="${col}" stroke-linecap="round" fill="none">${sig}</g>
    <line x1="${CX - 190}" y1="428" x2="${CX + 190}" y2="428" stroke="${col}" stroke-width="2" stroke-linecap="round" opacity=".85"/>
    <text x="${CX + 5}" y="482" text-anchor="middle" fill="${col}" font-family="Jost" font-weight="500" font-size="29" letter-spacing="8">BLOG.NAVER.COM/EJINNY3052</text>
  </svg>`;
  const r = new Resvg(svg, { font: { fontFiles: [F + 'Jost-400.ttf'], loadSystemFonts: false }, fitTo: { mode: 'zoom', value: 2 } });
  if (!bg) { const bb = r.getBBox(); bb.x -= 6; bb.y -= 6; bb.width += 12; bb.height += 12; r.cropByBBox(bb); }
  const png = r.render();
  fs.writeFileSync(`${out}/blog-sign-${cn}${bg ? '-bg' : ''}.png`, png.asPng());
  console.log(cn, png.width, png.height);
}
