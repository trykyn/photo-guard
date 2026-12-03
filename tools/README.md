# 워터마크 PNG 만들기

- `wm-sign.js` — 손글씨 서명 (Ejinny + 가는 선 + BLOG.NAVER.COM/EJINNY3052). 획 좌표는 `sig-strokes.js`, 펜 굵기 계산은 `sig.js`.
- `wm.js` — 클래식(Cormorant Garamond Italic) / 모던(Jost) 한 줄 워터마크. (예전 sign 디자인도 들어 있으니 sign은 wm-sign.js 결과를 쓸 것)

필요한 것: `npm i @resvg/resvg-js`, 폰트 파일(Google Fonts, OFL) — 스크립트의 `F` 경로를 폰트 폴더로 바꾸기.
가변 폰트는 `uv run --with fonttools fonttools varLib.instancer "Jost[wght].ttf" wght=500 -o Jost-500.ttf` 로 굵기 고정.

실행: `node wm-sign.js ../wm` → `wm/blog-sign-white.png`, `blog-sign-black.png`
