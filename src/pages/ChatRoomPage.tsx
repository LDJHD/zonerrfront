import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { HiOutlineChevronLeft, HiOutlinePaperAirplane } from 'react-icons/hi2';
import { Avatar } from '../components/ui';

interface Msg { id: number; conversationId: number; senderId: number; content: string; isRead: boolean; createdAt: string; }

export default function ChatRoomPage() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { socket } = useSocket();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [otherUser, setOtherUser] = useState<any>(null);
  const [typing, setTyping] = useState(false);
  const [online, setOnline] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scroll = useCallback(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), []);

  useEffect(() => { load(); }, [conversationId]);
  useEffect(() => { scroll(); }, [msgs, scroll]);

  useEffect(() => {
    if (!socket || !conversationId) return;
    socket.emit('conversation:join', +conversationId);

    const onNew = (m: Msg) => { if (m.conversationId === +conversationId) setMsgs(p => p.some(x => x.id === m.id) ? p : [...p, m]); };
    const onType = (d: { userId: number; conversationId: number }) => { if (d.conversationId === +conversationId && d.userId !== user?.id) setTyping(true); };
    const onStop = (d: { userId: number; conversationId: number }) => { if (d.conversationId === +conversationId && d.userId !== user?.id) setTyping(false); };
    const onOnline = (d: { userId: number; isOnline: boolean }) => { if (otherUser && d.userId === otherUser.id) setOnline(d.isOnline); };
    const onRead = (d: { conversationId: number }) => { if (d.conversationId === +conversationId) setMsgs(p => p.map(m => m.senderId === user?.id ? { ...m, isRead: true } : m)); };

    socket.on('message:new', onNew);
    socket.on('typing:start', onType);
    socket.on('typing:stop', onStop);
    socket.on('user:online', onOnline);
    socket.on('message:read:ack', onRead);

    return () => {
      socket.emit('conversation:leave', +conversationId);
      socket.off('message:new', onNew);
      socket.off('typing:start', onType);
      socket.off('typing:stop', onStop);
      socket.off('user:online', onOnline);
      socket.off('message:read:ack', onRead);
    };
  }, [socket, conversationId, user, otherUser]);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/chat/conversations/${conversationId as string}/messages`);
      setMsgs(data.messages);
      const cr = await api.get('/chat/conversations');
      const c = cr.data.conversations.find((x: any) => x.id === +(conversationId as string));
      if (c) { setOtherUser(c.otherUser); setOnline(c.otherUser.isOnline); }
      if (socket) socket.emit('message:read', +(conversationId as string));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const send = async () => {
    if (!input.trim() || sending) return;
    const text = input.trim(); setInput(''); setSending(true);
    if (socket) socket.emit('message:send', { conversationId: +conversationId!, content: text });
    else { try { await api.post('/chat/messages', { conversationId: +(conversationId as string), content: text }); load(); } catch(e) { console.error(e); } }
    setSending(false); inputRef.current?.focus();
  };

  const handleTyping = () => { if (socket && conversationId) { socket.emit('typing:start', +conversationId); setTimeout(() => socket.emit('typing:stop', +conversationId), 2000); } };

  if (loading) return <div className="h-full flex items-center justify-center bg-bg"><div className="spinner" /></div>;

  return (
    <div className="h-full flex flex-col bg-[#ECE5DD]">
      {/* Header */}
      <div className="bg-surface border-b border-border px-4 py-2.5 flex items-center gap-3">
        <button onClick={() => navigate('/app/chat')} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-bg transition-colors">
          <HiOutlineChevronLeft className="w-5 h-5 text-text" />
        </button>
        <Avatar firstName={otherUser?.firstName || ''} lastName={otherUser?.lastName || ''} size="sm" online={online} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-text truncate">{otherUser?.firstName} {otherUser?.lastName}</p>
          <p className="text-[11px] text-text-3">
            {typing ? 'écrit...' : online ? 'En ligne' : 'Hors ligne'}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 scrollbar-none">
        {msgs.map(m => {
          const mine = m.senderId === user?.id;
          return (
            <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
              <div className="max-w-[80%]">
                <div className={`px-3 py-2 text-[14px] leading-relaxed ${
                  mine
                    ? 'bg-[#DCF8C6] text-text rounded-lg rounded-br-sm'
                    : 'bg-surface text-text rounded-lg rounded-bl-sm border border-border/50'
                }`}>
                  {m.content}
                </div>
                <div className={`flex items-center gap-1 mt-0.5 ${mine ? 'justify-end' : ''}`}>
                  <span className="text-[10px] text-text-3">{new Date(m.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
                  {mine && <span className="text-[10px] text-text-3">{m.isRead ? '✓✓' : '✓'}</span>}
                </div>
              </div>
            </div>
          );
        })}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-surface border border-border/50 px-3 py-2 rounded-lg rounded-bl-sm">
              <div className="flex items-center gap-1">
                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 bg-text-3 rounded-full" />
                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.15 }} className="w-1.5 h-1.5 bg-text-3 rounded-full" />
                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.3 }} className="w-1.5 h-1.5 bg-text-3 rounded-full" />
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="bg-surface border-t border-border px-3 py-2.5 safe-bottom">
        <div className="flex items-center gap-2 max-w-[680px] mx-auto">
          <input ref={inputRef} type="text" value={input}
            onChange={e => { setInput(e.target.value); handleTyping(); }}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Écrire un message..."
            className="flex-1 px-4 py-2.5 bg-bg border border-border rounded-full text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-text-3" />
          <button onClick={send} disabled={!input.trim() || sending}
            className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shrink-0 disabled:opacity-30 hover:bg-primary-dark transition-colors">
            <HiOutlinePaperAirplane className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
