import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation as useLocCtx } from '../contexts/LocationContext';
import api from '../services/api';
import { HiOutlineChevronLeft, HiOutlineCheckCircle, HiOutlineXCircle, HiOutlinePencil, HiOutlineEye, HiOutlinePhoto } from 'react-icons/hi2';
import { CATEGORY_ICON_MAP } from '../components/CategoryIcons';
import CategoryPicker from '../components/ui/CategoryPicker';

interface BizData { id: number; name: string; description: string; category: string; latitude: number; longitude: number; locationName: string; isActive: boolean; rating: number; reviewCount: number; isOnline: boolean; reviews: any[]; }
interface BizImage { id: number; imageUrl: string; sortOrder: number; }

const CATS = [
  'Plombier','Électricien','Menuisier','Peintre','Jardinier','Coiffeur','Mécanicien','Cuisinier','Coursier','Sécurité',
  'Photographe','Vidéaste','Développeur Web','Graphisme','Services Informatiques','Comptable','Cabinet Comptable',
  'Microfinance','Banque','Transport','Taxi','Salle de fête','Dépanneur',
  'Esthéticienne','Prothésiste ongulaire','Maquilleuse','Cosméticienne','Vulcanisateur','Couturier','Couturière',
  'École','Université','Police','Hôpital','Clinique','Centre de jeunes',
  'Entreprise privée','Entreprise publique','ONG','Cabinet de soin','Cabinet d\'avocat','Cabinet de vétérinaire','Commerce',
  'Appartement','Résidence','Cave à vin','Restaurant','Bar','Boîte de nuit','Fast Food',
  'Vitrier','Serrurier','Vendeur de pièces','Vendeur de divers',
];

function getCatIcon(name: string, className = 'w-6 h-6') {
  const Icon = CATEGORY_ICON_MAP[name];
  return Icon ? <Icon className={className} /> : '📋';
}

