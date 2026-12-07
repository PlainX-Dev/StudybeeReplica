/*
 * Illustrations for questions that are not about a traffic layout: the dashboard, tyres, first aid,
 * a car seen from the side, child seats and so on. They hold no words, so they need no translation.
 *
 *   { illus: { kind: 'dash', lamps: ['oil'], temp: 'hot', revs: 'high' } }
 *        lamps: oil temp brake battery hazard fullbeam rearfog ac
 *   { illus: { kind: 'tyre', tread: 'deep'|'worn', studs: true, gauge: true } }
 *   { illus: { kind: 'tyre', flat: true } }                    a soft tyre, seen from the side
 *   { illus: { kind: 'side', ... } }                           a car seen from the side
 *        bg: road|motorway|hill|water|parking|snow, trailer: 'trailer'|'caravan', roofbox, planks,
 *        people: 1..5, heavy, smoke, exhaust, plug, heater, snowy, sign: 'speed-120', color
 *   { illus: { kind: 'aid', pose: 'recovery'|'cpr'|'bleeding'|'shock'|'aed'|'seated' } }
 *   { illus: { kind: 'phone' } }                               a phone calling 112
 *   { illus: { kind: 'items', items: ['beer','wine','key','breath','pills','medicine','licence','papers'] } }
 *   { illus: { kind: 'seat', seat: 'rear-facing'|'booster'|'belt', airbag: true, front: true } }
 *   { illus: { kind: 'stopping' } }                            reaction (A) + braking (B) distance
 */
