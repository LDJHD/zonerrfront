import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineEye, HiOutlineEyeSlash, HiOutlineEnvelope, HiOutlineLockClosed } from 'react-icons/hi2';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/app');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full min-h-0 flex flex-col lg:flex-row bg-white overflow-y-auto">
      {/* Left - Branding (desktop) */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#4285F4] flex-col justify-center px-16 xl:px-20">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-8">
            <img src="/logo.png" alt="ZONERR" className="w-12 h-12 rounded-xl object-cover" />
            <span className="text-white text-3xl font-bold tracking-tight">ZONERR</span>
          </div>
          <h1 className="text-white text-[2.8rem] font-bold leading-[1.1] mb-4">
            Trouvez le bon<br />prestataire,<br />
            <span className="text-white/70">au bon moment.</span>
          </h1>
          <p className="text-white/60 text-base max-w-sm leading-relaxed">
            Connectez-vous avec les meilleurs artisans et professionnels de services près de chez vous.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['Recherche locale', 'Chat en direct', 'Géolocalisation', 'Avis vérifiés'].map((f) => (
            <span key={f} className="px-3 py-1.5 bg-white/10 rounded-full text-white/70 text-sm">{f}</span>
          ))}
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 min-h-0 lg:flex lg:items-center lg:justify-center">
        <div className="w-full max-w-[400px] mx-auto px-5 py-10 lg:px-0 lg:py-0">
          {/* Mobile logo */}
          <div className="lg:hidden flex flex-col items-center gap-3 mb-8">
            <img src="/logo.png" alt="ZONERR" className="w-16 h-16 rounded-2xl object-cover shadow-lg" />
            <span className="text-3xl font-bold text-text">ZONERR</span>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mb-5 p-3.5 bg-rose-light rounded-xl text-rose text-sm font-medium">
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-text-2 mb-1.5">Email</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-3">
                  <HiOutlineEnvelope className="w-5 h-5" />
                </span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@email.com" required
                  className="w-full pl-11 pr-4 py-3 bg-bg border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-2 mb-1.5">Mot de passe</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-3">
                  <HiOutlineLockClosed className="w-5 h-5" />
                </span>
                <input type={showPwd ? 'text' : 'password'} value={password}
                  onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required
                  className="w-full pl-11 pr-11 py-3 bg-bg border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3" />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-3 hover:text-text-2 transition-colors p-1">
                  {showPwd ? <HiOutlineEyeSlash className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex justify-end mt-1.5">
                <button type="button" onClick={() => navigate('/forgot-password')}
                  className="text-xs text-primary hover:underline font-medium">
                  Mot de passe oublié ?
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 bg-primary text-white font-medium text-sm rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {loading && <div className="spinner-white" />}
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-text-3">ou</span></div>
          </div>

          <button onClick={() => navigate('/register')}
            className="w-full py-3 bg-bg border border-border text-text-2 text-sm font-medium rounded-xl hover:bg-bg-2 transition-colors">
            Créer un nouveau compte
          </button>

          {/* Demo accounts */}
          <div className="mt-6 bg-bg rounded-xl p-4 border border-border/50">
            <p className="text-[10px] font-semibold text-text-3 uppercase tracking-wider text-center mb-3">Comptes de démo</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { e: 'client1@zonerr.com', l: '👤 Amadou' },
                { e: 'client2@zonerr.com', l: '👤 Fatou' },
                { e: 'plombier@zonerr.com', l: '🔧 Moussa' },
                { e: 'coiffeur@zonerr.com', l: '✂️ Aissatou' },
              ].map((d) => (
                <button key={d.e} onClick={() => { setEmail(d.e); setPassword('password123'); }}
                  className="p-2.5 bg-surface rounded-lg border border-border/50 hover:border-primary/30 transition-colors text-left">
                  <p className="text-xs font-medium text-text">{d.l}</p>
                  <p className="text-[10px] text-text-3 mt-0.5 truncate">{d.e}</p>
                </button>
              ))}
            </div>
            <p className="text-center text-[11px] text-text-3 mt-2">MDP: <span className="font-mono">password123</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
