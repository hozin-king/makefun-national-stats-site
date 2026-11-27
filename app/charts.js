// charts.js — grafik SVG buatan tangan, tanpa pustaka. Semua grafik digambar dari
// data di data.js, jadi yang tampil di layar selalu sama dengan angka sumbernya.

const NS = 'http://www.w3.org/2000/svg';
const COLORS = ['#0f766e', '#d97706', '#1d4ed8', '#be185d', '#15803d', '#7c3aed'];

function el(name, attrs, text) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function fmtNum(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Grafik batang vertikal. points: [{label, value}], valueLabel: fungsi format nilai. */
export function barChart(points, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 260;
  const padL = 52;
  const padB = 30;
  const padT = 26;
  const max = Math.max(...points.map((p) => p.value)) * 1.08;
  const min = opts.min ?? 0;
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik batang' });
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  // Garis grid + label sumbu Y.
  const steps = 4;
  for (let i = 0; i <= steps; i += 1) {
    const v = min + ((max - min) * i) / steps;
    const yy = y(v);
    svg.appendChild(el('line', { x1: padL, y1: yy, x2: w - 12, y2: yy, stroke: '#e2e8f0', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 8, y: yy + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#64748b' }, fmtNum(v, opts.decimals ?? 0)));
  }
  const bw = Math.min(64, (innerW / points.length) * 0.55);
  points.forEach((p, i) => {
    const cx = padL + (innerW * (i + 0.5)) / points.length;
    const bar = el('rect', {
      x: cx - bw / 2, y: y(p.value), width: bw, height: Math.max(1, padT + innerH - y(p.value)),
      fill: p.color || COLORS[i % COLORS.length], rx: 4,
    });
    svg.appendChild(bar);
    svg.appendChild(el('text', { x: cx, y: y(p.value) - 6, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#0f172a' }, (opts.valueLabel || ((v) => fmtNum(v, opts.decimals ?? 0)))(p.value)));
    svg.appendChild(el('text', { x: cx, y: h - 10, 'text-anchor': 'middle', 'font-size': 12, fill: '#475569' }, p.label));
  });
  return svg;
}

/** Grafik garis multi-seri. series: [{name, color, values: [..]}], labels: [tahun]. */
export function lineChart(series, labels, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 260;
  const padL = 52;
  const padB = 30;
  const padT = 26;
  const all = series.flatMap((s) => s.values);
  let max = Math.max(...all);
  let min = Math.min(...all);
  if (opts.min !== undefined) min = opts.min;
  if (opts.max !== undefined) max = opts.max;
  const span = max - min || 1;
  max += span * 0.08;
  min -= span * 0.08;
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik garis' });
  const x = (i) => padL + (innerW * i) / (labels.length - 1 || 1);
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  const steps = 4;
  for (let i = 0; i <= steps; i += 1) {
    const v = min + ((max - min) * i) / steps;
    const yy = y(v);
    svg.appendChild(el('line', { x1: padL, y1: yy, x2: w - 12, y2: yy, stroke: '#e2e8f0', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 8, y: yy + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#64748b' }, fmtNum(v, opts.decimals ?? 1)));
  }
  series.forEach((s, si) => {
    const color = s.color || COLORS[si % COLORS.length];
    const d = s.values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    svg.appendChild(el('path', { d, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
    s.values.forEach((v, i) => {
      svg.appendChild(el('circle', { cx: x(i), cy: y(v), r: 4, fill: color, stroke: '#fff', 'stroke-width': 1.5 }));
      svg.appendChild(el('text', { x: x(i), y: y(v) - 10, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#0f172a' }, fmtNum(v, opts.decimals ?? 1)));
    });
  });
  labels.forEach((lb, i) => {
    svg.appendChild(el('text', { x: x(i), y: h - 10, 'text-anchor': 'middle', 'font-size': 12, fill: '#475569' }, String(lb)));
  });
  return svg;
}

/** Donat: parts: [{label, share, color}]. */
export function donutChart(parts, opts = {}) {
  const size = opts.size || 220;
  const r = size / 2 - 14;
  const cx = size / 2;
  const cy = size / 2;
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': opts.label || 'Grafik donat' });
  let start = -Math.PI / 2;
  const total = parts.reduce((a, p) => a + p.share, 0);
  parts.forEach((p, i) => {
    const frac = p.share / total;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const d = `M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`;
    svg.appendChild(el('path', { d, fill: p.color || COLORS[i % COLORS.length], stroke: '#fff', 'stroke-width': 2 }));
    const mid = (start + end) / 2;
    const lx = cx + (r * 0.62) * Math.cos(mid);
    const ly = cy + (r * 0.62) * Math.sin(mid);
    const t = el('text', { x: lx, y: ly + 4, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#fff' }, `${fmtNum(p.share, 1)}%`);
    svg.appendChild(t);
    start = end;
  });
  return svg;
}

/** Batang horizontal untuk daftar provinsi. rows: [{label, value, max}]. */
export function hbarList(rows, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'hbar-list';
  const max = opts.max || Math.max(...rows.map((r) => r.value));
  rows.forEach((row, i) => {
    const item = document.createElement('div');
    item.className = 'hbar-row';
    const lab = document.createElement('div');
    lab.className = 'hbar-label';
    lab.textContent = row.label;
    const track = document.createElement('div');
    track.className = 'hbar-track';
    const fill = document.createElement('div');
    fill.className = 'hbar-fill';
    fill.style.width = `${(row.value / max) * 100}%`;
    fill.style.background = row.color || COLORS[i % COLORS.length];
    track.appendChild(fill);
    const val = document.createElement('div');
    val.className = 'hbar-value';
    val.textContent = (opts.valueLabel || ((v) => fmtNum(v, opts.decimals ?? 1)))(row.value);
    item.append(lab, track, val);
    wrap.appendChild(item);
  });
  return wrap;
}
