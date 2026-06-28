import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Activity, HeartPulse, Clock, Calendar, 
  AlertTriangle, FileText, User, Settings, Menu, Bell,
  Search, Moon, Sun, LineChart, Trophy, Watch, History
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AIAssistant } from '../components/AIAssistant';
import { GlobalSearch } from '../components/GlobalSearch';
import { NotificationCenter } from '../components/NotificationCenter';
import { useHealthStore } from '../store';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/app/dashboard' },
  { icon: Activity, label: 'Symptom Analyzer', path: '/app/symptoms' },
  { icon: HeartPulse, label: 'Health Assessment', path: '/app/assessment' },
  { icon: Clock, label: 'Medication', path: '/app/medication' },
  { icon: Calendar, label: 'Appointments', path: '/app/appointments' },
  { icon: AlertTriangle, label: 'Emergency', path: '/app/emergency' },
  { icon: FileText, label: 'Reports', path: '/app/reports' },
];

const ecosystemItems = [
  { icon: Trophy, label: 'Challenges', path: '/app/challenges' },
  { icon: Watch, label: 'Wearables', path: '/app/wearables' },
  { icon: LineChart, label: 'Analytics', path: '/app/analytics' },
  { icon: Activity, label: 'Prediction', path: '/app/prediction' },
  { icon: History, label: 'Timeline', path: '/app/timeline' },
];

const bottomNavItems = [
  { icon: User, label: 'Profile', path: '/app/profile' },
  { icon: Settings, label: 'Settings', path: '/app/settings' },
];

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const { notifications } = useHealthStore();
  const unreadCount = notifications ? notifications.filter(n => !n.read).length : 0;

  return (
    <div className="flex h-screen overflow-hidden bg-transparent">
      
      {/* Sidebar */}
      <motion.aside
        initial={{ width: 280 }}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="glass-sidebar flex flex-col relative z-20 h-full border-r border-white/20"
      >
        <div className="p-6 flex items-center justify-between h-20 border-b border-white/10">
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center gap-3 font-bold text-xl tracking-tight text-slate-800 whitespace-nowrap"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-lg flex items-center justify-center text-white text-sm shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                  C
                </div>
                Carenova
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-xl hover:bg-white/40 text-slate-500 transition-colors backdrop-blur-md"
          >
            <Menu size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          
          <div className="mb-2 px-3">
            {isSidebarOpen && <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Core Platform</p>}
          </div>
          <div className="space-y-1 mb-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden',
                  isActive 
                    ? 'bg-white/60 text-primary font-medium shadow-sm backdrop-blur-md border border-white/40' 
                    : 'text-slate-500 hover:bg-white/40 hover:text-slate-800 border border-transparent'
                )}
                title={!isSidebarOpen ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={20} className={cn("shrink-0 relative z-10 transition-colors duration-300", isActive ? "text-primary drop-shadow-[0_0_8px_rgba(37,99,235,0.4)]" : "text-slate-400 group-hover:text-primary/70")} />
                    <AnimatePresence>
                      {isSidebarOpen && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="whitespace-nowrap relative z-10"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {isActive && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-blue-400"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="mb-2 px-3">
            {isSidebarOpen && <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Advanced Ecosystem</p>}
          </div>
          <div className="space-y-1">
            {ecosystemItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden',
                  isActive 
                    ? 'bg-white/60 text-accent font-medium shadow-sm backdrop-blur-md border border-white/40' 
                    : 'text-slate-500 hover:bg-white/40 hover:text-slate-800 border border-transparent'
                )}
                title={!isSidebarOpen ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={20} className={cn("shrink-0 relative z-10 transition-colors duration-300", isActive ? "text-accent drop-shadow-[0_0_8px_rgba(139,92,246,0.4)]" : "text-slate-400 group-hover:text-accent/70")} />
                    <AnimatePresence>
                      {isSidebarOpen && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="whitespace-nowrap relative z-10"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {isActive && (
                      <motion.div 
                        layoutId="activeEcosystemTab"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-purple-400"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

        </div>

        <div className="p-4 border-t border-white/10 space-y-1 bg-white/10 backdrop-blur-sm">
          {bottomNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative',
                isActive 
                  ? 'bg-slate-200/50 text-slate-800 font-medium' 
                  : 'text-slate-500 hover:bg-slate-100/50 hover:text-slate-800'
              )}
              title={!isSidebarOpen ? item.label : undefined}
            >
              {({ isActive }) => (
                <>
                  <item.icon size={20} className={cn("shrink-0", isActive ? "text-slate-700" : "text-slate-400 group-hover:text-slate-600")} />
                  <AnimatePresence>
                    {isSidebarOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative z-10 overflow-hidden">
        
        {/* Top Navbar */}
        <header className="glass-nav h-20 px-8 flex items-center justify-between shrink-0">
          
          <div className="w-96 relative group cursor-pointer" onClick={() => setIsSearchOpen(true)}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
            <div className="w-full bg-white/40 backdrop-blur-sm border border-white/60 rounded-full pl-10 pr-4 py-2.5 text-sm outline-none hover:bg-white/80 hover:ring-4 hover:ring-primary/10 transition-all duration-300 shadow-[0_2px_10px_rgb(0,0,0,0.02)] text-slate-400">
              Search patients, reports, settings...
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl hover:bg-white/50 text-slate-500 transition-colors backdrop-blur-sm border border-transparent hover:border-white/40 hover:shadow-sm"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsNotificationsOpen(true)}
              className="p-2 rounded-xl hover:bg-white/50 text-slate-500 transition-colors backdrop-blur-sm border border-transparent hover:border-white/40 hover:shadow-sm relative group"
            >
              <Bell size={20} className="transition-colors duration-300 group-hover:text-slate-700" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-danger"></span>
                </span>
              )}
            </button>
            <div className="h-8 w-px bg-slate-200/50 mx-2" />
            <div className="flex items-center gap-3 cursor-pointer p-1.5 rounded-full hover:bg-white/50 pr-4 transition-all border border-transparent hover:border-white/40 hover:shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" 
                alt="User" 
                className="w-8 h-8 rounded-full object-cover shadow-sm"
              />
              <div className="hidden md:block text-sm">
                <p className="font-medium text-slate-800 leading-tight">Dr. Sarah Connor</p>
                <p className="text-xs text-slate-500">Premium Member</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          <Outlet />
        </div>
        
        {/* Floating AI Assistant */}
        <AIAssistant />
        
        {/* Overlays */}
        <GlobalSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        <NotificationCenter isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />
      </main>

    </div>
  );
}
