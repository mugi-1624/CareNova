import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Check, Trash2, Pill, Droplet, Activity, Calendar, AlertTriangle, Trophy, Brain } from 'lucide-react';
import { useHealthStore } from '../store';
import { cn } from '../lib/utils';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterType = 'all' | 'unread' | 'reminders' | 'alerts';

export function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
  const { notifications, markNotificationRead, deleteNotification } = useHealthStore();
  const [filter, setFilter] = useState<FilterType>('all');

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'reminder': return Pill;
      case 'alert': return AlertTriangle;
      case 'achievement': return Trophy;
      case 'water': return Droplet;
      case 'exercise': return Activity;
      case 'appointment': return Calendar;
      case 'ai': return Brain;
      default: return Bell;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'alert': return 'text-danger bg-danger/10';
      case 'achievement': return 'text-warning bg-warning/10';
      case 'appointment': return 'text-blue-500 bg-blue-500/10';
      case 'water': return 'text-cyan-500 bg-cyan-500/10';
      case 'ai': return 'text-primary bg-primary/10';
      default: return 'text-slate-500 bg-slate-100';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'reminders') return n.type === 'reminder' || n.type === 'water' || n.type === 'exercise';
    if (filter === 'alerts') return n.type === 'alert' || n.type === 'risk';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ opacity: 0, x: 300, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full sm:w-96 h-[calc(100vh-2rem)] m-4 bg-white/90 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary relative">
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full border-2 border-white text-[9px] font-bold text-white flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Notifications</h2>
                  <p className="text-xs text-slate-500">You have {unreadCount} unread messages</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Filters */}
            <div className="px-6 py-4 border-b border-slate-100 flex gap-2 overflow-x-auto custom-scrollbar bg-slate-50/50">
              {[
                { id: 'all', label: 'All' },
                { id: 'unread', label: 'Unread' },
                { id: 'reminders', label: 'Reminders' },
                { id: 'alerts', label: 'Alerts' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id as FilterType)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border",
                    filter === f.id 
                      ? "bg-slate-800 text-white border-slate-800 shadow-md" 
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Notification List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
              <AnimatePresence>
                {filteredNotifications.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500"
                  >
                    <Bell className="mx-auto mb-4 opacity-20" size={48} />
                    <p className="font-medium text-slate-700 mb-1">All caught up!</p>
                    <p className="text-sm">No new notifications in this category.</p>
                  </motion.div>
                ) : (
                  filteredNotifications.map((notification) => {
                    const Icon = getIcon(notification.type);
                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        key={notification.id}
                        className={cn(
                          "p-4 rounded-2xl border transition-all group relative overflow-hidden",
                          notification.read ? "bg-slate-50 border-transparent" : "bg-white border-primary/20 shadow-sm"
                        )}
                      >
                        {!notification.read && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                        )}
                        <div className="flex gap-4">
                          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", getColor(notification.type))}>
                            <Icon size={20} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className={cn("font-bold truncate text-sm", notification.read ? "text-slate-700" : "text-slate-900")}>
                                {notification.title}
                              </h4>
                              <span className="text-[10px] font-medium text-slate-400 shrink-0 mt-0.5 whitespace-nowrap">
                                {new Date(notification.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                              {notification.message}
                            </p>
                            
                            {/* Actions */}
                            <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                              {!notification.read && (
                                <button 
                                  onClick={() => markNotificationRead(notification.id)}
                                  className="flex items-center gap-1 text-[10px] font-medium text-primary hover:text-blue-700 bg-primary/5 hover:bg-primary/10 px-2 py-1 rounded"
                                >
                                  <Check size={12} /> Mark Read
                                </button>
                              )}
                              <button 
                                onClick={() => deleteNotification?.(notification.id)}
                                className="flex items-center gap-1 text-[10px] font-medium text-danger hover:text-red-700 bg-danger/5 hover:bg-danger/10 px-2 py-1 rounded"
                              >
                                <Trash2 size={12} /> Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>
            
            {/* Footer */}
            {notifications.length > 0 && (
              <div className="p-4 border-t border-slate-100 bg-white">
                <button 
                  onClick={() => notifications.forEach(n => { if(!n.read) markNotificationRead(n.id) })}
                  className="w-full py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-colors"
                >
                  Mark all as read
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
