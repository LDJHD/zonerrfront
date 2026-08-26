import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker icon issue with bundlers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface Business {
  id: number;
  name: string;
  category: string;
  latitude: number;
  longitude: number;
  locationName?: string;
  rating: number;
  isOnline?: boolean;
  distance?: number | null;
  description?: string;
  reviewCount?: number;
  userFirstName?: string;
  userLastName?: string;
}

interface MapViewProps {
  businesses: Business[];
  center: [number, number];
  zoom?: number;
  userPosition?: [number, number] | null;
  onBusinessClick?: (business: Business) => void;
  selectedBusiness?: Business | null;
  className?: string;
  showItinerary?: boolean;
}

const CAT_COLORS: Record<string, string> = {
  Plombier: '#3B82F6', Électricien: '#EAB308', Menuisier: '#D97706',
  Peintre: '#EC4899', Jardinier: '#22C55E', Coiffeur: '#A855F7',
  Mécanicien: '#64748B', Cuisinier: '#EF4444', Coursier: '#06B6D4', Sécurité: '#6366F1',
  Photographe: '#F43F5E', Vidéaste: '#D946EF', 'Développeur Web': '#14B8A6',
  'Services Informatiques': '#0EA5E9', Comptable: '#10B981', 'Cabinet Comptable': '#10B981',
  Microfinance: '#84CC16', Banque: '#6366F1', Transport: '#F97316',
  Taxi: '#CA8A04', 'Salle de fête': '#8B5CF6', Dépanneur: '#78716C',
  Esthéticienne: '#F472B6', 'Prothésiste ongulaire': '#FB7185', Maquilleuse: '#D946EF',
  Vulcanisateur: '#78716C', École: '#2563EB', Université: '#1D4ED8',
  Police: '#1E3A5F', Hôpital: '#DC2626', Clinique: '#EF4444',
  'Centre de jeunes': '#14B8A6', 'Entreprise privée': '#475569', 'Entreprise publique': '#334155',
  ONG: '#16A34A', 'Cabinet de soin': '#059669', "Cabinet d'avocat": '#B45309',
  'Cabinet de vétérinaire': '#EA580C', Commerce: '#059669',
  Appartement: '#818CF8', Résidence: '#6366F1', 'Cave à vin': '#7C3AED',
  Restaurant: '#EF4444', Bar: '#D97706', 'Boîte de nuit': '#A855F7',
  Graphisme: '#0891B2', 'Fast Food': '#F97316', Cosméticienne: '#F9A8D4',
  Vitrier: '#38BDF8', Serrurier: '#57534E', Couturier: '#F43F5E',
  Couturière: '#F43F5E', 'Vendeur de pièces': '#CA8A04', 'Vendeur de divers': '#14B8A6',
};

