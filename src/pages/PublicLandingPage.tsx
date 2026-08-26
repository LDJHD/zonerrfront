import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import MapView, { haversineDistance } from '../components/MapView';
import { CATEGORY_ICON_MAP, GenericIcon } from '../components/CategoryIcons';
import { HiOutlineMapPin, HiOutlineMagnifyingGlass, HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';interface Biz { id: number; name: string; description?: string; category: string;
  latitude: number; longitude: number; locationName?: string;
  rating: number; reviewCount?: number;
  userFirstName?: string; userLastName?: string; isOnline?: boolean;
}

function getCatIcon(name: string, className = 'w-5 h-5') {
  const Icon = CATEGORY_ICON_MAP[name];
  return Icon ? <Icon className={className} /> : <GenericIcon className={className} />;
}

const DEFAULT_LAT = 6.3654;
const DEFAULT_LNG = 2.4183;

export default function PublicLandingPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [biz, setBiz] = useState<Biz[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBiz, setSelectedBiz] = useState<Biz | null>(null);
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileList, setShowMobileList] = useState(true);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => { setUserLat(pos.coords.latitude); setUserLng(pos.coords.longitude); },
      () => { setUserLat(DEFAULT_LAT); setUserLng(DEFAULT_LNG); },
      { timeout: 5000 }
    );
  }, []);

  useEffect(() => { if (userLat && userLng) fetchBiz(); }, [userLat, userLng]);

  const fetchBiz = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/business/search', {
        params: { latitude: userLat, longitude: userLng, radius: 200 }
      });
      setBiz(data.businesses);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const filteredBiz = useMemo(() => {
    if (!searchQuery) return biz;
    const q = searchQuery.toLowerCase();
    return biz.filter((b) =>
      b.name.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.locationName?.toLowerCase().includes(q)
    );
  }, [biz, searchQuery]);

  const lat = userLat || DEFAULT_LAT;
  const lng = userLng || DEFAULT_LNG;
  const userPos: [number, number] = [lat, lng];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Top Bar */}
      <header className="bg-surface border-b border-border px-4 h-14 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="ZONERR" className="w-8 h-8 rounded-lg object-cover" />
          <span className="text-lg font-bold text-text">ZONERR</span>
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <button onClick={() => navigate('/app')}
                className="px-3 py-2 text-sm font-medium text-primary hover:bg-primary-50 rounded-lg transition-colors">
                Mon compte
              </button>
              <button onClick={async () => { await logout(); }}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-rose hover:bg-rose-light rounded-lg transition-colors">
                <HiOutlineArrowRightOnRectangle className="w-4 h-4" /> Déconnexion
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')}
                className="px-3 py-2 text-sm font-medium text-primary hover:bg-primary-50 rounded-lg transition-colors">
                Connexion
              </button>
              <button onClick={() => navigate('/register')}
                className="px-3 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors">
                S'inscrire
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left panel */}
        <div className={`w-full lg:w-[380px] shrink-0 flex flex-col border-r border-border bg-white ${
          showMobileList ? 'flex' : 'hidden lg:flex'
        }`}>
          {/* Search */}
          <div className="p-3 border-b border-border shrink-0">
            <div className="flex items-center gap-2 bg-bg rounded-lg px-3 py-2.5">
              <HiOutlineMagnifyingGlass className="w-4 h-4 text-text-3 shrink-0" />
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un métier, une ville..."
                className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-text-3" />
            </div>
          </div>

          <div className="px-3 py-2 border-b border-border/50 shrink-0">
            <p className="text-xs text-text-3">
              <span className="font-medium text-text">{filteredBiz.length}</span> prestataire{filteredBiz.length !== 1 ? 's' : ''} au Bénin
            </p>
          </div>

          {/* Business list */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-3 space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3 animate-pulse">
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
              </div>
            ) : (
              filteredBiz.map((b) => {
                const dist = haversineDistance(lat, lng, b.latitude, b.longitude);
                return (
                  <button key={b.id}
                    onClick={() => { setSelectedBiz(b); setShowMobileList(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-3 text-left border-b border-border/30 transition-colors ${
                      selectedBiz?.id === b.id ? 'bg-primary-50' : 'hover:bg-bg'
                    }`}>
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
                        <div className={`w-1.5 h-1.5 rounded-full ${b.isOnline ? 'bg-emerald' : 'bg-text-3/30'}`} />
                        <span className="text-[10px] text-text-3">{b.isOnline ? 'En ligne' : 'Hors ligne'}</span>
                        <span className="text-[10px] text-primary font-medium ml-auto">{Math.round(dist)} km</span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Bottom CTA */}
          <div className="p-3 border-t border-border bg-bg shrink-0">
            {user ? (
              <button onClick={() => navigate('/app')}
                className="w-full py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors">
                Accéder à mon compte
              </button>
            ) : (
              <button onClick={() => navigate('/register')}
                className="w-full py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors">
                Rejoindre ZONERR
              </button>
            )}
          </div>
        </div>

        {/* Right panel - Map */}
        <div className="flex-1 relative min-h-[300px] lg:min-h-0">
          {/* Toggle button mobile */}
          <button onClick={() => setShowMobileList(!showMobileList)}
            className="lg:hidden absolute top-3 left-3 z-[1000] bg-surface border border-border rounded-lg px-3 py-2 shadow-md text-sm font-medium flex items-center gap-1.5">
            {showMobileList ? '🗺️ Carte' : '📋 Liste'}
          </button>

          <MapView
            businesses={filteredBiz}
            center={userPos}
            zoom={userLat ? 13 : 12}
            userPosition={userPos}
            selectedBusiness={selectedBiz}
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
                  <div className="flex gap-2 mt-3">
                    {user ? (
                      <button onClick={() => navigate(`/business/${selectedBiz.id}`)}
                        className="flex-1 py-2 bg-primary text-white text-[12px] font-medium rounded-lg text-center">
                        Voir le profil
                      </button>
                    ) : (
                      <button onClick={() => navigate('/register')}
                        className="flex-1 py-2 bg-primary text-white text-[12px] font-medium rounded-lg text-center">
                        S'inscrire pour contacter
                      </button>
                    )}
                    <button onClick={() => navigate(`/business/${selectedBiz.id}`)}
                      className="px-3 py-2 bg-bg border border-border text-text-2 text-[12px] font-medium rounded-lg">
                      Voir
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
