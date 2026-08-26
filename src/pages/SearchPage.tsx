import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useLocation as useLocCtx } from '../contexts/LocationContext';
import api from '../services/api';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { CATEGORY_ICON_MAP, GenericIcon } from '../components/CategoryIcons';

interface Biz {
  id: number; name: string; description?: string; category: string;
  latitude: number; longitude: number; locationName?: string;
  rating: number; reviewCount?: number; distance?: number;
  userFirstName?: string; userLastName?: string; isOnline?: boolean;
}

const CAT_NAMES = [
  'all', 'Plombier','Électricien','Menuisier','Peintre','Jardinier','Coiffeur','Mécanicien','Cuisinier','Coursier','Sécurité',
  'Photographe','Vidéaste','Développeur Web','Graphisme','Comptable','Banque','Transport','Dépanneur',
  'Esthéticienne','Couturier','Restaurant','Bar','Fast Food','Hôpital','Clinique','Commerce','ONG',
  'Appartement','Serrurier','Vendeur de divers',
];
const CAT_LABELS: Record<string, string> = { all: 'Tout' };

function getCatIcon(name: string, className = 'w-4 h-4') {
  const Icon = CATEGORY_ICON_MAP[name];
  return Icon ? <Icon className={className} /> : <GenericIcon className={className} />;
}

export default function SearchPage() {
  const navigate = useNavigate();
  const [sp, setSp] = useSearchParams();
  const { latitude, longitude } = useLocCtx();
  const [biz, setBiz] = useState<Biz[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(sp.get('q') || '');
  const cat = sp.get('category') || 'all';

  // Real-time search with debounce
  useEffect(() => {
    const timer = setTimeout(() => { fetchBiz(); }, 300);
    return () => clearTimeout(timer);
  }, [q, cat, latitude, longitude]);

  const fetchBiz = async () => {
    setLoading(true);
    try {
      const p: any = {};
      if (cat !== 'all') p.category = cat;
      if (q) p.q = q;
      if (latitude && longitude) { p.latitude = latitude; p.longitude = longitude; p.radius = 50; }
      const { data } = await api.get('/business/search', { params: p });
      setBiz(data.businesses);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const setCat = (c: string) => { const p: any = {}; if (c !== 'all') p.category = c; if (q) p.q = q; setSp(p); };

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 space-y-4">
      {/* Search Input */}
      <div className="bg-surface border border-border rounded-xl p-2 flex items-center gap-2">
        <HiOutlineMagnifyingGlass className="ml-3 text-text-3 w-5 h-5 shrink-0" />
        <input type="text" value={q} onChange={e => setQ(e.target.value)}
          placeholder="Rechercher un service, un métier..." className="flex-1 py-2 bg-transparent text-sm focus:outline-none placeholder:text-text-3" />
        {q && (
          <button onClick={() => setQ('')} className="text-text-3 hover:text-text text-sm px-2">×</button>
        )}
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1 -mx-1 px-1">
        {CAT_NAMES.map((name) => (
          <button key={name} onClick={() => setCat(name)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors shrink-0 ${
              cat === name
                ? 'bg-primary text-white'
                : 'bg-surface text-text-2 border border-border hover:border-primary/30'
            }`}>
            {getCatIcon(name, 'w-4 h-4')}
            <span>{CAT_LABELS[name] || name}</span>
          </button>
        ))}
      </div>

      {/* Results */}
      <div>
        <p className="text-sm text-text-3 mb-3 px-1">
          <span className="font-medium text-text">{biz.length}</span> résultat{biz.length !== 1 ? 's' : ''}
        </p>

        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-surface border border-border rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 skeleton rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 skeleton rounded w-2/3" />
                    <div className="h-3 skeleton rounded w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : biz.length === 0 ? (
          <div className="bg-surface border border-border rounded-xl p-10 text-center">
            <HiOutlineMagnifyingGlass className="w-10 h-10 text-text-3 mx-auto mb-2" />
            <p className="text-sm font-medium text-text">Aucun résultat</p>
            <p className="text-xs text-text-3 mt-1">Essayez un autre terme ou catégorie</p>
          </div>
        ) : (
          <div className="space-y-2">
            {biz.map((b) => (
              <button key={b.id} onClick={() => navigate(`/business/${b.id}`)}
                className="w-full bg-surface border border-border rounded-xl p-4 text-left hover:shadow-md hover:border-primary/20 transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-lg bg-bg-2 flex items-center justify-center shrink-0 text-text-2">
                    {getCatIcon(b.category, 'w-5 h-5')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text truncate">{b.name}</p>
                      <div className="flex items-center gap-0.5 shrink-0">
                        <span className="text-xs">⭐</span>
                        <span className="text-xs font-medium text-text-2">{b.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-text-3 mt-0.5">{b.category} · {b.locationName?.split(',')[0]}</p>
                    <p className="text-xs text-text-3 mt-1 line-clamp-1">{b.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${b.isOnline ? 'bg-emerald' : 'bg-text-3/30'}`} />
                        <span className="text-[11px] text-text-3">{b.isOnline ? 'En ligne' : 'Hors ligne'}</span>
                      </div>
                      {b.distance != null && (
                        <span className="text-[11px] text-primary font-medium ml-auto">{b.distance} km</span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
