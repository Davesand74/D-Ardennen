// Domain types — mirrors the data model in CLAUDE.md.docx (the spec).

export type LatLon = { lat: number; lon: number };

export type TrackPoint = {
  lat: number;
  lon: number;
  ele: number;
  cumulativeKm: number;
};

export type Route = {
  id: string;
  name: string;
  totalKm: number;
  days: Day[];
  trackpoints: TrackPoint[];
};

export type Day = {
  number: 1 | 2;
  name: string;
  startKm: number;
  endKm: number;
  waypoints: Waypoint[];
  geocaches?: GeocacheWaypoint[];
  finale: Finale;
};

export type Waypoint = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  triggerRadiusM: number;
  approxKm: number;
  description: string;
  imageRef?: string;
  challenges: Challenge[];
  fragment?: PuzzleFragment;
};

export type GeocacheWaypoint = {
  id: string;
  name: string;
  cacheCode: string;
  cacheUrl?: string;
  lat: number;
  lon: number;
  triggerRadiusM: number;
  approxKm: number;
  size: 'micro' | 'small' | 'regular' | 'large';
  difficulty: 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;
  terrain: 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;
  hint: string;
  rewardPoints: number;
};

export type Challenge =
  | SpotChallenge
  | PuzzleChallenge
  | PhotoChallenge
  | GroupChallenge;

export type SpotChallenge = {
  type: 'spot';
  id: string;
  prompt: string;
  species?: Species;
  points: number;
};

export type PuzzleChallenge = {
  type: 'puzzle';
  id: string;
  prompt: string;
  answer: string;
  hint?: string;
  points: number;
};

export type PhotoChallenge = {
  type: 'photo';
  id: string;
  prompt: string;
  points: number;
};

export type GroupChallenge = {
  type: 'group';
  id: string;
  prompt: string;
  points: number;
};

export type Species = {
  id: string;
  commonName: string;
  localName?: string;
  scientificName: string;
  imageRef: string;
  funFact: string;
  habitat: string;
};

export type PuzzleFragment = {
  id: string;
  content: string;
  belongsTo: 'day1Finale' | 'campaignFinale';
};

export type Finale = {
  id: string;
  title: string;
  type: 'day1Finale' | 'campaignFinale';
  triggerLat: number;
  triggerLon: number;
  triggerRadiusM: number;
  puzzle: { prompt: string; answer: string };
  rewardText: string;
};

export type PhotoEntry = {
  id: string;
  challengeId: string;
  blob: Blob;
  lat: number;
  lon: number;
  takenAt: number;
};

export type Progress = {
  startedAt: number;
  currentDay: 1 | 2;
  visitedWaypoints: string[];
  completedChallenges: string[];
  collectedFragments: string[];
  foundGeocaches: string[];
  photos: PhotoEntry[];
  totalPoints: number;
};
