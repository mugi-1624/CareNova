import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User } from 'lucide-react';
import { useHealthStore } from '../store';
import { cn } from '../lib/utils';

export function AIAssistant() {
  const { profile } = useHealthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const [chats, setChats] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: `Hi ${profile.name}! I'm your CareNova Health Assistant. How can I help you today?` }
  ]);
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats, isOpen, isTyping]);

  const handleSend = () => {
    if (!message.trim()) return;
    
    setChats(prev => [...prev, { role: 'user', text: message }]);
    setMessage('');
    setIsTyping(true);

    // Mock AI Response Logic
    setTimeout(() => {
      setIsTyping(false);
      const lowerMsg = message.toLowerCase();
      let response = "I'm analyzing your health profile to give you the best advice. Please consult your doctor for medical decisions.";
      
      if (lowerMsg.includes('water') || lowerMsg.includes('hydrate')) {
        response = `Based on your profile, you should aim for at least 3 liters of water today. You've been doing great with your ${profile.waterIntake}L average!`;
      } else if (lowerMsg.includes('sleep')) {
        response = `You're currently averaging ${profile.sleepHours} hours of sleep. Try to hit 8 hours tonight to improve your recovery and reduce stress.`;
      } else if (lowerMsg.includes('diet') || lowerMsg.includes('eat')) {
        response = "A balanced diet rich in leafy greens and lean proteins is recommended. Keep your processed food intake low.";
      }

      setChats(prev => [...prev, { role: 'ai', text: response }]);
    }, 1500);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9, transition: { duration: 0.2 } }}
            className="fixed bottom-24 right-8 w-96 max-w-[calc(100vw-4rem)] h-[500px] max-h-[calc(100vh-8rem)] bg-white/80 backdrop-blur-2xl border border-white/60 shadow-2xl rounded-3xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary to-blue-600 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold">Nova AI</h3>
                  <p className="text-xs text-white/80 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-50/50">
              {chats.map((chat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("flex max-w-[85%] gap-2", chat.role === 'user' ? "ml-auto flex-row-reverse" : "")}
                >
                  <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0", chat.role === 'ai' ? "bg-primary/10 text-primary" : "bg-slate-200 text-slate-600")}>
                    {chat.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={cn("p-3 rounded-2xl text-sm shadow-sm", chat.role === 'user' ? "bg-primary text-white rounded-tr-sm" : "bg-white border border-slate-100 text-slate-700 rounded-tl-sm")}>
                    {chat.text}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Bot size={16} />
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-slate-100 rounded-tl-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce animation-delay-200"></span>
                    <span className="w-1.5 h-1.5 bg-primary/80 rounded-full animate-bounce animation-delay-400"></span>
                  </div>
                </motion.div>
              )}
              <div ref={endOfMessagesRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-slate-100">
              <div className="flex gap-2 mb-2 overflow-x-auto custom-scrollbar pb-1">
                {['How is my sleep?', 'Drink water reminder', 'Analyze diet'].map(suggestion => (
                  <button 
                    key={suggestion}
                    onClick={() => setMessage(suggestion)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask me anything..." 
                  className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                />
                <button 
                  type="submit"
                  disabled={!message.trim() || isTyping}
                  className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Send size={18} className="ml-1" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-primary to-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center z-50 border-2 border-white/20"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Bot size={24} />
            </motion.div>
          )}
        </AnimatePresence>
        
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-accent border-2 border-white"></span>
          </span>
        )}
      </motion.button>
    </>
  );
}
