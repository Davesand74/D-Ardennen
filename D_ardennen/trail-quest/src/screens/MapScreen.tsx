import { useEffect, useState } from 'react';
import { MapView } from '@/components/Map';
import { useGeolocation } from '@/lib/useGeolocation';
import { TOTAL_KM, ROUTE_NAME } from '@/data/route';
import { day1Waypoints } from '@/data/waypoints';
import { getCompletedIds, onProgressChange } from '@/lib/progress';

// Recompute the running point total from the canonical waypoint data.
// We don't store points in localStorage - only completed challenge IDs -
// so the source of truth stays the .ts files and edits to point values
// retroactively apply.
function computeTotals(): { points: number; total: number; count: number; max: number } {
  const completed = new Set(getCompletedIds());
  let points = 0;
  let count = 0;
  let total = 0;
  let max = 0;
  for (const wp of day1Waypoints) {
    for (const c of wp.challenges) {
      total += 1;
      max += c.points;
      if (completed.has(c.id)) {
        points += c.points;
        count += 1;
      }
    }
  }
  return { points, total, count, max };
}

export function MapScreen() {
  const geo = useGeolocation();
  const sample = geo.status === 'tracking' ? geo.sample : null;
  const [progress, setProgress] = useState(computeTotals);

  useEffect(() => {
    const off = onProgressChange(() => setProgress(computeTotals()));
    return off;
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <MapView position={sample} />

      {/* Top label - day, route name */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 px-5 pt-[max(env(safe-area-inset-top),12px)]">
        <div className="font-mono text-[10px] font-semibold tracking-[0.15em] text-sage-text">
          DAG 1 / 1
        </div>
        <h1
          className="font-display text-[22px] font-semibold leading-tight text-ink"
          style={{ textShadow: '0 1px 2px rgba(255,255,255,0.4)' }}
        >
          {ROUTE_NAME}
        </h1>
        <div className="mt-0.5 font-sans text-xs italic text-moss-deep">
          {TOTAL_KM.toFixed(2)} km
        </div>
      </div>

      {/* Points badge - centered at top */}
      <div className="tq-points-badge">
        <span className="tq-points-value">{progress.points}</span>
        / {progress.max} pt &middot; {progress.count}/{progress.total}
      </div>

      {/* GPS status - instrument card overlay */}
      <div className="absolute right-4 top-[max(env(safe-area-inset-top),12px)] z-10">
        <GeoStatus geo={geo} />
      </div>
    </div>
  );
}

function GeoStatus({ geo }: { geo: ReturnType<typeof useGeolocation> }) {
  const base =
    'rounded-md border border-ink/25 bg-parchment/95 px-3 py-2 shadow-md backdrop-blur-sm';

  if (geo.status === 'idle' || (geo.status === 'tracking' && !geo.sample)) {
    return (
      <div className={base}>
        <div className="font-mono text-[9px] font-semibold tracking-[0.15em] text-moss-deep">
          GPS
        </div>
        <div className="mt-0.5 font-mono text-[14px] font-semibold text-iron-deep">
          zoeken...
        </div>
      </div>
    );
  }
  if (geo.status === 'unsupported') {
    return <div className={base}>geen GPS op dit toestel</div>;
  }
  if (geo.status === 'denied') {
    return <div className={base}>GPS geweigerd</div>;
  }
  if (geo.status === 'error') {
    return <div className={base}>GPS fout: {geo.message}</div>;
  }
  const s = geo.sample!;
  return (
    <div className={base}>
      <div className="font-mono text-[9px] font-semibold tracking-[0.15em] text-moss-deep">
        NAUWKEURIGHEID
      </div>
      <div className="mt-0.5 font-mono text-[18px] font-bold leading-none text-iron-deep">
        &plusmn;{Math.round(s.accuracyM)}
        <span className="ml-0.5 font-mono text-[11px] text-moss-deep">m</span>
      </div>
    </div>
  );
}
