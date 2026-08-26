import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineEnvelope, HiOutlineArrowLeft } from 'react-icons/hi2';
import api from '../services/api';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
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
            Mot de passe<br />
            <span className="text-white/70">oublié ?</span>
          </h1>
          <p className="text-white/60 text-base max-w-sm leading-relaxed">
            Pas de panique ! Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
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
                <span className="text-3xl">📧</span>
              </div>
              <h2 className="text-2xl font-bold text-text mb-2">Email envoyé !</h2>
              <p className="text-text-3 text-sm mb-6 leading-relaxed">
                Si un compte existe avec l'email <strong className="text-text">{email}</strong>, vous recevrez un lien de réinitialisation.
              </p>
              <button onClick={() => navigate('/login')}
                className="w-full py-3 bg-primary text-white font-medium text-sm rounded-xl hover:bg-primary-dark transition-colors">
                Retour à la connexion
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-text">Mot de passe oublié</h2>
                <p className="text-text-3 text-sm mt-1">Entrez votre email pour recevoir un lien de réinitialisation</p>
              </div>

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

                <button type="submit" disabled={loading}
                  className="w-full py-3 bg-primary text-white font-medium text-sm rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                  {loading && <div className="spinner-white" />}
                  {loading ? 'Envoi...' : 'Envoyer le lien'}
                </button>
              </form>

              <button onClick={() => navigate('/login')}
                className="w-full mt-4 py-2.5 text-sm text-text-3 hover:text-primary transition-colors flex items-center justify-center gap-2">
                <HiOutlineArrowLeft className="w-4 h-4" /> Retour à la connexion
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
