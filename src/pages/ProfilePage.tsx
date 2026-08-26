import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLocation as useLocCtx } from '../contexts/LocationContext';
import api from '../services/api';
import { HiOutlineUser, HiOutlineEnvelope, HiOutlinePhone, HiOutlineArrowRightOnRectangle, HiOutlineBuildingOffice2, HiOutlineMapPin, HiOutlineArrowPath, HiOutlineChevronRight, HiOutlineGlobeAlt } from 'react-icons/hi2';
import { BsWhatsapp } from 'react-icons/bs';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const { latitude, longitude, locationName, requestPermission } = useLocCtx();
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState({ firstName: user?.firstName || '', lastName: user?.lastName || '', phone: user?.phone || '', whatsapp: user?.whatsapp || '' });
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try { const { data } = await api.put('/auth/profile', f); updateUser(data.user); setEditing(false); }
    catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  const inputCls = "w-full px-3 py-2.5 bg-bg border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all";

  return (
    <div className="max-w-[680px] mx-auto px-4 py-4 space-y-4 pb-8">
      {/* Header Card */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="h-24 bg-primary relative">
          <div className="absolute inset-0 bg-primary-dark/10" />
        </div>
        <div className="px-5 pb-5 -mt-10 relative z-10">
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center border-4 border-surface mx-auto sm:mx-0">
            <span className="text-white font-bold text-2xl">{user?.firstName?.[0]}{user?.lastName?.[0]}</span>
          </div>
          <div className="mt-3 text-center sm:text-left">
            <h2 className="text-xl font-bold text-text">{user?.firstName} {user?.lastName}</h2>
            <p className="text-sm text-text-3 mt-0.5">{user?.email}</p>
            <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 bg-primary-50 rounded-full">
              <span className={`w-1.5 h-1.5 rounded-full ${user?.role === 'BUSINESS' ? 'bg-emerald' : 'bg-primary'}`} />
              <span className="text-xs font-medium text-primary">{user?.role === 'BUSINESS' ? 'Business' : 'Client'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="bg-surface border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-text">Informations</h3>
          <button onClick={() => editing ? save() : setEditing(true)}
            className="px-3 py-1.5 bg-primary-50 text-primary text-xs font-medium rounded-lg hover:bg-primary/10 transition-colors">
            {editing ? (saving ? '...' : 'Sauvegarder') : 'Modifier'}
          </button>
        </div>

        <div className="space-y-3">
          <InfoRow icon={<HiOutlineUser className="w-4 h-4 text-primary" />}
            label="Nom" edit={editing} value={editing ? (
              <div className="flex flex-col sm:flex-row gap-2"><input value={f.firstName} onChange={e => setF({...f, firstName: e.target.value})} className={inputCls} placeholder="Prénom" /><input value={f.lastName} onChange={e => setF({...f, lastName: e.target.value})} className={inputCls} placeholder="Nom" /></div>
            ) : <span className="text-sm text-text">{user?.firstName} {user?.lastName}</span>} />

          <InfoRow icon={<HiOutlineEnvelope className="w-4 h-4 text-primary" />}
            label="Email" edit={false} value={<span className="text-sm text-text">{user?.email}</span>} />

          <InfoRow icon={<HiOutlinePhone className="w-4 h-4 text-primary" />}
            label="Téléphone" edit={editing} value={editing ? <input value={f.phone} onChange={e => setF({...f, phone: e.target.value})} className={inputCls} placeholder="+221 ..." /> : <span className="text-sm text-text">{user?.phone || '—'}</span>} />

          <InfoRow icon={<BsWhatsapp className="w-4 h-4 text-[#25D366]" />}
            label="WhatsApp" edit={editing} value={editing ? <input value={f.whatsapp} onChange={e => setF({...f, whatsapp: e.target.value})} className={inputCls} placeholder="+221 ..." /> : <span className="text-sm text-text">{user?.whatsapp || '—'}</span>} />

          <InfoRow icon={<HiOutlineGlobeAlt className="w-4 h-4 text-primary" />}
            label="Pays" edit={false} value={<span className="text-sm text-text">{user?.country || '—'}</span>} />
        </div>
      </div>

      {/* Location */}
      <div className="bg-surface border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-text mb-3">Localisation</h3>
        {latitude && longitude ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-2 h-2 rounded-full ${locationName ? 'bg-emerald' : 'bg-text-3/30'}`} />
              <span className="text-sm text-text-2 truncate">{locationName || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`}</span>
            </div>
            <div className="rounded-lg overflow-hidden border border-border">
              <iframe title="loc" width="100%" height="160" style={{ border: 0 }} loading="lazy"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${longitude-0.01}%2C${latitude-0.01}%2C${longitude+0.01}%2C${latitude+0.01}&layer=mapnik&marker=${latitude}%2C${longitude}`} />
            </div>
            <button onClick={requestPermission}
              className="w-full mt-2.5 py-2 border border-border text-text-2 text-sm rounded-lg hover:bg-bg transition-colors flex items-center justify-center gap-2">
              <HiOutlineArrowPath className="w-3.5 h-3.5" /> Actualiser
            </button>
          </div>
        ) : (
          <div className="text-center py-5">
            <p className="text-text-3 text-sm mb-2">Position non définie</p>
            <button onClick={requestPermission}
              className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors inline-flex items-center gap-2">
              <HiOutlineMapPin className="w-4 h-4" /> Activer
            </button>
          </div>
        )}
      </div>

      {/* Business shortcut */}
      {user?.role === 'BUSINESS' && (
        <button onClick={() => navigate('/app/dashboard')}
          className="w-full bg-surface border border-border rounded-xl p-4 flex items-center gap-3 hover:bg-bg transition-colors text-left">
          <div className="w-10 h-10 bg-emerald-light rounded-lg flex items-center justify-center shrink-0">
            <HiOutlineBuildingOffice2 className="w-5 h-5 text-emerald" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-text">Mon Business</p>
            <p className="text-xs text-text-3">Gérer votre profil entreprise</p>
          </div>
          <HiOutlineChevronRight className="w-4 h-4 text-text-3" />
        </button>
      )}

      {/* Logout */}
      <button onClick={async () => { await logout(); navigate('/landing'); }}
        className="w-full bg-surface border border-border rounded-xl p-3.5 flex items-center justify-center gap-2 hover:bg-rose-light transition-colors">
        <HiOutlineArrowRightOnRectangle className="w-4 h-4 text-rose" />
        <span className="text-sm font-medium text-rose">Se déconnecter</span>
      </button>
    </div>
  );
}

function InfoRow({ icon, label, edit: _edit, value }: { icon: React.ReactNode; label: string; edit: boolean; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-1">
      <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">{icon}</div>
      <div className="flex-1 min-w-0 pt-1">
        <p className="text-[11px] font-medium text-text-3 uppercase tracking-wider mb-0.5">{label}</p>
        {value}
      </div>
    </div>
  );
}
