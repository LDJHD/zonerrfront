import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineChevronRight, HiOutlineUser, HiOutlineBuildingOffice2, HiOutlineEye, HiOutlineEyeSlash, HiOutlineGlobeAlt } from 'react-icons/hi2';
import { COUNTRIES, type Country } from '../data/countries';

type PickerTarget = 'country' | 'phone' | 'whatsapp';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'CLIENT' | 'BUSINESS'>('CLIENT');
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', phone: '', whatsapp: '', password: '', confirm: '' });

  // Three independent country selections
  const [businessCountry, setBusinessCountry] = useState<Country>(COUNTRIES[0]); // Bénin
  const [phoneCountry, setPhoneCountry] = useState<Country>(COUNTRIES[0]);
  const [whatsappCountry, setWhatsappCountry] = useState<Country>(COUNTRIES[0]);

  // Country picker state
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<PickerTarget>('country');
  const [countrySearch, setCountrySearch] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const u = (k: string, v: string) => setF(p => ({ ...p, [k]: v }));

  const openPicker = (target: PickerTarget) => {
    setPickerTarget(target);
    setCountrySearch('');
    setShowCountryPicker(true);
  };

  const selectCountry = (c: Country) => {
    switch (pickerTarget) {
      case 'country': setBusinessCountry(c); break;
      case 'phone': setPhoneCountry(c); break;
      case 'whatsapp': setWhatsappCountry(c); break;
    }
    setShowCountryPicker(false);
    setCountrySearch('');
  };

  const getActiveCountry = () => {
    switch (pickerTarget) {
      case 'country': return businessCountry;
      case 'phone': return phoneCountry;
      case 'whatsapp': return whatsappCountry;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (f.password !== f.confirm) { setError('Les mots de passe ne correspondent pas'); return; }
    if (f.password.length < 6) { setError('Minimum 6 caractères'); return; }
    setLoading(true);
    try {
      await register({
        firstName: f.firstName, lastName: f.lastName, email: f.email,
        phone: f.phone ? `${phoneCountry.dialCode}${f.phone.replace(/\s/g, '')}` : undefined,
        whatsapp: f.whatsapp ? `${whatsappCountry.dialCode}${f.whatsapp.replace(/\s/g, '')}` : undefined,
        country: businessCountry.code,
        password: f.password, role,
      });
      navigate('/app');
    } catch (err: any) { setError(err.response?.data?.error || 'Erreur'); }
    finally { setLoading(false); }
  };

  const filteredCountries = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
    c.dialCode.includes(countrySearch) ||
    c.code.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const inputCls = "w-full px-4 py-3 bg-bg border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3";

  const pickerTitle: Record<PickerTarget, string> = {
    country: 'Pays de résidence',
    phone: 'Indicatif du téléphone',
    whatsapp: 'Indicatif WhatsApp',
  };

  return (
    <div className="h-full min-h-0 flex flex-col lg:flex-row bg-white overflow-y-auto">
      {/* Left branding (desktop) */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#4285F4] flex-col justify-center px-16 xl:px-20">
        <div className="flex items-center gap-3 mb-8">
          <img src="/logo.png" alt="ZONERR" className="w-12 h-12 rounded-xl object-cover" />
          <span className="text-white text-3xl font-bold tracking-tight">ZONERR</span>
        </div>
        <h1 className="text-white text-[2.8rem] font-bold leading-[1.1] mb-4">
          Rejoignez<br />des milliers<br />
          <span className="text-white/70">de professionnels.</span>
        </h1>
        <p className="text-white/60 text-base max-w-sm leading-relaxed">
          {role === 'CLIENT'
            ? 'Créez votre compte et accédez instantanément aux meilleurs prestataires de votre quartier.'
            : 'Enregistrez votre activité, gérez vos clients et développez votre business avec ZONERR.'}
        </p>
      </div>

      {/* Right - Form */}
      <div className="flex-1 min-h-0 lg:flex lg:items-center lg:justify-center">
        <div className="w-full max-w-[440px] mx-auto px-5 py-10 lg:px-0 lg:py-0">
          {/* Mobile logo */}
          <div className="lg:hidden flex flex-col items-center gap-3 mb-8">
            <img src="/logo.png" alt="ZONERR" className="w-16 h-16 rounded-2xl object-cover shadow-lg" />
            <span className="text-3xl font-bold text-text">ZONERR</span>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                  step >= s ? 'bg-primary text-white' : 'bg-bg-2 text-text-3 border border-border'}`}>
                  {step > s ? '✓' : s}
                </div>
                {s < 2 && <div className={`w-10 h-0.5 rounded-full transition-all ${step > 1 ? 'bg-primary' : 'bg-border'}`} />}
              </div>
            ))}
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mb-5 p-3.5 bg-rose-light rounded-xl text-rose text-sm font-medium">
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div key="step1" initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 15 }}>
                <h2 className="text-2xl font-bold text-text mb-1">Créez votre compte</h2>
                <p className="text-text-3 text-sm mb-6">Choisissez votre type de compte</p>

                <div className="space-y-3">
                  {[
                    { r: 'CLIENT' as const, icon: <HiOutlineUser className="w-6 h-6" />, title: 'Je suis client', desc: 'Rechercher des services près de chez moi', color: 'bg-primary' },
                    { r: 'BUSINESS' as const, icon: <HiOutlineBuildingOffice2 className="w-6 h-6" />, title: "J'ai une activité", desc: 'Enregistrer mon entreprise et trouver des clients', color: 'bg-emerald' },
                  ].map(({ r: roleVal, icon, title, desc, color }) => (
                    <button key={roleVal}
                      onClick={() => { setRole(roleVal); setStep(2); }}
                      className="w-full p-4 bg-bg rounded-xl border border-border hover:border-primary/30 transition-colors text-left group">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white`}>
                          {icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-text">{title}</p>
                          <p className="text-xs text-text-3 mt-0.5">{desc}</p>
                        </div>
                        <HiOutlineChevronRight className="text-text-3 group-hover:text-primary transition-colors w-5 h-5" />
                      </div>
                    </button>
                  ))}
                </div>

                <p className="text-center text-sm text-text-3 mt-6">
                  Déjà un compte ? <button onClick={() => navigate('/login')} className="text-primary font-medium hover:underline">Se connecter</button>
                </p>
              </motion.div>
            ) : (
              <motion.form key="step2" initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -15 }}
                onSubmit={handleSubmit} className="space-y-3.5">
                <div className="mb-2">
                  <h2 className="text-2xl font-bold text-text">{role === 'CLIENT' ? 'Inscription Client' : 'Inscription Business'}</h2>
                  <p className="text-text-3 text-sm mt-1">Complétez vos informations</p>
                </div>

                {/* Pays de résidence */}
                <div>
                  <label className="block text-xs font-medium text-text-2 mb-1.5">Pays de résidence</label>
                  <button type="button" onClick={() => openPicker('country')}
                    className="w-full flex items-center gap-3 px-4 py-3 bg-bg border border-border rounded-xl text-sm hover:border-primary/30 transition-colors text-left">
                    <span className="text-lg">{businessCountry.flag}</span>
                    <span className="flex-1 text-text">{businessCountry.name}</span>
                    <HiOutlineChevronRight className="w-4 h-4 text-text-3" />
                  </button>
                </div>

                <div className="flex gap-3">
                  <input value={f.firstName} onChange={e => u('firstName', e.target.value)} placeholder="Prénom" required className={inputCls} />
                  <input value={f.lastName} onChange={e => u('lastName', e.target.value)} placeholder="Nom" required className={inputCls} />
                </div>
                <input type="email" value={f.email} onChange={e => u('email', e.target.value)} placeholder="Email" required className={inputCls} />

                {/* Téléphone — indicatif indépendant */}
                <div>
                  <label className="block text-xs font-medium text-text-2 mb-1.5">Téléphone</label>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => openPicker('phone')}
                      className="flex items-center gap-1.5 px-3 bg-bg-2 border border-border rounded-xl text-sm text-text-2 shrink-0 min-w-[80px] justify-center hover:border-primary/30 transition-colors">
                      <span>{phoneCountry.flag}</span>
                      <span className="font-medium">{phoneCountry.dialCode}</span>
                    </button>
                    <input type="tel" value={f.phone} onChange={e => u('phone', e.target.value)}
                      placeholder={phoneCountry.format} className={inputCls + ' flex-1'} />
                  </div>
                </div>

                {/* WhatsApp — indicatif indépendant */}
                <div>
                  <label className="block text-xs font-medium text-text-2 mb-1.5">WhatsApp <span className="text-text-3">(optionnel)</span></label>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => openPicker('whatsapp')}
                      className="flex items-center gap-1.5 px-3 bg-bg-2 border border-border rounded-xl text-sm text-text-2 shrink-0 min-w-[80px] justify-center hover:border-primary/30 transition-colors">
                      <span>{whatsappCountry.flag}</span>
                      <span className="font-medium">{whatsappCountry.dialCode}</span>
                    </button>
                    <input type="tel" value={f.whatsapp} onChange={e => u('whatsapp', e.target.value)}
                      placeholder={whatsappCountry.format} className={inputCls + ' flex-1'} />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-medium text-text-2 mb-1.5">Mot de passe</label>
                  <div className="relative">
                    <input type={showPwd ? 'text' : 'password'} value={f.password}
                      onChange={e => u('password', e.target.value)} placeholder="Min. 6 caractères" required minLength={6}
                      className="w-full px-4 pr-11 py-3 bg-bg border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3" />
                    <button type="button" onClick={() => setShowPwd(!showPwd)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-3 hover:text-text-2 transition-colors p-1">
                      {showPwd ? <HiOutlineEyeSlash className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-2 mb-1.5">Confirmer le mot de passe</label>
                  <div className="relative">
                    <input type={showConfirm ? 'text' : 'password'} value={f.confirm}
                      onChange={e => u('confirm', e.target.value)} placeholder="Confirmer" required
                      className="w-full px-4 pr-11 py-3 bg-bg border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-text-3" />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-3 hover:text-text-2 transition-colors p-1">
                      {showConfirm ? <HiOutlineEyeSlash className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full py-3 bg-emerald text-white font-medium text-sm rounded-xl hover:bg-emerald/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                  {loading && <div className="spinner-white" />}
                  {loading ? 'Création...' : "S'inscrire"}
                </button>

                <button type="button" onClick={() => setStep(1)}
                  className="w-full py-2.5 text-sm text-text-3 hover:text-primary transition-colors">
                  ← Retour
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Country Picker Modal */}
      <AnimatePresence>
        {showCountryPicker && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center"
            onClick={() => setShowCountryPicker(false)}>
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-md bg-surface rounded-t-2xl sm:rounded-2xl max-h-[80vh] flex flex-col"
              onClick={e => e.stopPropagation()}>
              {/* Header */}
              <div className="px-5 pt-5 pb-3 border-b border-border shrink-0">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-text">{pickerTitle[pickerTarget]}</h3>
                  <button onClick={() => setShowCountryPicker(false)} className="text-text-3 hover:text-text text-xl leading-none">×</button>
                </div>
                <div className="flex items-center gap-2 bg-bg rounded-lg px-3 py-2">
                  <HiOutlineGlobeAlt className="w-4 h-4 text-text-3 shrink-0" />
                  <input type="text" value={countrySearch} onChange={e => setCountrySearch(e.target.value)}
                    placeholder="Rechercher un pays..." autoFocus
                    className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-text-3" />
                </div>
              </div>

              {/* Country List */}
              <div className="flex-1 overflow-y-auto">
                {filteredCountries.map(c => (
                  <button key={c.code} type="button"
                    onClick={() => selectCountry(c)}
                    className={`w-full flex items-center gap-3 px-5 py-3.5 hover:bg-bg transition-colors text-left border-b border-border/30 ${
                      getActiveCountry().code === c.code ? 'bg-primary-50' : ''}`}>
                    <span className="text-2xl">{c.flag}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text">{c.name}</p>
                    </div>
                    {pickerTarget !== 'country' && (
                      <span className="text-sm font-medium text-text-3">{c.dialCode}</span>
                    )}
                    {getActiveCountry().code === c.code && <span className="text-primary text-sm">✓</span>}
                  </button>
                ))}
                {filteredCountries.length === 0 && (
                  <div className="py-8 text-center">
                    <p className="text-sm text-text-3">Aucun pays trouvé</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