function createBusinessIcon(category: string, isSelected: boolean = false) {
  const color = CAT_COLORS[category] || '#6B7280';
  const size = isSelected ? 38 : 30;
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: ${size}px; height: ${size}px;
      background: ${color};
      border-radius: 50%;
      border: 3px solid ${isSelected ? '#000' : 'white'};
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.2s;
      ${isSelected ? 'transform: scale(1.2);' : ''}
    ">
      <svg width="${size * 0.5}" height="${size * 0.5}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3"/>
      </svg>
    </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function createUserIcon() {
  return L.divIcon({
    className: 'user-marker',
    html: `<div style="
      width: 18px; height: 18px;
      background: #4285F4;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 0 0 4px rgba(66,133,244,0.3), 0 2px 6px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function MapView({
  businesses,
  center,
  zoom = 13,
  userPosition,
  onBusinessClick,
  selectedBusiness,
  className = '',
  showItinerary = false,
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const itineraryRef = useRef<L.Polyline | null>(null);
  const [mapReady, setMapReady] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center,
      zoom,
      zoomControl: false,
      attributionControl: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;
    setMapReady(true);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update center when center prop changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(center, zoom);
    }
  }, [center[0], center[1], zoom]);

  // Add business markers
  useEffect(() => {
    if (!mapInstanceRef.current || !mapReady) return;

    // Clear old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    businesses.forEach((biz) => {
      if (!biz.latitude || !biz.longitude) return;

      const icon = createBusinessIcon(biz.category, selectedBusiness?.id === biz.id);
      const marker = L.marker([biz.latitude, biz.longitude], { icon }).addTo(mapInstanceRef.current!);

      const popupContent = `
        <div style="min-width:180px; font-family: -apple-system, sans-serif;">
          <div style="font-weight:700; font-size:14px; margin-bottom:4px;">${biz.name}</div>
          <div style="font-size:12px; color:#666; margin-bottom:4px;">${biz.category}</div>
          <div style="font-size:12px; color:#999;">⭐ ${biz.rating} · ${biz.locationName?.split(',')[0] || ''}</div>
          ${biz.distance != null ? `<div style="font-size:11px; color:#4285F4; margin-top:4px;">📍 ${biz.distance} km</div>` : ''}
          <button onclick="window.__selectBiz && window.__selectBiz(${biz.id})" style="
            margin-top:8px; width:100%; padding:6px; background:#4285F4; color:white;
            border:none; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer;
          ">Voir détails</button>
        </div>
      `;

      marker.bindPopup(popupContent, { maxWidth: 250 });

      marker.on('click', () => {
        if (onBusinessClick) onBusinessClick(biz);
      });

      markersRef.current.push(marker);
    });

    // Global handler for popup button clicks
    (window as any).__selectBiz = (id: number) => {
      const biz = businesses.find((b) => b.id === id);
      if (biz && onBusinessClick) onBusinessClick(biz);
    };
  }, [businesses, selectedBusiness, mapReady]);

  // User position marker
  useEffect(() => {
    if (!mapInstanceRef.current || !userPosition) return;

    if (userMarkerRef.current) userMarkerRef.current.remove();

    userMarkerRef.current = L.marker(userPosition, { icon: createUserIcon() })
      .addTo(mapInstanceRef.current)
      .bindPopup('📍 Vous êtes ici');
  }, [userPosition]);

  // Itinerary line
  useEffect(() => {
    if (!mapInstanceRef.current || !showItinerary || !userPosition || !selectedBusiness) {
      if (itineraryRef.current) {
        itineraryRef.current.remove();
        itineraryRef.current = null;
      }
      return;
    }

    const routePoints: L.LatLngExpression[] = [
      userPosition,
      [selectedBusiness.latitude, selectedBusiness.longitude],
    ];

    // Try to fetch real route from OSRM
    fetch(
      `https://router.project-osrm.org/route/v1/driving/${userPosition[1]},${userPosition[0]};${selectedBusiness.longitude},${selectedBusiness.latitude}?overview=full&geometries=geojson`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.routes && data.routes[0]) {
          const coords = data.routes[0].geometry.coordinates.map(
            (c: [number, number]) => [c[1], c[0]] as L.LatLngExpression
          );
          if (itineraryRef.current) itineraryRef.current.remove();
          itineraryRef.current = L.polyline(coords, {
            color: '#4285F4',
            weight: 5,
            opacity: 0.8,
            dashArray: '10, 6',
          }).addTo(mapInstanceRef.current!);

          // Fit bounds
          mapInstanceRef.current!.fitBounds(L.latLngBounds(coords), { padding: [50, 50] });
        }
      })
      .catch(() => {
        // Fallback: straight line
        if (itineraryRef.current) itineraryRef.current.remove();
        itineraryRef.current = L.polyline(routePoints, {
          color: '#4285F4',
          weight: 4,
          opacity: 0.6,
          dashArray: '8, 8',
        }).addTo(mapInstanceRef.current!);
      });

    return () => {
      if (itineraryRef.current) {
        itineraryRef.current.remove();
        itineraryRef.current = null;
      }
    };
  }, [userPosition, selectedBusiness, showItinerary]);

  return (
    <div ref={mapRef} className={`w-full h-full ${className}`} style={{ minHeight: '300px' }} />
  );
}

export { haversineDistance };
