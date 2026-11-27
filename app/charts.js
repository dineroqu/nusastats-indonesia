// Small, dependency-free SVG charts. Every chart is drawn from the data
// passed in, with labelled axes and values, so a reader can check the
// numbers without hovering. No network, no library.

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function niceMax(max) {
  const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000];
  for (const s of steps) if (max <= s) return s;
  return Math.ceil(max / 500) * 500;
}

// Horizontal bar chart. rows: [{label, value}], valueLabel formats a value.
export function barChart(rows, valueLabel, opts = {}) {
  const width = opts.width || 720;
  const rowH = 34;
  const labelW = opts.labelWidth || 190;
  const height = 30 + rows.length * rowH + 8;
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const plotW = width - labelW - 70;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.title || "Bar chart")}" class="chart">`;
  out += `<line x1="${labelW}" y1="14" x2="${labelW}" y2="${height - 22}" stroke="#c9d4d2" stroke-width="1"/>`;
  for (let i = 0; i <= 4; i++) {
    const x = labelW + (plotW * i) / 4;
    out += `<line x1="${x}" y1="14" x2="${x}" y2="${height - 22}" stroke="#e6ebe9" stroke-width="1"/>`;
    out += `<text x="${x}" y="${height - 6}" font-size="11" fill="#5c6b68" text-anchor="middle">${esc(valueLabel((max * i) / 4, true))}</text>`;
  }
  rows.forEach((r, i) => {
    const y = 22 + i * rowH;
    const w = Math.max(2, (r.value / max) * plotW);
    const fill = r.value < 0 ? "#c2492f" : opts.color || "#0f766e";
    out += `<text x="${labelW - 10}" y="${y + 5}" font-size="13" fill="#1d2b29" text-anchor="end">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y - 9}" width="${w}" height="18" rx="3" fill="${fill}"/>`;
    out += `<text x="${labelW + w + 8}" y="${y + 5}" font-size="12" fill="#1d2b29" font-weight="600">${esc(valueLabel(r.value))}</text>`;
  });
  return out + "</svg>";
}

// Line chart with dots and value labels. points: [{x (label), y}].
export function lineChart(points, valueLabel, opts = {}) {
  const width = opts.width || 720;
  const height = opts.height || 260;
  const padL = 46, padR = 16, padT = 26, padB = 34;
  const ys = points.map((p) => p.y);
  let ymin = Math.min(0, ...ys);
  let ymax = Math.max(...ys);
  if (ymax - ymin < 1) ymax = ymin + 1;
  const pad = (ymax - ymin) * 0.15;
  ymin -= pad;
  ymax += pad;
  const xAt = (i) => padL + ((width - padL - padR) * i) / (points.length - 1);
  const yAt = (v) => padT + ((ymax - v) / (ymax - ymin)) * (height - padT - padB);
  const zeroY = yAt(0);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.title || "Line chart")}" class="chart">`;
  for (let g = 0; g <= 4; g++) {
    const v = ymin + ((ymax - ymin) * g) / 4;
    const y = yAt(v);
    out += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#e6ebe9" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" font-size="11" fill="#5c6b68" text-anchor="end">${esc(valueLabel(v, true))}</text>`;
  }
  if (ymin < 0 && ymax > 0) {
    out += `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" stroke="#c9d4d2" stroke-width="1"/>`;
  }
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ");
  out += `<path d="${line}" fill="none" stroke="${opts.color || "#0f766e"}" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="4.5" fill="#ffffff" stroke="${opts.color || "#0f766e"}" stroke-width="2.5"/>`;
    out += `<text x="${xAt(i)}" y="${yAt(p.y) - 11}" font-size="12" fill="#1d2b29" font-weight="600" text-anchor="middle" paint-order="stroke" stroke="#ffffff" stroke-width="3">${esc(valueLabel(p.y))}</text>`;
    out += `<text x="${xAt(i)}" y="${height - 10}" font-size="12" fill="#5c6b68" text-anchor="middle">${esc(p.x)}</text>`;
  });
  return out + "</svg>";
}
