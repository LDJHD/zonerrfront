import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import api from '../services/api';

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  locationName: string | null;
  permissionGranted: boolean;
  loading: boolean;
  requestPermission: () => Promise<void>;
  updateLocation: (lat: number, lng: number, name?: string) => Promise<void>;
}

const LocationContext = createContext<LocationState>({} as LocationState);

export function LocationProvider({ children }: { children: ReactNode }) {
  const { user, updateUser } = useAuth();
  const [latitude, setLatitude] = useState<number | null>(user?.latitude ?? null);
  const [longitude, setLongitude] = useState<number | null>(user?.longitude ?? null);
  const [locationName, setLocationName] = useState<string | null>(user?.locationName ?? null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [loading, setLoading] = useState(false);

  const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=fr`
      );
      const data = await res.json();
      return data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    } catch {
      return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    }
  };

  const requestPermission = useCallback(async () => {
    setLoading(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        });
      });

      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      setLatitude(lat);
      setLongitude(lng);
      setPermissionGranted(true);

      const name = await reverseGeocode(lat, lng);
      setLocationName(name);

      // Save to backend
      if (user) {
        await api.put('/auth/profile', { latitude: lat, longitude: lng, locationName: name });
        updateUser({ latitude: lat, longitude: lng, locationName: name });
      }
    } catch (error) {
      console.error('Location permission denied:', error);
      setPermissionGranted(false);
    } finally {
      setLoading(false);
    }
  }, [user, updateUser]);

  const updateLocation = useCallback(async (lat: number, lng: number, name?: string) => {
    setLatitude(lat);
    setLongitude(lng);
    const locationNameStr = name || await reverseGeocode(lat, lng);
    setLocationName(locationNameStr);

    if (user) {
      await api.put('/auth/profile', { latitude: lat, longitude: lng, locationName: locationNameStr });
      updateUser({ latitude: lat, longitude: lng, locationName: locationNameStr });
    }
  }, [user, updateUser]);

  useEffect(() => {
    if (user?.latitude && user?.longitude) {
      setLatitude(user.latitude);
      setLongitude(user.longitude);
      setLocationName(user.locationName || null);
      setPermissionGranted(true);
    }
  }, [user]);

  return (
    <LocationContext.Provider value={{ latitude, longitude, locationName, permissionGranted, loading, requestPermission, updateLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export const useLocation = () => useContext(LocationContext);
