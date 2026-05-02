import { useEffect, useState } from 'react';

export type GeoSample = {
  lat: number;
  lon: number;
  accuracyM: number;
  headingDeg: number | null;
  speedMps: number | null;
  takenAt: number;
};

export type GeoState =
  | { status: 'idle' }
  | { status: 'unsupported' }
  | { status: 'denied' }
  | { status: 'error'; message: string }
  | { status: 'tracking'; sample: GeoSample | null };

export function useGeolocation(): GeoState {
  const [state, setState] = useState<GeoState>({ status: 'idle' });

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setState({ status: 'unsupported' });
      return;
    }
    setState({ status: 'tracking', sample: null });
    const id = navigator.geolocation.watchPosition(
      pos => {
        setState({
          status: 'tracking',
          sample: {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            accuracyM: pos.coords.accuracy,
            headingDeg: pos.coords.heading,
            speedMps: pos.coords.speed,
            takenAt: pos.timestamp,
          },
        });
      },
      err => {
        if (err.code === err.PERMISSION_DENIED) setState({ status: 'denied' });
        else setState({ status: 'error', message: err.message });
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 },
    );
    return () => navigator.geolocation.clearWatch(id);
  }, []);

  return state;
}
