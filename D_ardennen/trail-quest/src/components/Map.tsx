import { useEffect, useRef } from 'react';
import maplibregl, { Map as MapLibreMap, type StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { trackpoints, BBOX } from '@/data/route';
import { day1Waypoints } from '@/data/waypoints';
import type { Waypoint, Challenge } from '@/types';
import { isCompleted, markCompleted } from '@/lib/progress';
import type { GeoSample } from '@/lib/useGeolocation';

const STYLE: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '(c) OpenStreetMap contributors',
      maxzoom: 19,
    },
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
};

type Props = {
  position: GeoSample | null;
};

// Haversine distance in meters between two lat/lon points.
function haversineM(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const phi1 = toRad(a.lat);
  const phi2 = toRad(b.lat);
  const dphi = toRad(b.lat - a.lat);
  const dlambda = toRad(b.lon - a.lon);
  const s =
    Math.sin(dphi / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dlambda / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

function challengeTypeLabel(type: Challenge['type']): string {
  switch (type) {
    case 'spot': return 'SPOT';
    case 'puzzle': return 'PUZZEL';
    case 'photo': return 'FOTO';
    case 'group': return 'GROEP';
  }
}

function createChallengeItem(challenge: Challenge): HTMLElement {
  const item = document.createElement('div');
  item.className = 'tq-popup-challenge';
  item.dataset.id = challenge.id;
  if (isCompleted(challenge.id)) item.classList.add('is-done');

  const meta = document.createElement('div');
  meta.className = 'tq-popup-challenge-meta';
  meta.textContent =
    challengeTypeLabel(challenge.type) + ' · ' + challenge.points + ' pt';
  item.appendChild(meta);

  const prompt = document.createElement('div');
  prompt.className = 'tq-popup-challenge-prompt';
  prompt.textContent = challenge.prompt;
  item.appendChild(prompt);

  const control = document.createElement('div');
  control.className = 'tq-popup-challenge-control';

  if (challenge.type === 'puzzle') {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'tq-popup-challenge-input';
    input.placeholder = 'Antwoord...';
    input.autocomplete = 'off';
    input.spellcheck = false;
    if (isCompleted(challenge.id)) {
      input.value = challenge.answer;
      input.disabled = true;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tq-popup-challenge-btn';
    const done = isCompleted(challenge.id);
    btn.textContent = done ? 'Klaar' : 'Check';
    btn.dataset.done = done ? 'true' : 'false';
    btn.disabled = done;

    const feedback = document.createElement('div');
    feedback.className = 'tq-popup-challenge-feedback';
    feedback.style.display = 'none';

    btn.addEventListener('click', () => {
      if (isCompleted(challenge.id)) return;
      const given = input.value.trim().toLowerCase();
      const expected = challenge.answer.trim().toLowerCase();
      if (given === expected) {
        markCompleted(challenge.id);
        item.classList.add('is-done');
        btn.textContent = 'Klaar';
        btn.dataset.done = 'true';
        btn.disabled = true;
        input.disabled = true;
        feedback.style.display = 'none';
      } else {
        feedback.textContent =
          'Niet helemaal. Tip: ' + (challenge.hint || 'probeer nog eens');
        feedback.style.display = 'block';
      }
    });

    input.addEventListener('keypress', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        btn.click();
      }
    });

    control.appendChild(input);
    control.appendChild(btn);
    item.appendChild(control);
    item.appendChild(feedback);
  } else {
    // group, spot, photo: single "Klaar!" button.
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tq-popup-challenge-btn';
    const done = isCompleted(challenge.id);
    btn.textContent = done ? 'Klaar' : 'Klaar!';
    btn.dataset.done = done ? 'true' : 'false';
    btn.disabled = done;

    btn.addEventListener('click', () => {
      if (isCompleted(challenge.id)) return;
      markCompleted(challenge.id);
      item.classList.add('is-done');
      btn.textContent = 'Klaar';
      btn.dataset.done = 'true';
      btn.disabled = true;
    });

    control.appendChild(btn);
    item.appendChild(control);
  }

  return item;
}

function buildPopupContent(wp: Waypoint): HTMLElement {
  const root = document.createElement('div');

  const titleEl = document.createElement('div');
  titleEl.className = 'tq-popup-title';
  titleEl.textContent = wp.name;
  root.appendChild(titleEl);

  const kmEl = document.createElement('div');
  kmEl.className = 'tq-popup-km';
  kmEl.textContent = wp.approxKm.toFixed(1) + ' km';
  root.appendChild(kmEl);

  const descEl = document.createElement('div');
  descEl.className = 'tq-popup-desc';
  descEl.textContent = wp.description;
  root.appendChild(descEl);

  if (wp.challenges.length > 0) {
    const list = document.createElement('div');
    list.className = 'tq-popup-challenge-list';
    wp.challenges.forEach(c => list.appendChild(createChallengeItem(c)));
    root.appendChild(list);
  }

  return root;
}

export function MapView({ position }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const positionMarkerRef = useRef<maplibregl.Marker | null>(null);
  const waypointMarkersRef = useRef<Record<string, maplibregl.Marker>>({});
  const triggeredRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: STYLE,
      bounds: [
        [BBOX.minLon, BBOX.minLat],
        [BBOX.maxLon, BBOX.maxLat],
      ],
      fitBoundsOptions: { padding: 40 },
      attributionControl: { compact: true },
    });
    mapRef.current = map;

    const ro = new ResizeObserver(() => map.resize());
    ro.observe(containerRef.current);
    requestAnimationFrame(() => map.resize());

    const waypointMarkers: maplibregl.Marker[] = [];
    day1Waypoints.forEach((wp, i) => {
      const el = document.createElement('div');
      el.className = 'tq-waypoint-marker';
      el.setAttribute('aria-label', wp.name);
      el.innerHTML = '<div class="tq-waypoint-pin">' + (i + 1) + '</div>';

      const popup = new maplibregl.Popup({
        offset: 18,
        closeButton: true,
        closeOnClick: false,
        className: 'tq-waypoint-popup',
        maxWidth: '280px',
      }).setDOMContent(buildPopupContent(wp));

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([wp.lon, wp.lat])
        .setPopup(popup)
        .addTo(map);
      waypointMarkers.push(marker);
      waypointMarkersRef.current[wp.id] = marker;
    });

    map.on('load', () => {
      map.addSource('route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: trackpoints.map(p => [p.lon, p.lat]),
          },
        },
      });
      map.addLayer({
        id: 'route-outline',
        type: 'line',
        source: 'route',
        paint: {
          'line-color': '#3d2b18',
          'line-width': 6,
          'line-opacity': 0.5,
        },
        layout: { 'line-cap': 'round', 'line-join': 'round' },
      });
      map.addLayer({
        id: 'route',
        type: 'line',
        source: 'route',
        paint: {
          'line-color': '#E8B886',
          'line-width': 4,
          'line-dasharray': [1.5, 1],
        },
        layout: { 'line-cap': 'round', 'line-join': 'round' },
      });
    });

    return () => {
      ro.disconnect();
      waypointMarkers.forEach(m => m.remove());
      waypointMarkersRef.current = {};
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !position) return;

    if (!positionMarkerRef.current) {
      const el = document.createElement('div');
      el.className = 'tq-position-marker';
      el.innerHTML =
        '<span class="tq-position-halo"></span>' +
        '<span class="tq-position-ring"></span>' +
        '<span class="tq-position-dot"></span>';
      positionMarkerRef.current = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([position.lon, position.lat])
        .addTo(map);
    } else {
      positionMarkerRef.current.setLngLat([position.lon, position.lat]);
    }

    const accuracyBuffer = Math.min(position.accuracyM || 0, 30);
    for (const wp of day1Waypoints) {
      if (triggeredRef.current.has(wp.id)) continue;
      const dist = haversineM(position, wp);
      if (dist <= wp.triggerRadiusM + accuracyBuffer) {
        triggeredRef.current.add(wp.id);
        const marker = waypointMarkersRef.current[wp.id];
        const popup = marker ? marker.getPopup() : null;
        if (popup && !popup.isOpen()) popup.addTo(map);
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate(120);
        }
      }
    }
  }, [position]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
      }}
    />
  );
}
