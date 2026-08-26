import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineEye, HiOutlineEyeSlash, HiOutlineLockClosed } from 'react-icons/hi2';
import api from '../services/api';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!token) {
    return (
      <div className="h-full min-h-0 flex items-center justify-center bg-bg px-4">
        <div className="text-center max-w-[400px]">
          <p className="text-text-3 text-sm mb-4">Lien de réinitialisation invalide ou manquant.</p>
          <button onClick={() => navigate('/forgot-password')}
            className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-xl">
            Demander un nouveau lien
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) { setError('Les mots de passe ne correspondent pas'); return; }
    if (password.length < 6) { setError('Minimum 6 caractères'); return; }
    setLoading(true);
    try {
      await api.post('/auth/reset-password', { token, password });
      setSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erreur');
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
            Nouveau<br />
            <span className="text-white/70">mot de passe.</span>
          </h1>
          <p className="text-white/60 text-base max-w-sm leading-relaxed">
            Choisissez un mot de passe sécurisé pour protéger votre compte ZONERR.
          </p>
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

          {success ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✅</span>
              </div>
              <h2 className="text-2xl font-bold text-text mb-2">Mot de passe réinitialisé !</h2>
              <p className="text-text-3 text-sm mb-6">Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.</p>
              <button onClick={() => navigate('/login')}
                className="w-full py-3 bg-primary text-white font-medium text-sm rounded-xl hover:bg-primary-dark transition-colors">
                Se connecter
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-text">Nouveau mot de passe</h2>
                <p className="text-text-3 text-sm mt-1">Choisissez un mot de passe sécurisé</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-text-2 mb-1.5">Mot de passe</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-3">
                      <HiOutlineLockClosed className="w-5 h-5" />
                    </span>
                    <input type={showPwd ? 'text' : 'password'} value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••" required minLength={6}
                      className="w-full pl-11 pr-11 py-3 bg-bg border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3" />
                    <button type="button" onClick={() => setShowPwd(!showPwd)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-3 hover:text-text-2 transition-colors p-1">
                      {showPwd ? <HiOutlineEyeSlash className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-2 mb-1.5">Confirmer</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-3">
                      <HiOutlineLockClosed className="w-5 h-5" />
                    </span>
                    <input type={showConfirm ? 'text' : 'password'} value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      placeholder="••••••••" required minLength={6}
                      className="w-full pl-11 pr-11 py-3 bg-bg border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3" />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-3 hover:text-text-2 transition-colors p-1">
                      {showConfirm ? <HiOutlineEyeSlash className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full py-3 bg-primary text-white font-medium text-sm rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                  {loading && <div className="spinner-white" />}
                  {loading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
                </button>
              </form>

              <button onClick={() => navigate('/login')}
                className="w-full mt-4 py-2.5 text-sm text-text-3 hover:text-primary transition-colors text-center">
                Retour à la connexion
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
