import React, { useMemo } from 'react';
import katex from 'katex';

// Text cu formule: tot ce e între $...$ se randează cu KaTeX
export function M({ children, block = false, className = '' }) {
  const html = useMemo(() => {
    const src = String(children ?? '');
    if (block) return render(src, true);
    return src
      .split(/(\$[^$]+\$)/g)
      .map((part) =>
        part.startsWith('$') && part.endsWith('$') && part.length > 1
          ? render(part.slice(1, -1), false)
          : escapeHtml(part),
      )
      .join('');
  }, [children, block]);
  const Tag = block ? 'div' : 'span';
  return <Tag className={`m ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

function render(tex, displayMode) {
  try {
    return katex.renderToString(tex, { displayMode, throwOnError: false, strict: false });
  } catch {
    return escapeHtml(tex);
  }
}
function escapeHtml(s) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
}

// Inel de progres (stil „9/10”)
export function Ring({ value = 0, size = 64, stroke = 7, color = 'var(--lime)', label, sub }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.08)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${(c * v) / 100} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring-label">
        <b>{label ?? `${v}%`}</b>
        {sub && <small>{sub}</small>}
      </div>
    </div>
  );
}

export function Progress({ value = 0, color = 'var(--accent)' }) {
  return (
    <div className="pbar">
      <div style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }} />
    </div>
  );
}

export function TopBar({ title, onBack, right }) {
  return (
    <div className="topbar">
      {onBack ? (
        <button className="icon-btn" onClick={onBack} aria-label="Înapoi">
          ←
        </button>
      ) : (
        <span />
      )}
      <div className="topbar-title">{title}</div>
      <div>{right}</div>
    </div>
  );
}

export function Tag({ children, color }) {
  return (
    <span className="tag" style={color ? { background: color, color: '#111' } : undefined}>
      {children}
    </span>
  );
}

export function Check({ state }) {
  // state: 'mastered' | 'done' | 'pending' | 'none'
  const map = { mastered: ['✓', 'chk mastered'], done: ['✓', 'chk done'], pending: ['…', 'chk pending'], none: ['', 'chk'] };
  const [txt, cls] = map[state] || map.none;
  return <span className={cls}>{txt}</span>;
}

// Figuri simple pentru itemi
export function Figure({ fig }) {
  if (!fig) return null;
  if (fig.kind === 'bars') return <Bars {...fig} />;
  if (fig.kind === 'line') return <PointsLine {...fig} />;
  if (fig.kind === 'geo') return <GeoFig geo={fig} layers={fig.hl ? [{ shapes: fig.hl, state: 'active' }] : []} />;
  return null;
}

// ───────── Figuri de geometrie (plan + spațiu, proiecție oblică) ─────────
// layers: [{ shapes, state: 'done' | 'active' }] — construcțiile adăugate pe pașii barem-ului
const OBL = { k: 0.5, a: (38 * Math.PI) / 180 };
const proj = (p, o = OBL) => (p.length === 3 ? [p[0] + o.k * p[1] * Math.cos(o.a), p[2] + o.k * p[1] * Math.sin(o.a)] : p);
const DIRS = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [0.75, -0.75], nw: [-0.75, -0.75], se: [0.75, 0.75], sw: [-0.75, 0.75] };

export function GeoFig({ geo, layers = [] }) {
  const all = [{ shapes: geo.base, state: 'base' }, ...layers];
  const Q = {};
  const obl = geo.obl ? { k: geo.obl[0], a: (geo.obl[1] * Math.PI) / 180 } : OBL;
  Object.entries(geo.P).forEach(([k, v]) => (Q[k] = proj(v, obl)));
  // încadrarea: toate punctele (și cercurile), ca figura să nu „sară” de la un pas la altul
  const xs = [], ys = [];
  Object.values(Q).forEach(([x, y]) => (xs.push(x), ys.push(y)));
  geo.base.forEach((sh) => {
    if (sh[0] === 'c') { const [cx, cy] = Q[sh[1]]; xs.push(cx - sh[2], cx + sh[2]); ys.push(cy - sh[2], cy + sh[2]); }
    if (sh[0] === 'e') { const [cx, cy] = Q[sh[1]]; xs.push(cx - sh[2], cx + sh[2]); ys.push(cy - sh[3], cy + sh[3]); }
  });
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const pad = 26, MW = 320 - 2 * pad, MH = 230 - 2 * pad;
  const sc = Math.min(MW / (maxx - minx || 1), MH / (maxy - miny || 1));
  const W = (maxx - minx) * sc + 2 * pad, H = (maxy - miny) * sc + 2 * pad;
  const S = (n) => { const [x, y] = Q[n]; return [pad + (x - minx) * sc, pad + (maxy - y) * sc]; };
  const cx0 = W / 2, cy0 = H / 2;
  const used = new Set();
  const out = [];
  all.forEach((L, li) => {
    const cls = L.state === 'active' ? 'geo-act' : L.state === 'done' ? 'geo-done' : 'geo-base';
    L.shapes.forEach((sh, si) => {
      const key = `${li}-${si}`;
      const [type, ...a] = sh;
      const pts = (names) => names.map((n) => S(n).join(',')).join(' ');
      if (type === 's' || type === 'd') {
        a.forEach((n) => used.add(n));
        out.push(<polyline key={key} points={pts(a)} className={`${cls} ${type === 'd' ? 'geo-dash' : ''}`} fill="none" />);
      } else if (type === 'f') {
        a.forEach((n) => used.add(n));
        out.unshift(<polygon key={key} points={pts(a)} className={`${cls}-fill`} />);
      } else if (type === 'c') {
        const [x, y] = S(a[0]);
        out.push(<circle key={key} cx={x} cy={y} r={a[1] * sc} className={cls} fill="none" />);
      } else if (type === 'e') {
        // elipsă (baza conului / cilindrului): ['e', O, rx, ry, jumătateaDeSusPunctată]
        const [x, y] = S(a[0]);
        const rx = a[1] * sc, ry = a[2] * sc;
        out.push(<path key={key} d={`M${x - rx},${y} A${rx},${ry} 0 0 0 ${x + rx},${y}`} className={cls} fill="none" />);
        out.push(<path key={key + 't'} d={`M${x - rx},${y} A${rx},${ry} 0 0 1 ${x + rx},${y}`} className={`${cls} ${a[3] ? 'geo-dash' : ''}`} fill="none" />);
      } else if (type === 'dot') {
        used.add(a[0]);
      } else if (type === 'ra' || type === 'ang') {
        const [p1, v, p2] = a.map(S);
        const u = (p) => { const dx = p[0] - v[0], dy = p[1] - v[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
        const [u1, u2] = [u(p1), u(p2)];
        if (type === 'ra') {
          const d = 9;
          const q1 = [v[0] + u1[0] * d, v[1] + u1[1] * d], q2 = [v[0] + u2[0] * d, v[1] + u2[1] * d];
          const q3 = [q1[0] + u2[0] * d, q1[1] + u2[1] * d];
          out.push(<polyline key={key} points={`${q1} ${q3} ${q2}`} className={cls} fill="none" />);
        } else {
          const r = 16;
          const s1 = [v[0] + u1[0] * r, v[1] + u1[1] * r], s2 = [v[0] + u2[0] * r, v[1] + u2[1] * r];
          const sweep = u1[0] * u2[1] - u1[1] * u2[0] > 0 ? 1 : 0;
          out.push(<path key={key} d={`M${s1} A${r},${r} 0 0 ${sweep} ${s2}`} className={cls} fill="none" />);
        }
      } else if (type === 'lbl') {
        const [p1, p2] = [S(a[0]), S(a[1])];
        const fr = a[3] ?? 0.5; // poziția de-a lungul segmentului
        const mx = p1[0] + (p2[0] - p1[0]) * fr, my = p1[1] + (p2[1] - p1[1]) * fr;
        let nx = -(p2[1] - p1[1]), ny = p2[0] - p1[0];
        const l = Math.hypot(nx, ny) || 1;
        nx /= l; ny /= l;
        if (nx * (mx - cx0) + ny * (my - cy0) < 0) { nx = -nx; ny = -ny; }
        out.push(<text key={key} x={mx + nx * 11} y={my + ny * 11 + 4} className={`geo-len ${L.state === 'active' ? 'act' : ''}`} textAnchor="middle">{a[2]}</text>);
      } else if (type === 'txt') {
        const [x, y] = S(a[0]);
        const right = x < W / 2;
        out.push(<text key={key} x={x + (right ? 14 : -14)} y={y + 18} className={`geo-len ${L.state === 'active' ? 'act' : ''}`} textAnchor={right ? 'start' : 'end'}>{a[1]}</text>);
      }
    });
  });
  const labels = [...used].filter((n) => !n.startsWith('_')).map((n) => {
    const [x, y] = S(n);
    let d = geo.lab?.[n] ? DIRS[geo.lab[n]] : null;
    if (!d) { const dx = x - cx0, dy = y - cy0, l = Math.hypot(dx, dy) || 1; d = [dx / l, dy / l]; }
    return (
      <g key={'p' + n}>
        <circle cx={x} cy={y} r={2.6} className="geo-pt" />
        <text x={x + d[0] * 13} y={y + d[1] * 13 + 4} className="geo-name" textAnchor="middle">{n}</text>
      </g>
    );
  });
  return (
    <svg className="fig geo" viewBox={`0 0 ${W.toFixed(1)} ${H.toFixed(1)}`}>
      {out}
      {labels}
    </svg>
  );
}

function Bars({ labels, values, max, stepY, ylabel }) {
  const W = 320, H = 180, pl = 44, pb = 24, pt = 20;
  const ih = H - pb - pt;
  const bw = (W - pl - 10) / labels.length;
  const ticks = [];
  for (let v = 0; v <= max; v += stepY) ticks.push(v);
  return (
    <svg className="fig" viewBox={`0 0 ${W} ${H}`}>
      <text x={pl} y={12} className="fig-t">{ylabel}</text>
      {ticks.map((v) => {
        const y = pt + ih - (v / max) * ih;
        return (
          <g key={v}>
            <line x1={pl} x2={W - 6} y1={y} y2={y} className="fig-grid" />
            <text x={pl - 6} y={y + 3} textAnchor="end" className="fig-s">{v}</text>
          </g>
        );
      })}
      {values.map((v, i) => {
        const h = (v / max) * ih;
        const x = pl + i * bw + bw * 0.3;
        return (
          <g key={i}>
            <rect x={x} y={pt + ih - h} width={bw * 0.4} height={h} rx="3" className="fig-bar" />
            <text x={x + bw * 0.2} y={H - 8} textAnchor="middle" className="fig-s">{labels[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

function PointsLine({ points, pos }) {
  const W = 320, H = 60;
  const p = pos || points.map((_, i) => i);
  const maxP = Math.max(...p);
  const X = (v) => 20 + (v / maxP) * (W - 40);
  return (
    <svg className="fig" viewBox={`0 0 ${W} ${H}`}>
      <line x1={10} x2={W - 10} y1={28} y2={28} className="fig-axis" />
      {points.map((lb, i) => (
        <g key={lb}>
          <circle cx={X(p[i])} cy={28} r={4} className="fig-dot" />
          <text x={X(p[i])} y={50} textAnchor="middle" className="fig-l">{lb}</text>
        </g>
      ))}
    </svg>
  );
}
