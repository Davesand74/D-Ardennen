import type { Waypoint } from '@/types';

// Placeholder content for slice 1 — real waypoints are authored in slice 4.
// Coordinates inferred from GPX sampling per the spec; verify against a real
// map (Komoot / IGN Walloon) before locking content.

export const day1Waypoints: Waypoint[] = [
  {
    id: 'start-herbiester',
    name: 'Herbiester',
    lat: 50.5625,
    lon: 5.9779,
    triggerRadiusM: 50,
    approxKm: 0,
    description: 'Vertrekpunt — de auto, de rugzakken, de eerste stap.',
    challenges: [],
  },
  {
    id: 'belle-heid',
    name: 'Belle Heid',
    lat: 50.5724,
    lon: 6.0057,
    triggerRadiusM: 50,
    approxKm: 2.5,
    description: 'De doorwaadbare plaats van de Hoëgne — oranje water, ijzer in de bedding.',
    challenges: [],
  },
];

export const day2Waypoints: Waypoint[] = [];
