import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { CATEGORY_ICON_MAP, GenericIcon } from '../CategoryIcons';

interface CategoryPickerProps {
  value: string;
  onChange: (category: string) => void;
  categories: string[];
  label?: string;
}

function getCatIcon(name: string, className = 'w-5 h-5') {
  const Icon = CATEGORY_ICON_MAP[name];
  return Icon ? <Icon className={className} /> : <GenericIcon className={className} />;
}

export default function CategoryPicker({ value, onChange, categories, label = 'Catégorie' }: CategoryPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = categories.filter(c =>
    c.toLowerCase().includes(search.toLowerCase())
  );

  // Group by first letter
  const grouped = filtered.reduce<Record<string, string[]>>((acc, cat) => {
    const letter = cat[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(cat);
    return acc;
  }, {});

  return (
    <>
      <label className="block text-xs font-medium text-text-2 mb-1.5">{label}</label>
      <button type="button" onClick={() => { setSearch(''); setOpen(true); }}
        className="w-full flex items-center gap-3 px-4 py-3 bg-bg border border-border rounded-xl text-sm hover:border-primary/30 transition-colors text-left">
        {value ? (
          <>
            <span className="text-text-2">{getCatIcon(value)}</span>
            <span className="flex-1 text-text font-medium">{value}</span>
          </>
        ) : (
          <span className="flex-1 text-text-3">Sélectionner une catégorie</span>
        )}
        <svg className="w-4 h-4 text-text-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center"
            onClick={() => setOpen(false)}>
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-md bg-surface rounded-t-2xl sm:rounded-2xl max-h-[80vh] flex flex-col"
              onClick={e => e.stopPropagation()}>
              {/* Header */}
              <div className="px-5 pt-5 pb-3 border-b border-border shrink-0">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-text">Catégorie</h3>
                  <button onClick={() => setOpen(false)} className="text-text-3 hover:text-text text-xl leading-none">×</button>
                </div>
                <div className="flex items-center gap-2 bg-bg rounded-lg px-3 py-2">
                  <HiOutlineMagnifyingGlass className="w-4 h-4 text-text-3 shrink-0" />
                  <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Rechercher un métier..." autoFocus
                    className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-text-3" />
                </div>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto">
                {Object.entries(grouped).map(([letter, cats]) => (
                  <div key={letter}>
                    <div className="px-5 py-1.5 bg-bg sticky top-0 z-10">
                      <span className="text-[10px] font-bold text-text-3 uppercase">{letter}</span>
                    </div>
                    {cats.map(cat => (
                      <button key={cat} type="button"
                        onClick={() => { onChange(cat); setOpen(false); }}
                        className={`w-full flex items-center gap-3 px-5 py-3 hover:bg-bg transition-colors text-left border-b border-border/30 ${
                          value === cat ? 'bg-primary-50' : ''}`}>
                        <span className="text-text-2">{getCatIcon(cat)}</span>
                        <span className={`flex-1 text-sm ${value === cat ? 'font-medium text-primary' : 'text-text'}`}>{cat}</span>
                        {value === cat && <span className="text-primary text-sm">✓</span>}
                      </button>
                    ))}
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="py-8 text-center">
                    <p className="text-sm text-text-3">Aucune catégorie trouvée</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
