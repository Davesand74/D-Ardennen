import { useEffect, useRef } from 'react';
import maplibregl, { Map as MapLibreMap, type StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { trackpoints, BBOX } from '@/data/route';
import type { GeoSample } from '@/lib/useGeolocation';

// Slice 1: online OSM raster tiles, cached by the service worker after first
// visit. Slice 7-ish swaps in pre-fetched .pmtiles for true first-load offline.
const STYLE: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
      maxzoom: 19,
    },
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
};

type Props = {
  position: GeoSample | null;
};

export function MapView({ position }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const positionMarkerRef = useRef<maplibregl.Marker | null>(null);

  // One-time map setup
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
      // Outline beneath, sand polyline above — keeps the dashed warm path
      // legible on dark forest green per the spec map style.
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
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update position marker when geolocation fires
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !position) return;

    if (!positionMarkerRef.current) {
      const el = document.createElement('div');
      el.className = 'tq-position-marker';
      el.innerHTML = `
        <span class="tq-position-halo"></span>
        <span class="tq-position-ring"></span>
        <span class="tq-position-dot"></span>
      `;
      positionMarkerRef.current = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([position.lon, position.lat])
        .addTo(map);
    } else {
      positionMarkerRef.current.setLngLat([position.lon, position.lat]);
    }
  }, [position]);

  return <div ref={containerRef} className="absolute inset-0" />;
}
