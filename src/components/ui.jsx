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
  return null;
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
