import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Send, Search, Pin, AlertCircle, Heart, Moon, Apple, Activity, Pill, Droplet } from 'lucide-react';
import { useHealthStore } from '../store';
import { cn } from '../lib/utils';
import { Card } from '../components/ui/Card';

type ChatMessage = {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: string;
};

const SUGGESTED_TOPICS = [
  { icon: Apple, label: 'Nutrition', prompt: 'What should I eat to improve my heart health?' },
  { icon: Activity, label: 'Exercise', prompt: 'Suggest a light workout routine for my activity level.' },
  { icon: Heart, label: 'Mental Wellness', prompt: 'How can I reduce my daily stress levels?' },
  { icon: Pill, label: 'Medication', prompt: 'Explain the potential side effects of my current medications.' },
  { icon: Moon, label: 'Sleep', prompt: 'How can I improve my deep sleep duration?' },
  { icon: Droplet, label: 'Hydration', prompt: 'Am I drinking enough water based on my weight?' },
];

const PINNED_RECS = [
  "Aim for 8 hours of sleep to improve recovery.",
  "Your blood pressure is slightly elevated. Reduce sodium intake.",
  "Maintain your 3L water goal today."
];

export function AIAssistantFullScreen() {
  const { profile, vitals } = useHealthStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: '1', 
      role: 'ai', 
      text: `Hello ${profile.name}! I am Nova, your advanced AI Health Assistant. I have analyzed your latest vitals (Heart Rate: ${vitals.heartRate} BPM, BP: ${vitals.bloodPressureSys}/${vitals.bloodPressureDia}). How can I assist you today?`, 
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;
    
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulated streaming response
    setTimeout(() => {
      setIsTyping(false);
      let responseText = "I am processing your request. As an AI, I combine your profile data with general medical knowledge. Always consult your primary care physician for official diagnoses.";
      
      const lower = text.toLowerCase();
      if (lower.includes('sleep')) {
        responseText = `Based on your profile, you average ${profile.sleepHours} hours. I recommend lowering room temperature and avoiding screens 1 hour before bed to increase deep sleep phases.`;
      } else if (lower.includes('eat') || lower.includes('nutrition')) {
        responseText = `Considering your weight of ${profile.weight}kg and ${profile.exercise} exercise habit, a Mediterranean diet rich in Omega-3s would be highly beneficial.`;
      } else if (lower.includes('water') || lower.includes('hydration')) {
        responseText = `You should aim for ${profile.waterIntake} liters daily. You are doing well, but could increase it slightly on workout days.`;
      }
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: '',
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      };
      
      setMessages(prev => [...prev, aiMsg]);
      
      // Simulate streaming word by word
      const words = responseText.split(' ');
      let currentIndex = 0;
      
      const streamInterval = setInterval(() => {
        if (currentIndex < words.length) {
          setMessages(prev => {
            const newMessages = [...prev];
            const last = newMessages[newMessages.length - 1];
            if (last.role === 'ai') {
              last.text += (currentIndex === 0 ? '' : ' ') + words[currentIndex];
            }
            return newMessages;
          });
          currentIndex++;
        } else {
          clearInterval(streamInterval);
        }
      }, 50);
      
    }, 1500);
  };

  const filteredMessages = messages.filter(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 p-2">
      
      {/* Left Sidebar - History & Pinned */}
      <div className="hidden lg:flex w-80 flex-col gap-6">
        <Card className="flex-1 flex flex-col overflow-hidden border-white/40">
          <div className="p-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
              <Pin size={18} className="text-primary" /> Pinned Insights
            </h3>
            <div className="space-y-3">
              {PINNED_RECS.map((rec, i) => (
                <div key={i} className="text-sm p-3 bg-primary/5 border border-primary/10 rounded-xl text-slate-700 leading-relaxed">
                  {rec}
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-4 flex-1 flex flex-col overflow-hidden">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
              <Search size={18} className="text-slate-400" /> Search History
            </h3>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm outline-none focus:border-primary/50"
              />
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-2">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">Recent Chats</p>
              <div className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 cursor-pointer transition-colors border border-slate-100">
                <p className="text-sm font-medium text-slate-800 truncate">Tips for better sleep</p>
                <p className="text-xs text-slate-500">Yesterday, 10:30 PM</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 cursor-pointer transition-colors border border-slate-100">
                <p className="text-sm font-medium text-slate-800 truncate">Interpreting lipid profile</p>
                <p className="text-xs text-slate-500">Oct 12, 09:15 AM</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Chat Area */}
      <Card className="flex-1 flex flex-col overflow-hidden border-white/40 p-0 shadow-lg relative bg-white/70 backdrop-blur-xl">
        
        {/* Header */}
        <div className="p-6 border-b border-white/20 bg-gradient-to-r from-primary/90 to-blue-600/90 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-inner border border-white/30">
              <Bot size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Nova Intelligence</h2>
              <p className="text-sm text-white/80 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                Connected to secure health network
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-warning/10 border-b border-warning/20 p-3 flex items-start gap-3 text-warning-900 text-sm">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <p><strong>Disclaimer:</strong> Nova AI provides information for educational purposes based on your profile. It is not a substitute for professional medical advice, diagnosis, or treatment.</p>
        </div>

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/30">
          <AnimatePresence>
            {filteredMessages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("flex max-w-[85%] gap-4", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}
              >
                <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border", 
                  msg.role === 'ai' ? "bg-primary/10 text-primary border-primary/20" : "bg-white text-slate-600 border-slate-200"
                )}>
                  {msg.role === 'ai' ? <Bot size={20} /> : <User size={20} />}
                </div>
                
                <div className="flex flex-col gap-1">
                  <div className={cn("px-5 py-4 text-[15px] leading-relaxed shadow-sm border", 
                    msg.role === 'user' 
                      ? "bg-gradient-to-br from-primary to-blue-600 text-white rounded-2xl rounded-tr-sm border-transparent" 
                      : "bg-white text-slate-700 rounded-2xl rounded-tl-sm border-slate-100"
                  )}>
                    {msg.text || <span className="inline-block w-2 h-4 bg-primary/40 animate-pulse rounded-full" />}
                  </div>
                  <span className={cn("text-xs text-slate-400 font-medium", msg.role === 'user' ? "text-right" : "text-left")}>
                    {msg.timestamp}
                  </span>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 max-w-[85%]">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                  <Bot size={20} />
                </div>
                <div className="px-6 py-5 rounded-2xl bg-white border border-slate-100 rounded-tl-sm flex items-center gap-1.5 shadow-sm">
                  <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce animation-delay-200"></span>
                  <span className="w-2 h-2 bg-primary/80 rounded-full animate-bounce animation-delay-400"></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={endOfMessagesRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white/60 backdrop-blur-xl border-t border-white/40">
          {/* Suggested Prompts */}
          <div className="mb-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Suggested Topics</p>
            <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2 snap-x">
              {SUGGESTED_TOPICS.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(topic.prompt)}
                  className="shrink-0 flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl hover:border-primary/50 hover:bg-primary/5 text-sm font-medium text-slate-700 transition-all snap-start"
                >
                  <topic.icon size={16} className="text-primary" />
                  {topic.label}
                </button>
              ))}
            </div>
          </div>
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-3 relative"
          >
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask Nova anything about your health, metrics, or recommendations..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-5 pr-12 py-4 text-[15px] outline-none focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all shadow-inner"
              />
            </div>
            <button 
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="w-14 h-14 bg-gradient-to-br from-primary to-blue-600 text-white rounded-2xl flex items-center justify-center hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50 disabled:hover:shadow-none shrink-0"
            >
              <Send size={20} className="ml-1" />
            </button>
          </form>
        </div>
      </Card>
    </div>
  );
}
