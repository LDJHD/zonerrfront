import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { AnimatePresence } from 'framer-motion';
import { HiOutlineChevronLeft, HiOutlineMapPin, HiOutlineUser, HiOutlinePhone, HiOutlineChatBubbleLeftRight, HiOutlineStar } from 'react-icons/hi2';
import { BsWhatsapp } from 'react-icons/bs';
import { CATEGORY_ICON_MAP, GenericIcon } from '../components/CategoryIcons';

interface Review { id: number; rating: number; comment: string; userFirstName: string; userLastName: string; createdAt: string; }
interface BizImage { id: number; imageUrl: string; sortOrder: number; }
interface Biz { id: number; name: string; description?: string; category: string; latitude: number; longitude: number; locationName: string;
  rating: number; reviewCount: number; userFirstName: string; userLastName: string; userPhone: string; userWhatsapp: string;
  isOnline: boolean; userLastSeen: string; reviews: Review[]; }

function getCatIcon(name: string, className = 'w-8 h-8') {
  const Icon = CATEGORY_ICON_MAP[name];
  return Icon ? <Icon className={className} /> : <GenericIcon className={className} />;
}

function getCatIconSm(name: string, className = 'w-5 h-5') {
  const Icon = CATEGORY_ICON_MAP[name];
  return Icon ? <Icon className={className} /> : <GenericIcon className={className} />;
}

