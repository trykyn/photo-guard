const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');
const F = 'C:/Users/eunji/AppData/Local/Temp/claude/s/628311622387/scratchpad/fonts/';
const out = process.argv[2];
const fontFiles = ['GreatVibes-Regular.ttf', 'Allura-Regular.ttf', 'Cormorant-Italic-500.ttf', 'Jost-300.ttf', 'Jost-400.ttf', 'Jost-500.ttf', 'Italiana-Regular.ttf'].map(f => F + f);
const URL_ = 'blog.naver.com/ejinny3052';
const designs = {
  // 서명: 필기체 이름 + 작은 주소
  sign: `<text x="800" y="210" text-anchor="middle" font-family="Allura" font-size="240">Ejinny</text>
         <text x="800" y="365" text-anchor="middle" font-family="Jost" font-weight="400" font-size="40" letter-spacing="9">${URL_}</text>`,
  // 클래식: 세리프 이탤릭 한 줄
  serif: `<text x="800" y="200" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-weight="500" font-size="120">${URL_}</text>`,
  // 모던: 얇은 주소 + 굵은 아이디
  modern: `<text x="800" y="200" text-anchor="middle" font-family="Jost" font-size="96" letter-spacing="3"><tspan font-weight="300">blog.naver.com/</tspan><tspan font-weight="500">ejinny3052</tspan></text>`,
};
for (const [k, body] of Object.entries(designs)) for (const [cn, col] of [['white', '#ffffff'], ['black', '#141414']]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="420" viewBox="0 0 1600 420"><g fill="${col}">${body}</g></svg>`;
  const r = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Jost' }, fitTo: { mode: 'zoom', value: 2 } });
  const bb = r.getBBox();
  bb.x -= 6; bb.y -= 6; bb.width += 12; bb.height += 12;
  r.cropByBBox(bb);
  const png = r.render();
  fs.writeFileSync(`${out}/blog-${k}-${cn}.png`, png.asPng());
  console.log(k, cn, png.width, png.height);
}
