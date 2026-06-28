import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Pill, Activity, Calendar, FileText, User, Settings, Lightbulb, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type SearchResult = {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  icon: any;
  path: string;
};

const MOCK_SEARCH_DATA: SearchResult[] = [
  { id: '1', type: 'Medicine', title: 'Aspirin 500mg', subtitle: 'Take after meals', icon: Pill, path: '/app/medication' },
  { id: '2', type: 'Medicine', title: 'Vitamin D3', subtitle: 'Morning supplement', icon: Pill, path: '/app/medication' },
  { id: '3', type: 'Symptom', title: 'Mild Headache', subtitle: 'Logged 2 days ago', icon: Activity, path: '/app/symptoms' },
  { id: '4', type: 'Symptom', title: 'Chest Pain Analysis', subtitle: 'Severe risk level', icon: Activity, path: '/app/symptoms' },
  { id: '5', type: 'Appointment', title: 'Dr. Jane Smith', subtitle: 'Cardiologist - Tomorrow', icon: Calendar, path: '/app/appointments' },
  { id: '6', type: 'Report', title: 'Lipid Profile 2026', subtitle: 'PDF Document', icon: FileText, path: '/app/reports' },
  { id: '7', type: 'Settings', title: 'Notification Preferences', icon: Settings, path: '/app/settings' },
  { id: '8', type: 'Health Tip', title: 'Reduce Sodium Intake', subtitle: 'To lower blood pressure', icon: Lightbulb, path: '/app/assessment' },
  { id: '9', type: 'Challenge', title: 'Hydration Master', subtitle: '3L Water Goal', icon: Trophy, path: '/app/challenges' },
  { id: '10', type: 'Profile', title: 'Edit Medical History', icon: User, path: '/app/profile' },
];

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      setQuery('');
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    
    const lowerQuery = query.toLowerCase();
    const filtered = MOCK_SEARCH_DATA.filter(item => 
      item.title.toLowerCase().includes(lowerQuery) || 
      item.subtitle?.toLowerCase().includes(lowerQuery) ||
      item.type.toLowerCase().includes(lowerQuery)
    );
    setResults(filtered);
  }, [query]);

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="relative w-full max-w-2xl bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/50"
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-4 border-b border-slate-100">
              <Search className="text-slate-400 shrink-0" size={24} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search symptoms, medicines, doctors, reports..."
                className="flex-1 bg-transparent border-none outline-none px-4 text-lg text-slate-800 placeholder-slate-400"
              />
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* Results Area */}
            <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
              {query && results.length === 0 ? (
                <div className="p-12 text-center text-slate-500">
                  <Search className="mx-auto mb-4 opacity-50" size={32} />
                  <p>No results found for "{query}"</p>
                </div>
              ) : query && results.length > 0 ? (
                <div className="p-2 space-y-1">
                  {results.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => handleSelect(result.path)}
                      className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-primary/5 hover:text-primary group transition-all text-left"
                    >
                      <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-primary/10 flex items-center justify-center shrink-0 transition-colors">
                        <result.icon size={20} className="text-slate-500 group-hover:text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-slate-800 group-hover:text-primary truncate">
                          {/* Highlight matching text logic could go here, for simplicity we just render title */}
                          {result.title}
                        </h4>
                        {(result.subtitle || result.type) && (
                          <p className="text-xs text-slate-500 truncate flex items-center gap-2">
                            <span className="font-medium text-slate-400 uppercase tracking-wider text-[10px] bg-slate-100 px-1.5 py-0.5 rounded">
                              {result.type}
                            </span>
                            {result.subtitle}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-6">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Quick Links</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: 'Medicines', icon: Pill, path: '/app/medication' },
                      { label: 'Doctors', icon: Calendar, path: '/app/appointments' },
                      { label: 'Symptoms', icon: Activity, path: '/app/symptoms' },
                      { label: 'Settings', icon: Settings, path: '/app/settings' },
                    ].map(link => (
                      <button 
                        key={link.label}
                        onClick={() => handleSelect(link.path)}
                        className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors text-slate-600 hover:text-primary"
                      >
                        <link.icon size={24} />
                        <span className="text-xs font-medium">{link.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Footer */}
            <div className="px-4 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Use up/down arrows to navigate</span>
              <span className="flex items-center gap-1">Press <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500 font-sans shadow-sm">Esc</kbd> to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
