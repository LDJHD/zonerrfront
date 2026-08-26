import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation as useLocCtx } from '../contexts/LocationContext';
import api from '../services/api';
import MapView, { haversineDistance } from '../components/MapView';
import { CATEGORY_ICON_MAP, GenericIcon } from '../components/CategoryIcons';
import { HiOutlineMapPin, HiOutlineMagnifyingGlass, HiOutlineAdjustmentsHorizontal } from 'react-icons/hi2';

interface Biz {
  id: number; name: string; description?: string; category: string;
  latitude: number; longitude: number; locationName?: string;
  rating: number; reviewCount?: number; distance?: number | null;
  userFirstName?: string; userLastName?: string; isOnline?: boolean;
}

function getCatIcon(name: string, className = 'w-5 h-5') {
  const Icon = CATEGORY_ICON_MAP[name];
  return Icon ? <Icon className={className} /> : <GenericIcon className={className} />;
}

const CAT_NAMES = ['Plombier', 'Électricien', 'Menuisier', 'Peintre', 'Jardinier', 'Coiffeur', 'Mécanicien', 'Cuisinier', 'Coursier', 'Sécurité', 'Photographe', 'Vidéaste', 'Développeur Web', 'Graphisme', 'Comptable', 'Banque', 'Transport', 'Dépanneur', 'Esthéticienne', 'Couturier', 'Restaurant', 'Bar', 'Fast Food', 'Hôpital', 'Clinique', 'Commerce', 'ONG', 'Appartement', 'Serrurier', 'Vendeur de divers'];