(function (global) {
  'use strict';
  const f = (n) => Math.round(n * 10) / 10;
  const wrap = (w, h, inner) => `<svg class="scene" viewBox="0 0 ${w} ${h}" role="img" aria-label="Illustration" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const tag = (x, y, t) => `<g><circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#111" stroke-width="2.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="14" fill="#111">${t}</text></g>`;
  const sky = (night) => `<defs><linearGradient id="isky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#0b1020' : '#9cc9ef'}"/><stop offset="1" stop-color="${night ? '#1e293b' : '#e0f2fe'}"/></linearGradient></defs><rect width="400" height="300" fill="url(#isky)"/>`;

  // ------------------------------------------------------------ car, side view (faces right)
  // x, y = rear wheel contact point area: the car spans x..x+172, wheels sit on y.
  function car(x, y, o = {}) {
    const c = o.color || '#2563eb';
    let g = `<g transform="translate(${x} ${y})">`;
    if (o.roofbox) g += `<rect x="70" y="-84" width="70" height="16" rx="8" fill="#1f2937"/><rect x="88" y="-70" width="4" height="4" fill="#111"/><rect x="118" y="-70" width="4" height="4" fill="#111"/>`;
    if (o.planks) g += `<rect x="-70" y="-80" width="210" height="7" fill="#b45309"/><rect x="-66" y="-87" width="206" height="7" fill="#d97706"/><rect x="76" y="-73" width="4" height="5" fill="#111"/><rect x="120" y="-73" width="4" height="5" fill="#111"/>` +
      (o.planks === 'flag' ? `<path d="M-66 -84 L-66 -56 L-46 -62 L-66 -70" fill="#dc2626"/>` : '');
    g += `<path d="M0 -18 Q0 -38 14 -40 L46 -42 L70 -66 Q76 -70 86 -70 L128 -70 Q136 -70 142 -62 L158 -42 Q172 -40 172 -26 L172 -14 Q172 -10 166 -10 L6 -10 Q0 -10 0 -18 Z" fill="${c}" stroke="#0006" stroke-width="1.5"/>`;
    const win = o.snowy ? '#f8fafc' : '#bfdbfe';
    g += `<path d="M76 -44 L92 -63 L112 -63 L112 -44 Z" fill="${win}"/><path d="M118 -44 L118 -63 L131 -63 L147 -44 Z" fill="${win}"/><path d="M52 -44 L70 -44 L70 -60 Z" fill="${win}"/>`;
    const heads = Math.min(o.people || 0, 5);
    if (!o.snowy) for (let i = 0; i < heads; i++) { const hx = [130, 102, 84, 62, 94][i]; g += `<circle cx="${hx}" cy="-52" r="7" fill="${['#f1c27d', '#c68642', '#e0ac69', '#8d5524', '#f1c27d'][i]}"/>`; }
    if (o.heavy) g += `<rect x="10" y="-36" width="22" height="18" fill="#78350f"/><rect x="30" y="-32" width="16" height="14" fill="#92400e"/>`;
    if (o.snowy) g += `<path d="M44 -44 Q60 -74 86 -76 L128 -76 Q146 -74 160 -44 Z" fill="#fff"/><path d="M2 -30 Q20 -46 46 -44 L46 -40 L2 -26 Z" fill="#fff"/><path d="M158 -42 Q172 -42 172 -30 L150 -40 Z" fill="#fff"/>`;
    g += `<rect x="164" y="-34" width="8" height="7" rx="2" fill="#fef9c3"/><rect x="0" y="-34" width="6" height="8" rx="2" fill="#ef4444"/>`;
    for (const wx of [36, 140]) g += `<circle cx="${wx}" cy="-12" r="14" fill="#111"/><circle cx="${wx}" cy="-12" r="6" fill="#9ca3af"/>`;
    if (o.smoke) g += `<g fill="#9ca3af" opacity=".85"><circle cx="160" cy="-60" r="12"/><circle cx="172" cy="-78" r="16"/><circle cx="160" cy="-100" r="20"/><circle cx="182" cy="-112" r="16"/></g>`;
    if (o.exhaust) g += `<rect x="-6" y="-16" width="10" height="4" fill="#4b5563"/><g fill="#6b7280" opacity=".6"><circle cx="-16" cy="-16" r="8"/><circle cx="-32" cy="-22" r="11"/><circle cx="-52" cy="-28" r="14"/></g>`;
    g += `</g>`;
    if (o.plug) g += `<rect x="${x - 60}" y="${y - 70}" width="22" height="70" rx="4" fill="#16a34a"/><rect x="${x - 55}" y="${y - 62}" width="12" height="10" rx="2" fill="#dcfce7"/><path d="M${x - 38} ${y - 40} Q${x - 20} ${y - 4} ${x + 4} ${y - 30}" stroke="#111" stroke-width="4" fill="none"/>`;
    if (o.heater) g += `<rect x="${x + 218}" y="${y - 50}" width="12" height="50" fill="#6b7280"/><rect x="${x + 214}" y="${y - 56}" width="20" height="12" rx="2" fill="#374151"/><path d="M${x + 218} ${y - 48} Q${x + 196} ${y - 2} ${x + 170} ${y - 22}" stroke="#ea580c" stroke-width="4" fill="none"/>`;
    return g;
  }
  function trailer(x, y, kind) {
    if (kind === 'caravan') return `<g transform="translate(${x} ${y})"><path d="M0 -22 L0 -88 Q0 -100 14 -100 L118 -100 Q132 -100 134 -88 L140 -22 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><rect x="20" y="-76" width="40" height="22" rx="3" fill="#bfdbfe"/><rect x="88" y="-80" width="24" height="54" rx="3" fill="#e2e8f0" stroke="#94a3b8"/><path d="M140 -26 L176 -20" stroke="#111" stroke-width="4"/><circle cx="66" cy="-12" r="13" fill="#111"/><circle cx="66" cy="-12" r="5" fill="#9ca3af"/></g>`;
    return `<g transform="translate(${x} ${y})"><rect x="0" y="-54" width="104" height="34" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/><path d="M104 -26 L140 -20" stroke="#111" stroke-width="4"/><circle cx="52" cy="-12" r="13" fill="#111"/><circle cx="52" cy="-12" r="5" fill="#9ca3af"/></g>`;
  }
  function side(o) {
    let g = sky(o.night);
    const ground = 250;
    if (o.bg === 'water') {
      g += `<rect y="150" width="400" height="150" fill="#7fae6a"/><path d="M0 170 L400 170 L400 300 L0 300 Z" fill="#1d4ed8" opacity=".9"/>`;
      g += `<g transform="rotate(-8 200 230)">${car(110, 250, o)}</g>`;
      g += `<path d="M0 196 Q50 186 100 196 T200 196 T300 196 T400 196 L400 300 L0 300 Z" fill="#1e40af" opacity=".75"/>`;
      return wrap(400, 300, g);
    }
    if (o.bg === 'hill') {
      g += `<path d="M0 150 L400 260 L400 300 L0 300 Z" fill="#7fae6a"/><path d="M0 170 L400 280 L400 300 L0 300 Z" fill="#646a70"/><path d="M0 162 L400 272 L400 280 L0 170 Z" fill="#d1d5db"/>`;
      g += `<g transform="rotate(15.4 200 220)">${car(120, 224, o)}</g>`;
      return wrap(400, 300, g);
    }
    const snow = o.bg === 'snow' || o.snowy;
    g += `<rect y="190" width="400" height="110" fill="${snow ? '#eef2f7' : '#7fae6a'}"/>`;
    if (o.bg !== 'parking') g += `<rect y="${ground - 24}" width="400" height="44" fill="#646a70"/><path d="M0 ${ground + 8} L400 ${ground + 8}" stroke="#fff" stroke-width="3" stroke-dasharray="${o.bg === 'motorway' ? 'none' : '26 18'}"/>`;
    else g += `<rect y="${ground - 10}" width="400" height="30" fill="#9ca3af"/>`;
    if (o.sign) { const sx = 340; g += `<rect x="${sx - 3}" y="90" width="6" height="${ground - 110}" fill="#8b9097"/><g transform="translate(${sx - 30} 52) scale(0.6)">${global.Signs.g(o.sign)}</g>`; }
    const cx = o.trailer ? 190 : 110;
    if (o.trailer) g += trailer(cx - (o.trailer === 'caravan' ? 178 : 142), ground, o.trailer);
    g += car(cx, ground, o);
    return wrap(400, 300, g);
  }

  // ------------------------------------------------------------------- dashboard
  const LAMP = {
    oil: (c) => `<path d="M-14 4 L8 4 L16 -6 L22 -4 L10 8 L-14 8 Z M-10 4 L-10 -2 L4 -2 L4 4" fill="${c}"/><path d="M18 2 q2 6 0 8" stroke="${c}" stroke-width="2.5" fill="none"/>`,
    temp: (c) => `<rect x="-3" y="-14" width="6" height="18" rx="3" fill="${c}"/><circle cx="0" cy="6" r="6" fill="${c}"/><path d="M4 -10 h6 M4 -5 h6 M4 0 h6" stroke="${c}" stroke-width="2"/><path d="M-14 12 q4 -3 7 0 t7 0 t7 0 t7 0" stroke="${c}" stroke-width="2" fill="none"/>`,
    brake: (c) => `<circle r="12" fill="none" stroke="${c}" stroke-width="3"/><path d="M-17 -9 q-4 9 0 18 M17 -9 q4 9 0 18" stroke="${c}" stroke-width="3" fill="none"/><rect x="-1.8" y="-7" width="3.6" height="9" fill="${c}"/><circle cx="0" cy="6" r="2" fill="${c}"/>`,
    battery: (c) => `<rect x="-14" y="-8" width="28" height="18" rx="2" fill="none" stroke="${c}" stroke-width="3"/><path d="M-9 -12 v4 M9 -12 v4 M-9 1 h6 M4 1 h8 M8 -3 v8" stroke="${c}" stroke-width="3"/>`,
    hazard: (c) => `<path d="M0 -14 L15 12 L-15 12 Z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -4 L7 8 L-7 8 Z" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`,
    fullbeam: (c) => `<path d="M-4 -11 Q12 -11 12 0 Q12 11 -4 11 Z" fill="${c}"/><path d="M-8 -9 h-10 M-8 -3 h-10 M-8 3 h-10 M-8 9 h-10" stroke="${c}" stroke-width="3"/>`,
    rearfog: (c) => `<path d="M4 -11 Q-12 -11 -12 0 Q-12 11 4 11 Z" fill="none" stroke="${c}" stroke-width="3"/><path d="M8 -8 h12 M8 0 h12 M8 8 h12" stroke="${c}" stroke-width="3"/><path d="M-2 -14 q4 14 0 28" stroke="${c}" stroke-width="2" fill="none"/>`,
    ac: (c) => `<g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M0 -14 v28 M-12 -7 l24 14 M-12 7 l24 -14"/><path d="M-4 -12 l4 3 l4 -3 M-4 12 l4 -3 l4 3"/></g>`,
  };
  const LAMP_COLOR = { oil: '#ef4444', temp: '#ef4444', brake: '#ef4444', battery: '#ef4444', hazard: '#ef4444', fullbeam: '#3b82f6', rearfog: '#f59e0b', ac: '#38bdf8' };
  function gauge(cx, cy, r, frac, ticks) {
    let g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b1220" stroke="#334155" stroke-width="4"/>`;
    for (let i = 0; i <= ticks; i++) { const a = Math.PI * (0.75 + 1.5 * i / ticks); g += `<path d="M${f(cx + Math.cos(a) * r * 0.78)} ${f(cy + Math.sin(a) * r * 0.78)} L${f(cx + Math.cos(a) * r * 0.92)} ${f(cy + Math.sin(a) * r * 0.92)}" stroke="${i / ticks > 0.8 && ticks < 10 ? '#ef4444' : '#e2e8f0'}" stroke-width="3"/>`; }
    const a = Math.PI * (0.75 + 1.5 * frac);
    return g + `<path d="M${cx} ${cy} L${f(cx + Math.cos(a) * r * 0.8)} ${f(cy + Math.sin(a) * r * 0.8)}" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="#94a3b8"/>`;
  }
  function dash(o) {
    let g = `<rect width="400" height="300" fill="#1f2937"/><rect x="14" y="30" width="372" height="210" rx="40" fill="#111827" stroke="#374151" stroke-width="3"/>`;
    g += gauge(110, 128, 74, o.speed ?? 0.35, 12) + gauge(290, 128, 74, o.revs === 'high' ? 0.82 : o.revs === 'low' ? 0.18 : 0.3, 8);
    // temperature bar
    const t = o.temp === 'hot' ? 0.95 : 0.5;
    g += `<g transform="translate(200 70)">${LAMP.temp('#94a3b8').replace(/<path d="M-14 12[^>]*>/, '')}</g><rect x="186" y="92" width="28" height="90" rx="6" fill="#0b1220" stroke="#334155" stroke-width="2"/><rect x="192" y="${f(178 - 82 * t)}" width="16" height="${f(82 * t)}" rx="3" fill="${o.temp === 'hot' ? '#ef4444' : '#38bdf8'}"/><path d="M186 104 h28" stroke="#ef4444" stroke-width="2"/>`;
    const lamps = o.lamps || [];
    lamps.forEach((k, i) => { const x = 200 + (i - (lamps.length - 1) / 2) * 56; g += `<g transform="translate(${x} 214)">${LAMP[k](LAMP_COLOR[k])}</g>`; });
    if (o.button) g += `<rect x="160" y="250" width="80" height="40" rx="10" fill="#374151" stroke="#4b5563" stroke-width="2"/><g transform="translate(200 271) scale(.8)">${LAMP.hazard('#ef4444')}</g>`;
    return wrap(400, 300, g);
  }

  // ------------------------------------------------------------------------ tyres
  function tyre(o) {
    let g = `<rect width="400" height="300" fill="${o.studs || o.winter ? '#e8eef3' : '#e5e7eb'}"/>`;
    if (o.flat) {
      g += `<rect y="236" width="400" height="64" fill="#9ca3af"/><path d="M200 50 A92 92 0 0 1 286 200 Q300 236 250 238 L150 238 Q100 236 114 200 A92 92 0 0 1 200 50 Z" fill="#111"/><circle cx="200" cy="146" r="52" fill="#9ca3af"/><circle cx="200" cy="146" r="16" fill="#6b7280"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${f(200 + Math.cos(a * Math.PI / 180) * 32)}" cy="${f(146 + Math.sin(a * Math.PI / 180) * 32)}" r="5" fill="#4b5563"/>`).join('')}`;
      return wrap(400, 300, g);
    }
    const worn = o.tread === 'worn';
    g += `<rect x="70" y="20" width="260" height="260" rx="30" fill="#1f2937"/>`;
    const depth = worn ? 4 : 14;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
      const x = 86 + c * 62 + (r % 2 ? 14 : 0), y = 34 + r * 42;
      g += `<rect x="${x}" y="${y}" width="44" height="30" rx="5" fill="#374151" stroke="#111" stroke-width="${depth / 2}"/>`;
      if (o.studs) g += `<circle cx="${x + 22}" cy="${y + 15}" r="4" fill="#cbd5e1" stroke="#64748b"/>`;
      if (o.winter && !worn) g += `<path d="M${x + 6} ${y + 10} h32 M${x + 6} ${y + 20} h32" stroke="#111" stroke-width="2"/>`;
    }
    if (o.gauge) g += `<rect x="190" y="60" width="20" height="200" rx="3" fill="#facc15" stroke="#a16207" stroke-width="2"/>${Array.from({ length: 9 }, (_, i) => `<path d="M190 ${80 + i * 20} h${i % 2 ? 8 : 14}" stroke="#713f12" stroke-width="2"/>`).join('')}`;
    return wrap(400, 300, g);
  }

  // -------------------------------------------------------------------- first aid
  const skin = '#f1c27d';
  function lying(x, y, back) { // person lying, head to the left
    return back ? `<circle cx="${x}" cy="${y - 14}" r="14" fill="${skin}"/><rect x="${x + 14}" y="${y - 30}" width="80" height="30" rx="12" fill="#2563eb"/><rect x="${x + 92}" y="${y - 26}" width="90" height="22" rx="10" fill="#1e3a8a"/>`
      : `<circle cx="${x}" cy="${y - 16}" r="14" fill="${skin}"/><rect x="${x + 14}" y="${y - 34}" width="76" height="30" rx="12" fill="#2563eb"/><path d="M${x + 86} ${y - 30} L${x + 150} ${y - 26} L${x + 150} ${y - 12} L${x + 88} ${y - 8} Z" fill="#1e3a8a"/><path d="M${x + 96} ${y - 20} L${x + 126} ${y - 4} L${x + 160} ${y - 4}" stroke="#1e3a8a" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M${x + 30} ${y - 10} L${x - 4} ${y - 2}" stroke="#2563eb" stroke-width="12" stroke-linecap="round"/>`;
  }
  function kneeling(x, y, c = '#16a34a') {
    return `<circle cx="${x}" cy="${y - 112}" r="13" fill="#c68642"/><rect x="${x - 14}" y="${y - 98}" width="28" height="50" rx="10" fill="${c}"/><path d="M${x - 6} ${y - 50} L${x + 26} ${y - 30} L${x + 26} ${y}" stroke="#374151" stroke-width="14" stroke-linecap="round" fill="none"/>`;
  }
  function aid(o) {
    let g = `<rect width="400" height="300" fill="#dbeafe"/><rect y="220" width="400" height="80" fill="#9ca3af"/>`;
    const y = 232;
    switch (o.pose) {
      case 'recovery': g += lying(110, y, false); break;
      case 'cpr': g += lying(70, y, true) + `<g transform="translate(-6 0)">${kneeling(150, y)}</g><path d="M146 ${y - 92} L134 ${y - 34} M152 ${y - 92} L140 ${y - 34}" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/>`; break;
      case 'aed': g += lying(70, y, true) + `<rect x="250" y="${y - 50}" width="60" height="46" rx="8" fill="#16a34a"/><path d="M280 ${y - 40} q-12 -8 -12 4 q0 8 12 16 q12 -8 12 -16 q0 -12 -12 -4 Z" fill="#fff"/><path d="M282 ${y - 34} l-6 10 h6 l-4 8" stroke="#16a34a" stroke-width="2" fill="none"/><path d="M250 ${y - 20} Q200 ${y - 60} 120 ${y - 24} M250 ${y - 14} Q200 ${y - 50} 150 ${y - 26}" stroke="#111" stroke-width="3" fill="none"/><rect x="112" y="${y - 32}" width="14" height="10" fill="#fff" stroke="#111"/><rect x="144" y="${y - 32}" width="14" height="10" fill="#fff" stroke="#111"/>`; break;
      case 'shock': g += lying(90, y, true) + `<rect x="96" y="${y - 38}" width="190" height="34" rx="10" fill="#dc2626" opacity=".9"/><path d="M266 ${y - 30} L300 ${y - 70}" stroke="#1e3a8a" stroke-width="18" stroke-linecap="round"/>`; break;
      case 'bleeding': g += `<circle cx="170" cy="${y - 128}" r="14" fill="${skin}"/><rect x="154" y="${y - 112}" width="32" height="56" rx="12" fill="#2563eb"/><path d="M162 ${y - 58} L150 ${y}" stroke="#1e3a8a" stroke-width="14" stroke-linecap="round"/><path d="M178 ${y - 58} L190 ${y}" stroke="#1e3a8a" stroke-width="14" stroke-linecap="round"/><path d="M182 ${y - 104} L214 ${y - 150}" stroke="${skin}" stroke-width="12" stroke-linecap="round"/><rect x="194" y="${y - 140}" width="18" height="18" rx="3" fill="#fff" transform="rotate(-34 203 ${y - 131})"/><circle cx="210" cy="${y - 126}" r="5" fill="#dc2626"/>` + kneeling(270, y).replace(/translate/, 'translate') + `<path d="M260 ${y - 92} L214 ${y - 134}" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/>`; break;
      case 'seated': g = sky() + `<rect y="190" width="400" height="110" fill="#7fae6a"/><rect y="226" width="400" height="44" fill="#646a70"/>` + car(70, 250, { color: '#dc2626', people: 1 }) + `<g transform="translate(300 0)">${kneeling(0, 250, '#f97316')}</g>`; break;
      case 'down': g += lying(110, y, true); break;
      case 'hurt': case 'sitting': g += `<circle cx="170" cy="${y - 96}" r="14" fill="${o.pose === 'sitting' ? '#e7e5e4' : skin}"/><rect x="154" y="${y - 80}" width="32" height="56" rx="12" fill="#2563eb"/><path d="M164 ${y - 26} L230 ${y - 22} L236 ${y}" stroke="#1e3a8a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M180 ${y - 70} L214 ${y - 44}" stroke="#2563eb" stroke-width="12" stroke-linecap="round"/>` +
        (o.pose === 'hurt' ? `<path d="M196 ${y - 60} q8 4 12 10 q-6 10 -16 2 Z" fill="#dc2626"/><path d="M204 ${y - 46} q2 10 -2 16 M212 ${y - 48} q3 8 0 14" stroke="#dc2626" stroke-width="3" fill="none"/>` : `<path d="M186 ${y - 104} q3 6 0 8 M192 ${y - 98} q3 6 0 8" stroke="#38bdf8" stroke-width="2.5" fill="none"/>`); break;
    }
    return wrap(400, 300, g);
  }

  // ---------------------------------------------------------------------- things
  function phone() {
    return wrap(400, 300, `<rect width="400" height="300" fill="#e0f2fe"/><rect x="140" y="20" width="120" height="260" rx="18" fill="#111827"/><rect x="150" y="44" width="100" height="196" rx="6" fill="#f8fafc"/>` +
      `<text x="200" y="104" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="36" fill="#111">112</text>` +
      `<circle cx="200" cy="196" r="22" fill="#16a34a"/><path d="M190 188 q4 -6 8 0 l-3 4 q3 6 8 9 l4 -3 q6 4 0 8 q-12 4 -20 -12 Z" fill="#fff"/>`);
  }
  const ITEM = {
    beer: `<path d="M-22 -60 L22 -60 L18 30 L-18 30 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><path d="M-24 -72 Q-14 -84 0 -74 Q14 -84 24 -72 L22 -58 L-22 -58 Z" fill="#fff"/><path d="M22 -40 Q42 -40 40 -10 Q38 10 20 8" stroke="#92400e" stroke-width="5" fill="none"/>`,
    wine: `<path d="M-24 -70 L24 -70 Q26 -24 0 -16 Q-26 -24 -24 -70 Z" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M-22 -50 L22 -50 Q20 -22 0 -18 Q-20 -22 -22 -50 Z" fill="#9f1239"/><path d="M0 -16 L0 24 M-18 28 L18 28" stroke="#64748b" stroke-width="4"/>`,
    key: `<circle cx="-20" cy="-10" r="20" fill="#374151"/><circle cx="-20" cy="-10" r="7" fill="#e5e7eb"/><rect x="-2" y="-14" width="50" height="9" fill="#9ca3af"/><rect x="34" y="-6" width="5" height="10" fill="#9ca3af"/><rect x="42" y="-6" width="5" height="8" fill="#9ca3af"/>`,
    breath: `<rect x="-24" y="-70" width="48" height="100" rx="12" fill="#facc15" stroke="#a16207" stroke-width="2"/><rect x="-16" y="-58" width="32" height="20" rx="3" fill="#1f2937"/><rect x="-5" y="-96" width="10" height="28" rx="3" fill="#e5e7eb"/><circle cx="0" cy="-10" r="7" fill="#16a34a"/>`,
    pills: `<rect x="-30" y="-40" width="60" height="70" rx="6" fill="#fff" stroke="#64748b" stroke-width="2"/><rect x="-30" y="-56" width="60" height="18" rx="4" fill="#f97316"/><rect x="-36" y="40" width="26" height="12" rx="6" fill="#ef4444"/><rect x="-23" y="40" width="13" height="12" rx="6" fill="#fff"/><circle cx="16" cy="46" r="7" fill="#e5e7eb" stroke="#94a3b8"/>`,
    medicine: `<rect x="-60" y="-50" width="120" height="80" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><rect x="-60" y="-50" width="120" height="16" fill="#0ea5e9"/><path d="M28 -22 L48 12 L8 12 Z" fill="#fff" stroke="#dc2626" stroke-width="5" stroke-linejoin="round"/><path d="M-48 -18 h56 M-48 -6 h44 M-48 6 h50" stroke="#94a3b8" stroke-width="4"/>`,
    licence: `<rect x="-80" y="-50" width="160" height="100" rx="10" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/><rect x="-68" y="-32" width="44" height="56" rx="4" fill="#e5e7eb"/><circle cx="-46" cy="-14" r="11" fill="#9ca3af"/><path d="M-62 22 Q-46 0 -30 22 Z" fill="#9ca3af"/><path d="M-10 -26 h70 M-10 -12 h56 M-10 2 h64 M-10 16 h40" stroke="#be185d" stroke-width="4" opacity=".6"/><text x="56" y="38" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="20" fill="#be185d">B</text>`,
    papers: `<rect x="-52" y="-66" width="104" height="132" rx="4" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M-38 -44 h76 M-38 -28 h60 M-38 -12 h70 M-38 4 h50 M-38 20 h66" stroke="#94a3b8" stroke-width="4"/><circle cx="26" cy="44" r="12" fill="none" stroke="#2563eb" stroke-width="3"/>`,
    clock: `<circle r="46" fill="#fff" stroke="#374151" stroke-width="5"/><path d="M0 0 L0 -30 M0 0 L22 10" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
  };
  function items(o) {
    const list = o.items || [];
    let g = `<rect width="400" height="300" fill="${o.night ? '#1e293b' : '#f1f5f9'}"/><rect y="230" width="400" height="70" fill="${o.night ? '#334155' : '#d6d3d1'}"/>`;
    list.forEach((k, i) => { const x = 200 + (i - (list.length - 1) / 2) * (list.length > 2 ? 120 : 150); g += `<g transform="translate(${x} 170)">${ITEM[k]}</g>`; });
    return wrap(400, 300, g);
  }

  // ----------------------------------------------------------------- child seats
  function seat(o) {
    let g = `<rect width="400" height="300" fill="#e5e7eb"/><path d="M20 260 L20 60 Q20 30 60 30 L340 30 Q380 30 380 60 L380 260 Z" fill="#cbd5e1"/>`;
    g += `<path d="M300 250 L300 120 Q300 100 320 98 L340 96 L346 250 Z" fill="#475569"/><rect x="240" y="216" width="100" height="30" rx="8" fill="#475569"/>`;
    if (o.front) g += `<path d="M370 70 L370 250" stroke="#94a3b8" stroke-width="10"/><rect x="352" y="120" width="26" height="70" rx="6" fill="#334155"/>`;
    if (o.airbag) g += `<circle cx="372" cy="150" r="26" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><path d="M360 150 h24" stroke="#dc2626" stroke-width="3"/>`;
    if (o.seat === 'rear-facing') g += `<path d="M244 214 L250 120 Q252 104 266 108 L296 130 L290 214 Z" fill="#0ea5e9"/><circle cx="268" cy="132" r="12" fill="${skin}"/><rect x="262" y="146" width="22" height="40" rx="8" fill="#fde047"/>`;
    else if (o.seat === 'booster') g += `<rect x="248" y="196" width="70" height="20" rx="6" fill="#0ea5e9"/><circle cx="296" cy="120" r="13" fill="${skin}"/><rect x="282" y="134" width="26" height="62" rx="10" fill="#fde047"/><path d="M286 196 L230 200" stroke="#1e3a8a" stroke-width="12" stroke-linecap="round"/><path d="M306 138 L284 190" stroke="#111" stroke-width="5"/>`;
    else g += `<circle cx="304" cy="104" r="14" fill="${skin}"/><rect x="290" y="120" width="28" height="92" rx="10" fill="#16a34a"/><path d="M296 214 L230 214" stroke="#1e3a8a" stroke-width="14" stroke-linecap="round"/>${o.belt === false ? '' : '<path d="M314 122 L292 200 M290 200 L320 204" stroke="#111" stroke-width="5"/>'}`;
    return wrap(400, 300, g);
  }

  // -------------------------------------------------------------- stopping distance
  function stopping(o) {
    let g = sky() + `<rect y="180" width="400" height="120" fill="#7fae6a"/><rect y="200" width="400" height="50" fill="#646a70"/>`;
    g += car(10, 236, { color: '#2563eb' }).replace('translate(10 236)', 'translate(10 236) scale(.62)');
    g += `<path d="M118 262 L218 262" stroke="#f97316" stroke-width="8"/><path d="M218 262 L370 262" stroke="#dc2626" stroke-width="8"/><path d="M118 254 v16 M218 254 v16 M370 254 v16" stroke="#111" stroke-width="3"/>`;
    g += tag(168, 284, 'A') + tag(294, 284, 'B');
    g += `<circle cx="378" cy="214" r="10" fill="#ef4444" stroke="#fff" stroke-width="2"/>`;
    return wrap(400, 300, g);
  }

  const KINDS = { dash, tyre, side, aid, phone, items, seat, stopping };
  function illus(o) {
    const k = KINDS[o.kind];
    if (!k) throw new Error('Unknown illustration: ' + o.kind);
    return k(o);
  }
  const base = global.Scene.render;
  global.Scene.render = (spec) => (spec && spec.illus ? illus(spec.illus) : base(spec));
  global.Scene.illus = illus;
})(typeof window !== 'undefined' ? window : globalThis);
