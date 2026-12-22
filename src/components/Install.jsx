// Instalare ca aplicație (Claude desktop: Mac / Windows / Linux) și starea sincronizării.
import React, { useEffect, useState } from 'react';
import { useStore } from '../store.js';

export function InstallCard() {
  const [st, setSt] = useState(null);
  const [desk, setDesk] = useState(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const d = window.claude?.use ? await window.claude.use('desktop') : null;
        if (!alive || !d?.install) return;
        if (d.fs) return setSt('app'); // rulează deja ca aplicație
        setDesk(d);
        setSt(await d.install.state());
      } catch {}
    })();
    return () => {
      alive = false;
    };
  }, []);
  if (!st || st === 'app' || st === 'unavailable') return null;
  return (
    <div className="card install">
      <div className="grow">
        <b>💻 Math++ ca aplicație pe calculator</b>
        <div className="dim small">
          {st === 'installed' ? 'Aplicația e instalată — deschide-o în fereastra ei.' : 'Instaleaz-o din Claude: fereastră proprie, iconiță, aceleași date sincronizate.'}
        </div>
      </div>
      {st === 'installed' ? (
        desk?.install?.open && (
          <button className="btn primary" onClick={() => desk.install.open()}>
            Deschide
          </button>
        )
      ) : (
        <button
          className="btn primary"
          onClick={async () => {
            try {
              await desk.install.request();
              setSt(await desk.install.state());
            } catch {}
          }}
        >
          Instalează
        </button>
      )}
    </div>
  );
}

export function SyncBadge() {
  const c = useStore((s) => s.cloud);
  if (c.mode !== 'cloud') return <span className="sync off" title="Datele sunt salvate doar pe acest dispozitiv">● local</span>;
  if (c.error) return <span className="sync err" title={`Eroare: ${c.error}`}>● fără conexiune</span>;
  if (c.pending > 0) return <span className="sync busy">↻ se salvează ({c.pending})</span>;
  if (c.cached) return <span className="sync busy">↻ se actualizează…</span>;
  return <span className="sync ok">● sincronizat</span>;
}