export default function HomePage() {
  const navigate = useNavigate();
  const { latitude, longitude, permissionGranted, loading: locLoading, requestPermission } = useLocCtx();
  const [biz, setBiz] = useState<Biz[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBiz, setSelectedBiz] = useState<Biz | null>(null);
  const [showItinerary, setShowItinerary] = useState(false);
  const [filterCat, setFilterCat] = useState<string | null>(null);
  const [showMobileList, setShowMobileList] = useState(true);

  const userPos: [number, number] | null = latitude && longitude ? [latitude, longitude] : null;

  useEffect(() => { fetchBiz(); }, [latitude, longitude]);

  const fetchBiz = async () => {
    setLoading(true);
    try {
      const p: any = {};
      if (latitude && longitude) { p.latitude = latitude; p.longitude = longitude; p.radius = 100; }
      const { data } = await api.get('/business/search', { params: p });
      setBiz(data.businesses);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const filteredBiz = useMemo(() => {
    let list = biz;
    if (filterCat) list = list.filter((b) => b.category === filterCat);
    // Recalculate distances if user position available
    if (userPos) {
      list = list.map((b) => ({
        ...b,
        distance: b.latitude && b.longitude
          ? Math.round(haversineDistance(userPos[0], userPos[1], b.latitude, b.longitude) * 10) / 10
          : null,
      }));
      list.sort((a, b) => (a.distance ?? 9999) - (b.distance ?? 9999));
    }
    return list;
  }, [biz, filterCat, userPos]);

  const mapCenter: [number, number] = userPos || [6.3654, 2.4183]; // Default: Cotonou

  const getItineraryInfo = () => {
    if (!userPos || !selectedBiz) return null;
    const dist = haversineDistance(userPos[0], userPos[1], selectedBiz.latitude, selectedBiz.longitude);
    const carTime = Math.round((dist / 30) * 60); // ~30km/h city
    const motoTime = Math.round((dist / 25) * 60); // ~25km/h moto
    const walkTime = Math.round((dist / 5) * 60); // ~5km/h walk
    return { dist: Math.round(dist * 10) / 10, carTime, motoTime, walkTime };
  };

  const itineraryInfo = getItineraryInfo();

  return (
    <div className="h-[calc(100vh-60px)] lg:h-full flex flex-col">
      {/* Location banner */}
      {!permissionGranted && (
        <div className="bg-[#E8F0FE] border-b border-[#D2E3FC] px-4 py-3 flex items-center gap-3 shrink-0">
          <HiOutlineMapPin className="w-5 h-5 text-primary shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text">Activez votre position</p>
            <p className="text-xs text-text-3">Pour trouver les prestataires proches</p>
          </div>
          <button onClick={requestPermission} disabled={locLoading}
            className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg shrink-0">
            {locLoading ? '...' : 'Activer'}
          </button>
        </div>
      )}

      {/* Filter chips */}
      <div className="bg-surface border-b border-border px-3 py-2 flex gap-2 overflow-x-auto scrollbar-none shrink-0">
        <button onClick={() => setFilterCat(null)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            !filterCat ? 'bg-primary text-white' : 'bg-bg text-text-2 border border-border'
          }`}>
          Tout
        </button>
        {CAT_NAMES.map((cat) => (
          <button key={cat} onClick={() => setFilterCat(filterCat === cat ? null : cat)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              filterCat === cat ? 'bg-primary text-white' : 'bg-bg text-text-2 border border-border'
            }`}>
            {getCatIcon(cat, 'w-3.5 h-3.5')}
            {cat}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left panel - List */}
        <div className={`w-full lg:w-[360px] shrink-0 flex flex-col border-r border-border bg-white ${
          showMobileList ? 'flex' : 'hidden lg:flex'
        }`}>
          {/* Search */}
          <div className="p-3 border-b border-border shrink-0">
            <button onClick={() => navigate('/app/search')}
              className="w-full flex items-center gap-2 bg-bg rounded-lg px-3 py-2.5 text-left">
              <HiOutlineMagnifyingGlass className="w-4 h-4 text-text-3 shrink-0" />
              <span className="text-sm text-text-3">Rechercher un service...</span>
            </button>
          </div>

          <div className="px-3 py-2 border-b border-border/50 shrink-0">
            <p className="text-xs text-text-3">
              <span className="font-medium text-text">{filteredBiz.length}</span> prestataire{filteredBiz.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Business list */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-3 space-y-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3 animate-pulse p-2">
                    <div className="w-10 h-10 skeleton rounded-lg shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3.5 skeleton rounded w-2/3" />
                      <div className="h-3 skeleton rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredBiz.length === 0 ? (
              <div className="py-12 text-center px-4">
                <HiOutlineMapPin className="w-8 h-8 text-text-3 mx-auto mb-2" />
                <p className="text-sm font-medium text-text">Aucun prestataire</p>
                <p className="text-xs text-text-3 mt-1">Essayez une autre catégorie</p>
              </div>
            ) : (
              filteredBiz.map((b) => (
                <button
                  key={b.id}
                  onClick={() => { setSelectedBiz(b); setShowMobileList(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-3 text-left border-b border-border/30 transition-colors ${
                    selectedBiz?.id === b.id ? 'bg-primary-50' : 'hover:bg-bg'
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg bg-bg-2 flex items-center justify-center shrink-0 text-text-2">
                    {getCatIcon(b.category, 'w-5 h-5')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-text truncate">{b.name}</p>
                      <span className="text-[11px] text-text-3 shrink-0">⭐{b.rating}</span>
                    </div>
                    <p className="text-[11px] text-text-3 truncate">{b.category} · {b.locationName?.split(',')[0]}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${b.isOnline ? 'bg-emerald' : 'bg-text-3/30'}`} />
                        <span className="text-[10px] text-text-3">{b.isOnline ? 'En ligne' : 'Hors ligne'}</span>
                      </div>
                      {b.distance != null && (
                        <span className="text-[10px] text-primary font-medium">{b.distance} km</span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right panel - Map */}
        <div className="flex-1 relative min-h-[300px] lg:min-h-0">
          {/* Toggle button mobile */}
          <button onClick={() => setShowMobileList(!showMobileList)}
            className="lg:hidden absolute top-3 left-3 z-[1000] bg-surface border border-border rounded-lg px-3 py-2 shadow-md text-sm font-medium flex items-center gap-1.5">
            <HiOutlineAdjustmentsHorizontal className="w-4 h-4" />
            {showMobileList ? 'Carte' : 'Liste'}
          </button>

          <MapView
            businesses={filteredBiz}
            center={mapCenter}
            zoom={userPos ? 14 : 12}
            userPosition={userPos}
            selectedBusiness={selectedBiz}
            showItinerary={showItinerary}
            onBusinessClick={(b) => setSelectedBiz(b)}
          />

          {/* Selected business card */}
          {selectedBiz && (
            <div className="absolute bottom-4 left-4 right-4 lg:left-4 lg:right-auto lg:w-[340px] z-[1000] bg-surface border border-border rounded-xl shadow-lg p-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-lg bg-bg-2 flex items-center justify-center shrink-0 text-text-2">
                  {getCatIcon(selectedBiz.category, 'w-5 h-5')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-text truncate">{selectedBiz.name}</p>
                    <button onClick={() => setSelectedBiz(null)} className="text-text-3 hover:text-text text-lg leading-none ml-2">×</button>
                  </div>
                  <p className="text-[11px] text-text-3">{selectedBiz.category} · ⭐ {selectedBiz.rating}</p>
                  <p className="text-[11px] text-text-3 mt-0.5">{selectedBiz.locationName}</p>

                  {itineraryInfo && (
                    <div className="mt-2 p-2 bg-bg rounded-lg text-[11px] text-text-2">
                      <p className="font-medium">📍 {itineraryInfo.dist} km</p>
                      <div className="flex gap-3 mt-1">
                        <span>🚗 {itineraryInfo.carTime}min</span>
                        <span>🏍️ {itineraryInfo.motoTime}min</span>
                        <span>🚶 {itineraryInfo.walkTime}min</span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 mt-2">
                    {userPos && (
                      <button onClick={() => setShowItinerary(!showItinerary)}
                        className={`flex-1 py-1.5 text-[11px] font-medium rounded-lg transition-colors ${
                          showItinerary ? 'bg-primary text-white' : 'bg-primary-50 text-primary'
                        }`}>
                        🗺️ Itinéraire
                      </button>
                    )}
                    <button onClick={() => navigate(`/business/${selectedBiz.id}`)}
                      className="flex-1 py-1.5 bg-primary text-white text-[11px] font-medium rounded-lg">
                      Voir profil
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