export default function BusinessProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [biz, setBiz] = useState<Biz | null>(null);
  const [images, setImages] = useState<BizImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReview, setShowReview] = useState(false);
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => { fetchBiz(); }, [id]);
  const fetchBiz = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/business/${id}`);
      setBiz(data.business);
      // Fetch images
      try {
        const imgRes = await api.get(`/business/${id}/images`);
        setImages(imgRes.data.images || []);
      } catch { /* no images */ }
    } catch(e) { console.error(e); }
    finally { setLoading(false); }
  };

  const startChat = async () => {
    if (!user) { navigate('/login'); return; }
    try { const { data } = await api.post('/chat/conversations', { otherUserId: (biz as any).userId }); navigate(`/app/chat/${data.conversation.id}`); }
    catch(e) { console.error(e); }
  };

  const submitReview = async () => {
    if (!user) { navigate('/login'); return; }
    setSubmitting(true);
    try { await api.post(`/business/${id}/reviews`, { rating: revRating, comment: revComment }); setShowReview(false); setRevComment(''); setRevRating(5); fetchBiz(); }
    catch(e: any) { alert(e.response?.data?.error || 'Erreur'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="h-full flex items-center justify-center"><div className="spinner" /></div>;
  if (!biz) return <div className="h-full flex items-center justify-center"><p className="text-text-3">Non trouvé</p></div>;

  return (
    <div className="h-full bg-bg overflow-y-auto">
      {/* Back bar */}
      <div className="lg:hidden sticky top-0 z-30 bg-surface border-b border-border h-14 flex items-center px-4 gap-3">
        <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-bg transition-colors">
          <HiOutlineChevronLeft className="w-5 h-5 text-text" />
        </button>
        <h1 className="text-[15px] font-medium text-text truncate">{biz.name}</h1>
      </div>

      {/* Cover / Images gallery */}
      {images.length > 0 ? (
        <div className="relative">
          <div className="flex overflow-x-auto gap-1 scrollbar-none">
            {images.map((img) => (
              <button key={img.id} onClick={() => setSelectedImage(img.imageUrl)}
                className="shrink-0 w-full h-48 sm:h-64">
                <img src={img.imageUrl} alt={biz.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="h-40 sm:h-52 bg-bg-2 relative flex items-center justify-center">
          <div className="text-text-3/30">
            {getCatIcon(biz.category, 'w-16 h-16')}
          </div>
        </div>
      )}

      {/* Image lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt={biz.name} className="max-w-full max-h-full object-contain rounded-lg" />
          <button className="absolute top-4 right-4 text-white text-3xl leading-none">×</button>
        </div>
      )}

      {/* Profile info */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-8">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-bg-2 border-4 border-surface shrink-0 mx-auto sm:mx-0 flex items-center justify-center text-text-3/40">
              {getCatIconSm(biz.category, 'w-8 h-8')}
            </div>
            <div className="flex-1 text-center sm:text-left pb-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-text">{biz.name}</h1>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-1.5">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${biz.isOnline ? 'bg-emerald' : 'bg-text-3/30'}`} />
                  <span className="text-sm text-text-3">{biz.isOnline ? 'En ligne' : 'Hors ligne'}</span>
                </div>
                <span className="text-text-3">·</span>
                <div className="flex items-center gap-1">
                  <HiOutlineStar className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-medium text-text">{biz.rating}</span>
                  <span className="text-sm text-text-3">({biz.reviewCount})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[680px] mx-auto px-4 sm:px-6 py-5 space-y-4">
        {/* About */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <h3 className="text-sm font-bold text-text mb-2">À propos</h3>
          {biz.description && <p className="text-sm text-text-2 leading-relaxed mb-3">{biz.description}</p>}
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <HiOutlineMapPin className="w-4 h-4 text-text-3 shrink-0" />
              <span className="text-sm text-text-2">{biz.locationName || 'Non renseigné'}</span>
            </div>
            <div className="flex items-center gap-3">
              <HiOutlineUser className="w-4 h-4 text-text-3 shrink-0" />
              <span className="text-sm text-text-2">{biz.userFirstName} {biz.userLastName}</span>
            </div>
          </div>
        </div>

        {/* Map */}
        {biz.latitude && biz.longitude && (
          <div className="bg-surface border border-border rounded-xl overflow-hidden">
            <iframe title="map" width="100%" height="200" style={{ border: 0 }} loading="lazy"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${biz.longitude-0.015}%2C${biz.latitude-0.015}%2C${biz.longitude+0.015}%2C${biz.latitude+0.015}&layer=mapnik&marker=${biz.latitude}%2C${biz.longitude}`} />
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-3">
          {biz.userPhone && (
            <a href={`tel:${biz.userPhone}`}
              className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-bg transition-colors">
              <div className="w-11 h-11 bg-bg-2 rounded-xl flex items-center justify-center">
                <HiOutlinePhone className="w-5 h-5 text-emerald" />
              </div>
              <span className="text-xs font-medium text-text">Appeler</span>
            </a>
          )}
          {biz.userWhatsapp && (
            <a href={`https://wa.me/${biz.userWhatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer"
              className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-bg transition-colors">
              <div className="w-11 h-11 bg-bg-2 rounded-xl flex items-center justify-center">
                <BsWhatsapp className="w-5 h-5 text-[#25D366]" />
              </div>
              <span className="text-xs font-medium text-text">WhatsApp</span>
            </a>
          )}
          <button onClick={startChat}
            className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-bg transition-colors">
            <div className="w-11 h-11 bg-bg-2 rounded-xl flex items-center justify-center">
              <HiOutlineChatBubbleLeftRight className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-text">Discuter</span>
          </button>
        </div>

        {/* Reviews */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-text">Avis ({biz.reviewCount})</h3>
            <button onClick={() => user ? setShowReview(!showReview) : navigate('/login')}
              className="px-3 py-1.5 bg-primary-50 text-primary text-xs font-medium rounded-lg hover:bg-primary/10 transition-colors">
              + Avis
            </button>
          </div>

          <AnimatePresence>
            {showReview && (
              <div className="bg-bg rounded-xl p-4 mb-4 border border-border">
                <div className="flex items-center gap-1 mb-2">
                  {[1,2,3,4,5].map(s => <button key={s} onClick={() => setRevRating(s)} className="text-xl">{s <= revRating ? '⭐' : '☆'}</button>)}
                </div>
                <textarea value={revComment} onChange={e => setRevComment(e.target.value)} placeholder="Votre avis..." rows={3}
                  className="w-full px-3 py-2.5 bg-surface border border-border rounded-lg text-sm focus:outline-none focus:border-primary resize-none" />
                <div className="flex gap-2 mt-3">
                  <button onClick={() => setShowReview(false)} className="px-4 py-2 border border-border text-text-2 text-sm rounded-lg hover:bg-bg-2 transition-colors">Annuler</button>
                  <button onClick={submitReview} disabled={submitting}
                    className="flex-1 py-2 bg-primary text-white text-sm font-medium rounded-lg disabled:opacity-50 hover:bg-primary-dark transition-colors">
                    {submitting ? '...' : 'Envoyer'}
                  </button>
                </div>
              </div>
            )}
          </AnimatePresence>

          {biz.reviews?.length > 0 ? (
            <div className="space-y-4">
              {biz.reviews.map(r => (
                <div key={r.id} className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                  <div className="w-9 h-9 rounded-full bg-bg-2 flex items-center justify-center shrink-0">
                    <span className="text-text-2 text-xs font-medium">{r.userFirstName[0]}{r.userLastName[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text">{r.userFirstName} {r.userLastName}</p>
                      <span className="text-xs text-text-3">{new Date(r.createdAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                    <div className="flex gap-0.5 mt-0.5">{[1,2,3,4,5].map(s => <span key={s} className="text-xs">{s <= r.rating ? '⭐' : '☆'}</span>)}</div>
                    {r.comment && <p className="text-sm text-text-2 mt-1 leading-relaxed">{r.comment}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : <p className="text-center text-sm text-text-3 py-6">Aucun avis</p>}
        </div>
      </div>
    </div>
  );
}
