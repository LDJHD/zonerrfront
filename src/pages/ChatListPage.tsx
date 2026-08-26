import { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { Avatar } from '../components/ui';

interface Conv { id: number; otherUser: { id: number; firstName: string; lastName: string; isOnline: boolean; lastSeen?: string; }; lastMessage: string; lastMessageAt: string; unreadCount: number; }

export default function ChatListPage() {
  const navigate = useNavigate();
  const [convs, setConvs] = useState<Conv[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetch(); const i = setInterval(fetch, 15000); return () => clearInterval(i); }, []);
  const fetch = async () => { try { const { data } = await api.get('/chat/conversations'); setConvs(data.conversations); } catch(e) { console.error(e); } finally { setLoading(false); } };

  const fmt = (d: string) => {
    if (!d) return '';
    const dt = new Date(d), now = new Date(), diff = now.getTime() - dt.getTime();
    const m = Math.floor(diff / 60000), h = Math.floor(diff / 3600000), day = Math.floor(diff / 86400000);
    if (m < 1) return "À l'instant"; if (m < 60) return `${m}min`;
    if (h < 24) return `${h}h`; if (day < 7) return `${day}j`;
    return dt.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="max-w-[680px] mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-surface border-b border-border px-5 py-4">
        <h1 className="text-xl font-bold text-text">Messages</h1>
        {convs.length > 0 && (
          <p className="text-xs text-text-3 mt-0.5">{convs.length} conversation{convs.length > 1 ? 's' : ''}</p>
        )}
      </div>

      <div className="divide-y divide-border/50">
        {loading ? (
          <div className="p-4 space-y-4">{[1,2,3].map(i => (
            <div key={i} className="flex items-center gap-3.5 animate-pulse px-1 py-2">
              <div className="w-12 h-12 skeleton rounded-full" />
              <div className="flex-1 space-y-2"><div className="h-4 skeleton rounded w-1/3" /><div className="h-3 skeleton rounded w-1/2" /></div>
            </div>
          ))}</div>
        ) : convs.length === 0 ? (
          <div className="py-20 text-center px-6">
            <HiOutlineChatBubbleLeftRight className="w-10 h-10 text-text-3 mx-auto mb-3" />
            <p className="text-base font-medium text-text">Aucune conversation</p>
            <p className="text-sm text-text-3 mt-1">Contactez un prestataire pour démarrer</p>
          </div>
        ) : (
          convs.map(c => (
            <button key={c.id} onClick={() => navigate(`/app/chat/${c.id}`)}
              className="w-full flex items-center gap-3.5 px-5 py-3.5 hover:bg-bg transition-colors text-left">
              <Avatar firstName={c.otherUser.firstName} lastName={c.otherUser.lastName} size="lg" online={c.otherUser.isOnline} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-text truncate">{c.otherUser.firstName} {c.otherUser.lastName}</p>
                  <span className="text-[11px] text-text-3 shrink-0 ml-3">{fmt(c.lastMessageAt)}</span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <p className={`text-xs truncate ${c.unreadCount > 0 ? 'font-medium text-text' : 'text-text-3'}`}>
                    {c.lastMessage || 'Démarrer la conversation...'}
                  </p>
                  {c.unreadCount > 0 && (
                    <span className="shrink-0 ml-2 min-w-[18px] h-[18px] bg-primary text-white text-[10px] font-medium rounded-full flex items-center justify-center px-1">
                      {c.unreadCount > 9 ? '9+' : c.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
