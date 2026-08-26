import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation as useLocCtx } from '../contexts/LocationContext';
import api from '../services/api';
import MapView, { haversineDistance } from '../components/MapView';
import { CATEGORY_ICON_MAP } from '../components/CategoryIcons';
import { HiOutlineMapPin, HiOutlineMagnifyingGlass, HiOutlineListBullet, HiOutlineMap } from 'react-icons/hi2';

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

function GenericIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

export default function MyMapPage() {
  const navigate = useNavigate();
  const { latitude, longitude, permissionGranted, requestPermission, loading: locLoading } = useLocCtx();
  const [biz, setBiz] = useState<Biz[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBiz, setSelectedBiz] = useState<Biz | null>(null);
  const [filterCat, setFilterCat] = useState<string | null>(null);
  const [showList, setShowList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const userPos: [number, number] | null = latitude && longitude ? [latitude, longitude] : null;

  useEffect(() => { fetchBiz(); }, [latitude, longitude]);

  const fetchBiz = async () => {
    setLoading(true);
    try {
      const p: any = {};
      if (latitude && longitude) { p.latitude = latitude; p.longitude = longitude; p.radius = 200; }
      const { data } = await api.get('/business/search', { params: p });
      setBiz(data.businesses);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const filteredBiz = useMemo(() => {
    let list = biz;
    if (filterCat) list = list.filter((b) => b.category === filterCat);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((b) => b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q) || b.locationName?.toLowerCase().includes(q));
    }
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
  }, [biz, filterCat, searchQuery, userPos]);

  const mapCenter: [number, number] = userPos || [6.3654, 2.4183];

  const getItineraryInfo = () => {
    if (!userPos || !selectedBiz) return null;
    const dist = haversineDistance(userPos[0], userPos[1], selectedBiz.latitude, selectedBiz.longitude);
    return {
      dist: Math.round(dist * 10) / 10,
      carTime: Math.round((dist / 30) * 60),
      motoTime: Math.round((dist / 25) * 60),
      walkTime: Math.round((dist / 5) * 60),
    };
  };
  const itineraryInfo = getItineraryInfo();

  const [showItinerary, setShowItinerary] = useState(false);

  const CAT_NAMES = [
    'Plombier','Électricien','Menuisier','Peintre','Jardinier','Coiffeur','Mécanicien','Cuisinier','Coursier','Sécurité',
    'Photographe','Vidéaste','Développeur Web','Graphisme','Services Informatiques','Comptable','Cabinet Comptable',
    'Microfinance','Banque','Transport','Taxi','Salle de fête','Dépanneur',
    'Esthéticienne','Prothésiste ongulaire','Maquilleuse','Cosméticienne','Vulcanisateur','Couturier','Couturière',
    'École','Université','Police','Hôpital','Clinique','Centre de jeunes',
    'Entreprise privée','Entreprise publique','ONG','Cabinet de soin','Cabinet d\'avocat','Cabinet de vétérinaire','Commerce',
    'Appartement','Résidence','Cave à vin','Restaurant','Bar','Boîte de nuit','Fast Food',
    'Vitrier','Serrurier','Vendeur de pièces','Vendeur de divers',
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Location permission */}
      {!permissionGranted && (
        <div className="bg-[#E8F0FE] border-b border-[#D2E3FC] px-4 py-3 flex items-center gap-3 shrink-0">
          <HiOutlineMapPin className="w-5 h-5 text-primary shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text">Activez votre position</p>
            <p className="text-xs text-text-3">Pour vous localiser sur la carte</p>
          </div>
          <button onClick={requestPermission} disabled={locLoading}
            className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg shrink-0">
            {locLoading ? '...' : 'Activer'}
          </button>
        </div>
      )}

      {/* Search + filters */}
      <div className="bg-surface border-b border-border px-3 py-2 shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1 flex items-center gap-2 bg-bg rounded-lg px-3 py-2">
            <HiOutlineMagnifyingGlass className="w-4 h-4 text-text-3 shrink-0" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher sur la carte..." className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-text-3" />
            {searchQuery && <button onClick={() => setSearchQuery('')} className="text-text-3 text-sm">×</button>}
          </div>
          <button onClick={() => setShowList(!showList)}
            className="p-2 bg-bg rounded-lg border border-border hover:bg-bg-2 transition-colors">
            {showList ? <HiOutlineMap className="w-5 h-5 text-text-2" /> : <HiOutlineListBullet className="w-5 h-5 text-text-2" />}
          </button>
        </div>
        <div className="flex gap-1.5 overflow-x-auto scrollbar-none -mx-1 px-1">
          <button onClick={() => setFilterCat(null)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 ${!filterCat ? 'bg-primary text-white' : 'bg-bg text-text-2 border border-border'}`}>
            Tout ({biz.length})
          </button>
          {CAT_NAMES.map((cat) => {
            const count = biz.filter((b) => b.category === cat).length;
            if (count === 0) return null;
            return (
              <button key={cat} onClick={() => setFilterCat(filterCat === cat ? null : cat)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 ${filterCat === cat ? 'bg-primary text-white' : 'bg-bg text-text-2 border border-border'}`}>
                {getCatIcon(cat, 'w-3 h-3')}
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Map */}
        <div className={`flex-1 relative ${showList ? 'hidden lg:block' : 'block'}`}>
          {permissionGranted || userPos ? (
            <MapView
              businesses={filteredBiz}
              center={mapCenter}
              zoom={userPos ? 13 : 12}
              userPosition={userPos}
              selectedBusiness={selectedBiz}
              showItinerary={showItinerary}
              onBusinessClick={(b) => { setSelectedBiz(b); setShowList(false); }}
            />
          ) : (
            <div className="h-full flex items-center justify-center bg-bg">
              <div className="text-center px-6">
                <HiOutlineMapPin className="w-12 h-12 text-text-3 mx-auto mb-3" />
                <p className="text-base font-medium text-text mb-1">Activez votre position</p>
                <p className="text-sm text-text-3 mb-4">Pour voir les entreprises sur la carte</p>
                <button onClick={requestPermission} disabled={locLoading}
                  className="px-6 py-2.5 bg-primary text-white text-sm font-medium rounded-lg">
                  {locLoading ? 'Chargement...' : 'Activer la localisation'}
                </button>
              </div>
            </div>
          )}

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
                  <p className="text-[11px] text-text-3">{selectedBiz.category} · ⭐ {selectedBiz.rating} · {selectedBiz.locationName}</p>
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
                        className={`flex-1 py-1.5 text-[11px] font-medium rounded-lg ${showItinerary ? 'bg-primary text-white' : 'bg-primary-50 text-primary'}`}>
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

        {/* Side list */}
        {showList && (
          <div className="w-full lg:w-[320px] border-l border-border overflow-y-auto bg-white shrink-0">
            {loading ? (
              <div className="p-3 space-y-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3 animate-pulse p-2">
                    <div className="w-10 h-10 skeleton rounded-lg shrink-0" />
                    <div className="flex-1 space-y-2"><div className="h-3.5 skeleton rounded w-2/3" /><div className="h-3 skeleton rounded w-1/3" /></div>
                  </div>
                ))}
              </div>
            ) : filteredBiz.length === 0 ? (
              <div className="py-12 text-center px-4">
                <p className="text-sm font-medium text-text">Aucun résultat</p>
              </div>
            ) : (
              filteredBiz.map((b) => (
                <button key={b.id} onClick={() => { setSelectedBiz(b); setShowList(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-3 text-left border-b border-border/30 transition-colors ${selectedBiz?.id === b.id ? 'bg-primary-50' : 'hover:bg-bg'}`}>
                  <div className="w-10 h-10 rounded-lg bg-bg-2 flex items-center justify-center shrink-0 text-text-2">
                    {getCatIcon(b.category, 'w-5 h-5')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text truncate">{b.name}</p>
                    <p className="text-[11px] text-text-3 truncate">{b.category} · {b.locationName?.split(',')[0]}</p>
                    {b.distance != null && <span className="text-[10px] text-primary font-medium">{b.distance} km</span>}
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