export default function BusinessDashboard() {
  const navigate = useNavigate();
  const { latitude, longitude, locationName } = useLocCtx();
  const [biz, setBiz] = useState<BizData | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [saving, setSaving] = useState(false);
  const [f, setF] = useState({ name: '', description: '', category: 'Plombier' });
  const [cr, setCr] = useState({ name: '', description: '', category: 'Plombier' });
  const [images, setImages] = useState<BizImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { load(); }, []);
  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/business/me');
      setBiz(data.business);
      setF({ name: data.business.name, description: data.business.description || '', category: data.business.category });
      // Load images
      try {
        const imgRes = await api.get('/business/me/images');
        setImages(imgRes.data.images || []);
      } catch { /* no images */ }
    } catch(e: any) { if (e.response?.status === 404) setShowCreate(true); }
    finally { setLoading(false); }
  };

  const uploadImages = async (files: FileList) => {
    if (!files.length) return;
    setUploading(true);
    try {
      const formData = new FormData();
      for (let i = 0; i < Math.min(files.length, 6); i++) {
        formData.append('images', files[i]);
      }
      await api.post('/business/me/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // Reload images
      const imgRes = await api.get('/business/me/images');
      setImages(imgRes.data.images || []);
    } catch(e: any) { alert(e.response?.data?.error || 'Erreur upload'); }
    finally { setUploading(false); if (fileInputRef.current) fileInputRef.current.value = ''; }
  };

  const create = async () => { setSaving(true); try { await api.post('/business', { ...cr, latitude, longitude, locationName }); setShowCreate(false); load(); } catch(e: any) { alert(e.response?.data?.error || 'Erreur'); } finally { setSaving(false); } };
  const update = async () => { setSaving(true); try { const { data } = await api.put('/business/me', { ...f, latitude, longitude, locationName }); setBiz(data.business); setEditing(false); } catch(e: any) { alert(e.response?.data?.error || 'Erreur'); } finally { setSaving(false); } };
  const toggle = async () => { try { const { data } = await api.patch('/business/me/toggle-status'); setBiz(p => p ? { ...p, isActive: data.isActive } : p); } catch(e) { console.error(e); } };

  const inputCls = "w-full px-3 py-2.5 bg-bg border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3";

  if (loading) return <div className="h-full flex items-center justify-center bg-bg"><div className="spinner" /></div>;

  if (showCreate) return (
    <div className="min-h-full bg-bg overflow-auto">
      <div className="h-40 bg-primary relative flex items-center justify-center">
        <div className="text-white/20">
          {getCatIcon(cr.category, 'w-12 h-12')}
        </div>
      </div>
      <div className="max-w-[440px] mx-auto px-4 -mt-6 relative z-10 pb-10">
        <div className="bg-surface rounded-xl border border-border p-5 space-y-4 shadow-sm">
          <h2 className="text-lg font-bold text-text">Créer votre business</h2>
          <input value={cr.name} onChange={e => setCr({...cr, name: e.target.value})} placeholder="Nom de l'entreprise *" className={inputCls} />
          <CategoryPicker value={cr.category} onChange={c => setCr({...cr, category: c})} categories={CATS} label="Catégorie *" />
          <textarea value={cr.description} onChange={e => setCr({...cr, description: e.target.value})} placeholder="Description..." rows={3} className={inputCls + ' resize-none'} />
          {locationName && (
            <div className="p-2.5 bg-emerald-light rounded-lg text-sm text-emerald-700 font-medium">📍 {locationName}</div>
          )}
          <button onClick={create} disabled={saving || !cr.name}
            className="w-full py-3 bg-primary text-white font-medium rounded-lg disabled:opacity-50 hover:bg-primary-dark transition-colors">
            {saving ? '...' : 'Créer mon business'}
          </button>
          <button onClick={() => navigate('/app')} className="w-full py-2 text-sm text-text-3 hover:text-primary transition-colors">Annuler</button>
        </div>
      </div>
    </div>
  );

  if (!biz) return <div className="h-full flex items-center justify-center bg-bg"><p className="text-text-3">Erreur</p></div>;

  return (
    <div className="h-full bg-bg overflow-y-auto">
      {/* Header */}
      <div className="bg-primary pt-5 pb-10 px-5 relative">
        <button onClick={() => navigate(-1)}
          className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center mb-4 hover:bg-white/30 transition-colors">
          <HiOutlineChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-2xl font-bold text-white">{biz.name}</h1>
        <p className="text-white/70 text-sm mt-0.5">{biz.category}</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-full">
            <span className="text-xs">⭐</span><span className="text-white text-xs font-medium">{biz.rating}</span>
            <span className="text-white/50 text-[10px]">({biz.reviewCount})</span>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${biz.isActive ? 'bg-emerald/20 text-white' : 'bg-white/10 text-white/70'}`}>
            {biz.isActive ? 'Actif' : 'Inactif'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[680px] mx-auto px-4 sm:px-6 -mt-6 space-y-4 pb-10">
        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button onClick={toggle}
            className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-bg transition-colors shadow-sm">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${biz.isActive ? 'bg-emerald-light' : 'bg-bg-2'}`}>
              {biz.isActive ? <HiOutlineCheckCircle className="w-5 h-5 text-emerald" /> : <HiOutlineXCircle className="w-5 h-5 text-text-3" />}
            </div>
            <span className="text-xs font-medium text-text-2">{biz.isActive ? 'Désactiver' : 'Activer'}</span>
          </button>
          <button onClick={() => setEditing(!editing)}
            className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-bg transition-colors shadow-sm">
            <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
              <HiOutlinePencil className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-text-2">Modifier</span>
          </button>
          <button onClick={() => navigate(`/business/${biz.id}`)}
            className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-bg transition-colors shadow-sm">
            <div className="w-10 h-10 bg-accent-light rounded-lg flex items-center justify-center">
              <HiOutlineEye className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-xs font-medium text-text-2">Voir profil</span>
          </button>
        </div>

        {/* Edit Form */}
        {editing && (
          <div className="bg-surface border border-primary/20 rounded-xl p-5 space-y-3 shadow-sm">
            <h3 className="font-bold text-text text-sm">Modifier</h3>
            <input value={f.name} onChange={e => setF({...f, name: e.target.value})} className={inputCls} placeholder="Nom" />
            <CategoryPicker value={f.category} onChange={c => setF({...f, category: c})} categories={CATS} label="Catégorie" />
            <textarea value={f.description} onChange={e => setF({...f, description: e.target.value})} rows={3} className={inputCls + ' resize-none'} placeholder="Description" />
            <div className="flex gap-2">
              <button onClick={() => setEditing(false)} className="px-4 py-2 border border-border text-text-2 text-sm rounded-lg hover:bg-bg-2 transition-colors">Annuler</button>
              <button onClick={update} disabled={saving}
                className="flex-1 py-2 bg-primary text-white text-sm font-medium rounded-lg disabled:opacity-50 hover:bg-primary-dark transition-colors">{saving ? '...' : 'Sauvegarder'}</button>
            </div>
          </div>
        )}

        {/* Images */}
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-text">Photos de l'entreprise</h3>
            <label className="px-3 py-1.5 bg-primary-50 text-primary text-xs font-medium rounded-lg hover:bg-primary/10 transition-colors cursor-pointer">
              {uploading ? 'Envoi...' : '+ Ajouter'}
              <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden"
                onChange={(e) => e.target.files && uploadImages(e.target.files)} disabled={uploading} />
            </label>
          </div>
          {images.length > 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {images.map((img) => (
                <div key={img.id} className="relative aspect-square rounded-lg overflow-hidden border border-border">
                  <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <HiOutlinePhoto className="w-8 h-8 text-text-3 mx-auto mb-2" />
              <p className="text-xs text-text-3">Aucune photo. Ajoutez des images pour votre profil.</p>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-text mb-3">Détails</h3>
          <div className="space-y-2">
            {[ ['Nom', biz.name], ['Catégorie', biz.category], ['Localisation', biz.locationName || '—'] ].map(([l, v]) => (
              <div key={l as string} className="flex justify-between items-center py-1">
                <span className="text-sm text-text-3">{l}</span>
                <span className="text-sm font-medium text-text text-right max-w-[60%] truncate">{v}</span>
              </div>
            ))}
          </div>
          {biz.description && <div className="mt-3 p-3 bg-bg rounded-lg text-sm text-text-2">{biz.description}</div>}
        </div>

        {/* Reviews */}
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-text mb-3">Avis récents</h3>
          {biz.reviews?.length > 0 ? (
            <div className="space-y-3">
              {biz.reviews.slice(0, 5).map((r: any) => (
                <div key={r.id} className="flex gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <span className="text-white text-[11px] font-medium">{r.userFirstName[0]}{r.userLastName[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text">{r.userFirstName} {r.userLastName}</p>
                      <span className="text-[11px]">{'⭐'.repeat(r.rating)}</span>
                    </div>
                    {r.comment && <p className="text-xs text-text-2 mt-0.5">{r.comment}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-text-3 text-center py-5">Aucun avis</p>}
        </div>
      </div>
    </div>
  );
}
