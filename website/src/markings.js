/*
 * Road markings (M1–M34) drawn as a small piece of road, seen from above, in the same 100x100 box as the
 * signs. Transportstyrelsen's own marking pictures are tiny thumbnails of a lone line on black, which a
 * learner cannot tell apart; here every marking sits where it belongs on the road. You drive up the page.
 * Loaded after scenes.js: Signs.g() uses window.MARKINGS[name] when there is one.
 */
(function (global) {
  'use strict';
  const W = '#f8fafc', Y = '#facc15', ASPH = '#5b6168', GRASS = '#7fae6a', KERB = '#b8bcc2';
  const r = (x, y, w, h, c = W, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${extra}/>`;
  /** a vertical dashed line at x: dash length, gap, width; phase shifts the pattern */
  function vline(x, dash, gap, w = 1.8, c = W, y0 = 0, y1 = 100, phase = 0) {
    if (!gap) return r(x - w / 2, y0, w, y1 - y0, c);
    let s = ''; for (let y = y0 - phase; y < y1; y += dash + gap) { const a = Math.max(y, y0), b = Math.min(y + dash, y1); if (b > a) s += r(x - w / 2, a, w, b - a, c); }
    return s;
  }
  /** plain road: asphalt from x0 to x1, grass outside; pave: a pavement on the right */
  const road = (x0 = 12, x1 = 88, pave = false) => r(0, 0, 100, 100, GRASS) + r(x0, 0, x1 - x0, 100, ASPH) + (pave ? r(x1, 0, 100 - x1, 100, KERB) + r(x1, 0, 1.2, 100, '#8b9097') : '');
  /** text painted on the road, long and narrow as real road text is */
  const text = (t, x, y, size = 11, c = W) => `<text x="${x}" y="${y}" transform="translate(${x} ${y}) scale(1 1.7) translate(${-x} ${-y})" text-anchor="middle" font-family="Arial Narrow,Arial,Helvetica,sans-serif" font-weight="700" font-size="${size}" fill="${c}">${t}</text>`;
  const up = (x, y, s = 1, c = W) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-2 14 L-2 -4 L-6 -4 L0 -14 L6 -4 L2 -4 L2 14 Z" fill="${c}"/>`;
  const bike = (x, y, s = 1, c = W) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="-7" cy="3" r="5"/><circle cx="7" cy="3" r="5"/><path d="M-7 3 L-2 -5 L5 -5 L7 3 M-2 -5 L1 3 L5 -5 M-3 -8 L0 -8 M5 -5 L4 -9 L7 -9"/></g>`;
  const walker = (x, y, s = 1, c = W) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-3" cy="-12" r="2.6"/><path d="M-6 -8 L0 -8 L1 2 L3 12 L0 12 L-2 4 L-4 12 L-7 12 L-5 2 Z"/><circle cx="6" cy="-3" r="1.9"/><path d="M4 0 L8 0 L8.5 6 L9.5 12 L7.5 12 L6 7 L5 12 L3 12 L3.6 6 Z"/></g>`;
  const wheelchair = (x, y, s = 1, c = W) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-2" cy="-12" r="2.8" fill="${c}"/><path d="M-3 -7 L-3 2 L6 2 L9 10" stroke="${c}" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M-3 -3 L4 -3" stroke="${c}" stroke-width="2.4"/><circle cx="-1" cy="5" r="7.5" fill="none" stroke="${c}" stroke-width="2"/></g>`;
  /** a crossing road at the top of the picture (y 0..h) */
  const crossRoad = (h = 24) => r(0, 0, 100, h, ASPH);

  const M = {
    m1: () => road() + vline(50, 6, 15),                                           // centre line: short dashes, long gaps
    m2: () => road() + vline(15, 3, 4, 1.4) + vline(85, 3, 4, 1.4),                 // edge lines
    m3: () => road() + vline(50, 15, 5),                                           // warning line: long dashes, short gaps
    m4: () => road(12, 88) + r(86, 28, 14, 44, ASPH) + vline(85, 4, 4, 1.4, W, 0, 28) + vline(85, 4, 4, 1.4, W, 72, 100) + vline(85, 2, 2, 2.2, W, 28, 72) + vline(50, 6, 15), // guide line across a side road
    m5: () => road(12, 88) + vline(68, 2, 2, 2.4) + bike(79, 52, 0.62) + vline(50, 6, 15),   // cycle lane line
    m6: () => road(12, 88) + vline(60, 8, 8, 3.4) + text('BUSS', 75.5, 58, 8),          // bus lane line
    m7: () => road(8, 92) + vline(36, 6, 6, 1.4) + vline(39, 6, 6, 1.4) + vline(61, 6, 6, 1.4) + vline(64, 6, 6, 1.4), // reversible lane
    m8: () => road() + vline(50, 0, 0),                                             // solid line
    m9: () => road() + `<path d="M50 100 L50 70 L24 0 M50 70 L76 0" stroke="${W}" stroke-width="1.8" fill="none"/>` +
      [6, 19, 32, 45, 58].map((y) => { const hw = 26 * (70 - y) / 70 - 1; return `<path d="M${50 - hw} ${y} L50 ${y + 9} L${50 + hw} ${y}" stroke="${W}" stroke-width="2.4" fill="none"/>`; }).join(''), // hatched area
    m10: () => road() + vline(47.5, 6, 15, 1.6) + vline(52.5, 0, 0, 1.6),          // centre line beside a solid line
    m11: () => road() + vline(47.5, 15, 5, 1.6) + vline(52.5, 0, 0, 1.6),          // warning line beside a solid line
    m12: () => road() + vline(47.5, 6, 15, 1.6) + vline(52.5, 15, 5, 1.6),         // centre line and warning line
    m13: () => road() + crossRoad() + r(50, 30, 38, 4) + vline(50, 6, 15, 1.8, W, 30, 100),   // stop line
    m14: () => road() + crossRoad() + [0, 1, 2, 3].map((i) => `<path d="M${53 + i * 9} 29 L${60 + i * 9} 29 L${56.5 + i * 9} 37 Z" fill="${W}"/>`).join('') + vline(50, 6, 15, 1.8, W, 30, 100), // give-way line
    m15: () => road() + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => r(15 + i * 9.4, 38, 5, 24)).join(''),   // zebra crossing
    m16: () => road() + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => r(14 + i * 7.6, 40, 4, 4) + r(14 + i * 7.6, 56, 4, 4)).join(''), // cycle crossing
    m17: () => road() + r(12, 40, 76, 20, '#6b7178') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => r(13 + i * 7.6, i % 2 ? 40 : 44, 3.8, 4) + r(13 + i * 7.6, i % 2 ? 56 : 52, 3.8, 4)).join(''), // speed bump
    m17a: () => road() + crossRoad(18) + r(50, 62, 38, 3.5) + r(50, 26, 38, 2) + r(50, 26, 1.6, 38) + bike(69, 44, 0.8) + vline(50, 6, 15, 1.8, W, 64, 100), // cycle box
    m18: () => road() + `<path d="M56 22 L82 22 L69 82 Z" fill="none" stroke="${W}" stroke-width="3" stroke-linejoin="round"/><path d="M58.5 24.5 L79.5 24.5 L79 27.5 L59 27.5 Z" fill="${W}"/>` + vline(50, 6, 15), // give way or stop ahead
    m19: () => road() + vline(50, 0, 0, 1.6, W, 60, 100) + vline(50, 6, 15, 1.6, W, 0, 60) + up(31, 50, 1.2) + `<path transform="translate(69 52) scale(1.2)" d="M-2 14 L-2 -2 Q-2 -6 2 -6 L4 -6 L4 -10 L11 -4 L4 2 L4 -2 L2 -2 L2 14 Z" fill="${W}"/>`, // lane arrows
    m20: () => road() + vline(50, 6, 6, 1.6, W, 40, 100) + `<path d="M31 90 L31 62 Q31 46 52 38 L58 35.5 L56 31 L70 34 L61 44 L59.5 39.5 L54 42 Q36 49 36 62 L36 90 Z" fill="${W}"/>`, // change lanes
    m21: () => road(12, 88, true) + vline(86, 0, 0, 1.8, Y),                         // yellow solid: no stopping or parking
    m22: () => road(12, 88, true) + vline(86, 6, 5, 1.8, Y),                         // yellow dashed: no parking
    m23: () => road(12, 88, true) + `<path d="M86 6 ${Array.from({ length: 11 }, (_, i) => `L${i % 2 ? 86 : 76} ${10 + i * 8}`).join(' ')}" stroke="${Y}" stroke-width="1.8" fill="none" stroke-linejoin="miter"/>`, // yellow zigzag at the kerb
    m24: () => road(12, 88, true) + r(66, 8, 1.4, 84) + [8, 36, 64, 92].map((y) => r(66, y - 0.7, 22, 1.4)).join(''), // parking spaces
    m25: () => road(30, 70) + `<path d="M46 78 L46 40 L40 40 L50 22 L60 40 L54 40 L54 78 Z" fill="${W}"/>`, // pedestrian and cycle arrow (on a path)
    m26: () => road(26, 74) + bike(50, 50, 1.25),
    m27: () => road(26, 74) + walker(50, 52, 1.7),
    m28: () => road() + vline(50, 6, 15) + text('BUSS', 69, 58, 10),
    m29: () => road() + vline(50, 6, 15) + `<ellipse cx="69" cy="50" rx="13" ry="20" fill="none" stroke="${W}" stroke-width="2.6"/>` + text('30', 69, 54, 10),
    m30: () => road() + vline(50, 6, 15) + text('E4', 69, 56, 11),
    m31: () => road(12, 88, true) + text('LAST-', 69, 42, 8) + text('PLATS', 69, 72, 8) + r(52, 8, 1.4, 84),
    m32: () => road() + crossRoad(18) + r(50, 24, 38, 4) + text('STOPP', 69, 56, 9) + vline(50, 6, 15, 1.8, W, 24, 100),
    m33: () => road(12, 88, true) + r(56, 10, 1.4, 80) + r(56, 10, 32, 1.4) + r(56, 88.6, 32, 1.4) + wheelchair(72, 52, 1.4),
    m34: () => road() + vline(50, 6, 15) + text('SKOLA', 69, 58, 9),
  };
  global.MARKINGS = M;
})(typeof window !== 'undefined' ? window : globalThis);
