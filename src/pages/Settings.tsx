import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Globe, Eye, Download, Shield, Bell, Trash2, Check } from 'lucide-react';

type Tab = 'accessibility' | 'language' | 'export' | 'privacy';

export function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>('accessibility');
  const [highContrast, setHighContrast] = useState(false);
  const [voiceNav, setVoiceNav] = useState(false);
  const [interfaceSize, setInterfaceSize] = useState('2');
  const [language, setLanguage] = useState('English (US)');
  const [isCleared, setIsCleared] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  const handleClearData = () => {
    localStorage.removeItem('carenova-storage');
    setIsCleared(true);
    setTimeout(() => {
      window.location.href = '/';
    }, 1500);
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-5xl mx-auto space-y-8 pb-12">
      
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Platform Settings</h1>
        <p className="text-slate-500 mt-1">Configure your accessibility, language, and data preferences.</p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Settings Nav */}
        <motion.div variants={itemVariants} className="w-full md:w-64 shrink-0 space-y-2">
          {[
            { id: 'accessibility', icon: Eye, label: 'Accessibility' },
            { id: 'language', icon: Globe, label: 'Language' },
            { id: 'export', icon: Download, label: 'Data Export' },
            { id: 'privacy', icon: Shield, label: 'Privacy & Data' },
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => setActiveTab(item.id as Tab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:bg-white/60 hover:shadow-sm border border-transparent hover:border-slate-200'}`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Content Area */}
        <motion.div variants={itemVariants} className="flex-1">
          <AnimatePresence mode="wait">
            
            {activeTab === 'accessibility' && (
              <motion.div key="accessibility" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <Card className="space-y-6">
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
                    <Eye className="text-primary" /> Accessibility Settings
                  </h2>
                  
                  <div className="space-y-4">
                    <div 
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer"
                      onClick={() => setHighContrast(!highContrast)}
                    >
                      <div>
                        <h3 className="font-bold text-slate-800">High Contrast Mode</h3>
                        <p className="text-sm text-slate-500">Increase visual contrast for better readability.</p>
                      </div>
                      <div className={`w-12 h-6 rounded-full relative transition-colors ${highContrast ? 'bg-primary' : 'bg-slate-300'}`}>
                        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${highContrast ? 'right-0.5' : 'left-0.5'}`}></div>
                      </div>
                    </div>

                    <div 
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer"
                      onClick={() => setVoiceNav(!voiceNav)}
                    >
                      <div>
                        <h3 className="font-bold text-slate-800">Voice Navigation</h3>
                        <p className="text-sm text-slate-500">Enable voice commands (e.g. "Go to Dashboard").</p>
                      </div>
                      <div className={`w-12 h-6 rounded-full relative transition-colors ${voiceNav ? 'bg-primary' : 'bg-slate-300'}`}>
                        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${voiceNav ? 'right-0.5' : 'left-0.5'}`}></div>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <h3 className="font-bold text-slate-800 mb-4">Interface Size</h3>
                      <input 
                        type="range" 
                        className="w-full accent-primary" 
                        min="1" max="3" 
                        value={interfaceSize}
                        onChange={(e) => setInterfaceSize(e.target.value)}
                      />
                      <div className="flex justify-between text-xs text-slate-500 mt-2 font-medium">
                        <span>Compact</span>
                        <span>Standard</span>
                        <span>Large</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'language' && (
              <motion.div key="language" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <Card className="space-y-6">
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
                    <Globe className="text-primary" /> Language Preferences
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {['English (US)', 'Español', 'हिन्दी (Hindi)', 'தமிழ் (Tamil)', 'Français', 'Deutsch', '中文 (Chinese)'].map((lang) => (
                      <button 
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${language === lang ? 'bg-primary/5 border-primary/30 text-primary font-bold shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:border-primary/50'}`}
                      >
                        {lang}
                        {language === lang && <Check size={18} />}
                      </button>
                    ))}
                  </div>
                  <div className="bg-primary/5 p-4 rounded-xl text-sm text-primary flex gap-3">
                    <Bell size={18} className="shrink-0" />
                    <p>Language changes are applied immediately. Translations are simulated in this environment.</p>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'export' && (
              <motion.div key="export" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <Card className="space-y-6">
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
                    <Download className="text-primary" /> Export Data
                  </h2>
                  <p className="text-sm text-slate-600 mb-4">Export your entire medical profile, timelines, and raw sensor data from wearables.</p>
                  
                  <div className="flex gap-4">
                    <Button variant="primary" leftIcon={<Download size={18} />}>Export as PDF</Button>
                    <Button variant="outline" leftIcon={<Download size={18} />}>Export as CSV</Button>
                    <Button variant="outline" leftIcon={<Download size={18} />}>Export as JSON</Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'privacy' && (
              <motion.div key="privacy" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <Card className="space-y-6 border-danger/20">
                  <h2 className="text-xl font-bold text-danger flex items-center gap-2 border-b border-slate-100 pb-4">
                    <Shield className="text-danger" /> Privacy & Local Data
                  </h2>
                  <p className="text-sm text-slate-600 mb-4">
                    CareNova currently stores all data locally in your browser to maintain your privacy. Clearing this data will reset the application to its default state, logging you out and erasing your profile.
                  </p>
                  
                  <div className="bg-danger/5 border border-danger/20 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-danger mb-1">Clear Application Data</h3>
                      <p className="text-xs text-danger/80">This action cannot be undone.</p>
                    </div>
                    <Button 
                      variant="outline" 
                      className="border-danger text-danger hover:bg-danger hover:text-white"
                      leftIcon={<Trash2 size={18} />}
                      onClick={handleClearData}
                      disabled={isCleared}
                      isLoading={isCleared}
                    >
                      {isCleared ? 'Clearing...' : 'Clear All Data'}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>

      </div>
    </motion.div>
  );
}
