// Gold Star: collectible creatures. Each one is drawn from its number, so it looks the same on every device.
const CREATURE_COUNT = 60;
const CREATURE_COLOURS = ['#FF8A5B', '#7BC67E', '#5DADE2', '#C39BD3', '#F7C548', '#FF6F91', '#4ECDC4', '#A3D977', '#F49AC2', '#6C9BD2', '#FFB347', '#9B7EDE', '#59C9A5', '#E57373', '#64B5F6', '#FFD54F', '#BA68C8', '#4DD0E1', '#FF8A80', '#AED581'];
function seeded(a) {   // mulberry32: a small, fast seeded random generator
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shade(hex, f) {   // f < 0 darkens, f > 0 lightens
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}
function blob(cx, cy, rx, ry, r) {   // a smooth wobbly closed shape through 8 points
  const n = 8, p = Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2, w = 0.86 + r() * 0.22; return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]; });
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}
const SYL1 = ['Bo', 'Zi', 'Ma', 'Lu', 'Pe', 'Ko', 'Fi', 'Nu', 'Ra', 'Ti', 'Wo', 'Su', 'Gu', 'Di', 'Ve', 'Mo', 'Pip', 'Ba', 'Ju', 'Ki'];
const SYL2 = ['bble', 'zzle', 'pip', 'loo', 'mo', 'nk', 'ffy', 'sh', 'x', 'ty', 'bo', 'li', 'ggle', 'mp', 'roo', 'zy'];
function creature(i) {
  const r = seeded(i * 7919 + 13), pickR = a => a[Math.floor(r() * a.length)], rr = (a, b) => a + r() * (b - a);
  const col = CREATURE_COLOURS[(i * 7) % CREATURE_COLOURS.length], dark = shade(col, -0.35), light = shade(col, 0.45), ink = '#1D2B4F';
  const rx = rr(34, 42), ry = rr(32, 40), cy = 70;
  const top = pickR(['horns', 'antennae', 'ears', 'spikes', 'tuft', 'none']), pattern = pickR(['spots', 'belly', 'stripes', 'none']), eyes = pickR([1, 2, 2, 2, 3]), mouth = pickR(['smile', 'open', 'teeth', 'tongue']);
  const name = pickR(SYL1) + pickR(SYL2);
  let behind = '', front = '';
  const topY = cy - ry * 0.85;
  if (top === 'horns') behind += `<path d="M${60 - rx * 0.45},${topY + 8} L${60 - rx * 0.62},${topY - 16} L${60 - rx * 0.2},${topY + 4}Z M${60 + rx * 0.45},${topY + 8} L${60 + rx * 0.62},${topY - 16} L${60 + rx * 0.2},${topY + 4}Z" fill="${light}" stroke="${dark}" stroke-width="2"/>`;
  if (top === 'antennae') behind += `<path d="M52,${topY + 6} Q46,${topY - 14} 40,${topY - 18} M68,${topY + 6} Q74,${topY - 14} 80,${topY - 18}" stroke="${dark}" stroke-width="3" fill="none"/><circle cx="40" cy="${topY - 18}" r="5" fill="${light}" stroke="${dark}" stroke-width="2"/><circle cx="80" cy="${topY - 18}" r="5" fill="${light}" stroke="${dark}" stroke-width="2"/>`;
  if (top === 'ears') behind += `<circle cx="${60 - rx * 0.62}" cy="${topY + 6}" r="11" fill="${col}" stroke="${dark}" stroke-width="2"/><circle cx="${60 + rx * 0.62}" cy="${topY + 6}" r="11" fill="${col}" stroke="${dark}" stroke-width="2"/><circle cx="${60 - rx * 0.62}" cy="${topY + 6}" r="5" fill="${light}"/><circle cx="${60 + rx * 0.62}" cy="${topY + 6}" r="5" fill="${light}"/>`;
  if (top === 'spikes') behind += [-2, -1, 0, 1, 2].map(k => `<path d="M${60 + k * 13 - 7},${topY + 10 + Math.abs(k) * 4} L${60 + k * 13},${topY - 8 + Math.abs(k) * 5} L${60 + k * 13 + 7},${topY + 10 + Math.abs(k) * 4}Z" fill="${dark}"/>`).join('');
  if (top === 'tuft') behind += `<path d="M50,${topY + 8} Q48,${topY - 12} 58,${topY - 6} Q60,${topY - 18} 64,${topY - 4} Q74,${topY - 12} 70,${topY + 8}Z" fill="${dark}"/>`;
  behind += `<ellipse cx="${60 - rx * 0.4}" cy="${cy + ry * 0.92}" rx="12" ry="7" fill="${dark}"/><ellipse cx="${60 + rx * 0.4}" cy="${cy + ry * 0.92}" rx="12" ry="7" fill="${dark}"/>`;
  const body = blob(60, cy, rx, ry, r);
  if (pattern === 'belly') front += `<ellipse cx="60" cy="${cy + ry * 0.32}" rx="${rx * 0.55}" ry="${ry * 0.5}" fill="${light}"/>`;
  if (pattern === 'spots') for (let k = 0; k < 5; k++) front += `<circle cx="${(60 + rr(-rx * 0.65, rx * 0.65)).toFixed(1)}" cy="${(cy + rr(ry * 0.1, ry * 0.7)).toFixed(1)}" r="${rr(3, 6).toFixed(1)}" fill="${light}" opacity=".85"/>`;
  if (pattern === 'stripes') for (let k = 0; k < 3; k++) front += `<path d="M${60 - rx * 0.8},${cy + 8 + k * 10} Q60,${cy + 14 + k * 10} ${60 + rx * 0.8},${cy + 8 + k * 10}" stroke="${dark}" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`;
  const ey = cy - ry * 0.25, er = eyes === 1 ? rr(11, 14) : rr(7.5, 10), xs = eyes === 1 ? [60] : eyes === 2 ? [60 - rx * 0.34, 60 + rx * 0.34] : [60 - rx * 0.42, 60, 60 + rx * 0.42];
  front += xs.map((x, k) => { const y = eyes === 3 && k === 1 ? ey - 7 : ey; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${er.toFixed(1)}" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="${(x + er * 0.2).toFixed(1)}" cy="${(y + er * 0.18).toFixed(1)}" r="${(er * 0.48).toFixed(1)}" fill="${ink}"/><circle cx="${(x + er * 0.36).toFixed(1)}" cy="${(y - er * 0.05).toFixed(1)}" r="${(er * 0.16).toFixed(1)}" fill="#fff"/>`; }).join('');
  front += `<ellipse cx="${60 - rx * 0.62}" cy="${ey + 14}" rx="6" ry="4" fill="#FF8FA3" opacity=".55"/><ellipse cx="${60 + rx * 0.62}" cy="${ey + 14}" rx="6" ry="4" fill="#FF8FA3" opacity=".55"/>`;
  const my = cy + ry * 0.2;
  if (mouth === 'smile') front += `<path d="M48,${my} Q60,${my + 12} 72,${my}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (mouth === 'open') front += `<path d="M47,${my - 2} Q60,${my + 18} 73,${my - 2}Z" fill="${ink}"/><ellipse cx="60" cy="${my + 8}" rx="6" ry="3" fill="#FF6F91"/>`;
  if (mouth === 'teeth') front += `<path d="M46,${my - 2} Q60,${my + 16} 74,${my - 2}Z" fill="${ink}"/><path d="M52,${my} L55,${my + 6} L58,${my}Z M62,${my} L65,${my + 6} L68,${my}Z" fill="#fff"/>`;
  if (mouth === 'tongue') front += `<path d="M48,${my} Q60,${my + 12} 72,${my}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58,${my + 5} Q60,${my + 14} 64,${my + 5}" fill="#FF6F91" stroke="${ink}" stroke-width="2"/>`;
  const svg = `<svg class="creature" viewBox="0 0 120 130" role="img" aria-label="${name}">${behind}<path d="${body}" fill="${col}" stroke="${dark}" stroke-width="2.5"/>${front}</svg>`;
  return { name, svg, tilt: Math.round(rr(-7, 7)) };
}
const sticker = (i, cls = '') => { const c = creature(i); return `<span class="sticker ${cls}" style="--tilt:${c.tilt}deg">${c.svg}</span>`; };
