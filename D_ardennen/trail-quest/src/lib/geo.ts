import type { LatLon, TrackPoint } from '@/types';

const R = 6371000; // earth radius, metres

export function haversineM(a: LatLon, b: LatLon): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const φ1 = toRad(a.lat);
  const φ2 = toRad(b.lat);
  const dφ = toRad(b.lat - a.lat);
  const dλ = toRad(b.lon - a.lon);
  const s = Math.sin(dφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(dλ / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function bearingDeg(from: LatLon, to: LatLon): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const φ1 = toRad(from.lat);
  const φ2 = toRad(to.lat);
  const dλ = toRad(to.lon - from.lon);
  const y = Math.sin(dλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(dλ);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export type TrackProjection = {
  index: number;        // index of the nearest trackpoint
  distanceM: number;    // straight-line distance to that point
  cumulativeKm: number; // how far along the route the kids are
};

export function nearestTrackPoint(pos: LatLon, track: TrackPoint[]): TrackProjection {
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < track.length; i++) {
    const d = haversineM(pos, track[i]);
    if (d < bestD) { bestD = d; best = i; }
  }
  return { index: best, distanceM: bestD, cumulativeKm: track[best].cumulativeKm };
}
