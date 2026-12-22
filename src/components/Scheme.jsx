// Schema de înțelegere (desen-tip, date, cerință, teoreme) și schema de rezolvare (pașii)
// pentru problemele de geometrie.
import React, { useState } from 'react';
import { M, GeoFig } from './ui.jsx';
import { schemeFor, planOf } from '../data/schemes.js';

export function SchemeCard({ ex, solved = false }) {
  const sc = schemeFor(ex);
  const [open, setOpen] = useState(solved);
  if (!sc) return null;
  const plan = planOf(ex);
  return (
    <div className="card scheme">
      <div className="row between" style={{ cursor: 'pointer' }} onClick={() => setOpen(!open)}>
        <b>🧭 Schema problemei</b>
        <span className="dim small">{open ? 'ascunde ▾' : 'arată ▸'}</span>
      </div>
      {open && (
        <>
          <div className="scheme-fig">
            <GeoFig geo={sc.fig} />
            <div className="dim small" style={{ textAlign: 'center' }}>desenul-tip pentru acest tip de problemă</div>
          </div>
          <div className="flow">
            <div className="flow-box know">
              <small>1 · CE ȘTIU (datele)</small>
              {sc.know.map((k, i) => (
                <div key={i}>
                  • <M>{k}</M>
                </div>
              ))}
            </div>
            <div className="flow-arrow">↓</div>
            <div className="flow-box ask">
              <small>2 · CE CAUT (cerința)</small>
              <div>
                <M>{sc.ask}</M>
              </div>
            </div>
            <div className="flow-arrow">↓</div>
            <div className="flow-box link">
              <small>3 · CE LEAGĂ DATELE DE CERINȚĂ</small>
              {sc.link.map((k, i) => (
                <div key={i}>
                  • <M>{k}</M>
                </div>
              ))}
            </div>
            <div className="flow-arrow">↓</div>
            <div className="flow-box plan">
              <small>4 · SCHEMA DE REZOLVARE</small>
              <ol>
                {sc.plan.map((k, i) => (
                  <li key={i}>
                    <M>{k}</M>
                  </li>
                ))}
              </ol>
            </div>
            {solved && (
              <>
                <div className="flow-arrow">↓</div>
                <div className="flow-box mine">
                  <small>5 · PAȘII ACESTEI PROBLEME</small>
                  {ex.kind === 'mc' ? (
                    <ol>
                      {plan.map((k, i) => (
                        <li key={i}>
                          <M>{k}</M>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    plan.map((p) => (
                      <div key={p.label}>
                        <b>{p.label})</b>
                        <ol>
                          {p.steps.map((k, i) => (
                            <li key={i}>
                              <M>{k}</M>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
            <div className="flow-trap">
              ⚠ <M>{sc.trap}</M>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
