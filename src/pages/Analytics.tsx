import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useHealthStore } from '../store';
import { TrendingUp, Activity, Moon, Droplets } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  Cell, PieChart, Pie
} from 'recharts';

export function Analytics() {
  const { profile, getHealthScore } = useHealthStore();
  const currentScore = getHealthScore();

  // Generate realistic 30-day trend ending at the CURRENT score
  const generateRealisticTrend = () => {
    return Array.from({ length: 30 }).map((_, i) => {
      // Curve that trends towards the current score
      const daysAgo = 30 - i;
      const baseScore = currentScore - (daysAgo * 0.5); 
      // Add slight noise
      const noise = Math.sin(i) * 2;
      return {
        day: i + 1,
        score: Math.max(0, Math.min(100, Math.round(baseScore + noise))),
      };
    });
  };

  const trendData = generateRealisticTrend();

  // Generate dynamic activity based on profile
  const activityDistribution = profile.exercise === 'Active' || profile.exercise === 'Very Active' ? [
    { name: 'Running', value: 45, color: '#3b82f6' },
    { name: 'Weightlifting', value: 30, color: '#8b5cf6' },
    { name: 'Cycling', value: 25, color: '#10b981' },
  ] : profile.exercise === 'Moderate' || profile.exercise === '3-4 times/week' ? [
    { name: 'Walking', value: 50, color: '#3b82f6' },
    { name: 'Yoga', value: 30, color: '#f59e0b' },
    { name: 'Light Cardio', value: 20, color: '#10b981' },
  ] : [
    { name: 'Light Walking', value: 80, color: '#3b82f6' },
    { name: 'Stretching', value: 20, color: '#f59e0b' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  // Derive insights based on actual state
  const sleepInsight = profile.sleepHours >= 7 ? "Your deep sleep ratio is optimal based on your duration." : "Your sleep duration is below the 7-hour optimal target.";
  const sleepVariant = profile.sleepHours >= 7 ? "accent" : "warning";
  const sleepPercentage = Math.min(100, (profile.sleepHours / 8) * 100);

  const hydrationInsight = profile.waterIntake >= 2.5 ? "You are consistently hitting your hydration goals." : "Increase water intake to reach 2.5L daily target.";
  const hydrationVariant = profile.waterIntake >= 2.5 ? "primary" : "warning";
  const hitDays = Math.min(7, Math.round((profile.waterIntake / 3) * 7));

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8 pb-12">
      
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Advanced Analytics</h1>
          <p className="text-slate-500 mt-1">Deep dive into your 30-day health trends based on your real-time metrics.</p>
        </div>
        <div className="flex bg-white/50 backdrop-blur-md p-1 rounded-xl shadow-sm border border-slate-200/50">
          <button className="px-4 py-1.5 rounded-lg text-sm font-medium bg-white shadow-sm text-primary">30 Days</button>
          <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">3 Months</button>
          <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">1 Year</button>
        </div>
      </motion.div>

      {/* Hero Chart: Health Score Trend */}
      <motion.div variants={itemVariants}>
        <Card className="h-[400px] flex flex-col relative overflow-hidden bg-white/80">
          <div className="absolute top-0 right-0 p-6 pointer-events-none">
            <div className="text-right">
              <p className="text-sm text-slate-500 font-medium">Current Score</p>
              <p className="text-4xl font-bold text-primary">{currentScore}</p>
              <p className="text-xs text-green-500 font-bold flex items-center justify-end gap-1"><TrendingUp size={12} /> Live Computed</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Health Score Trajectory</h2>
              <p className="text-sm text-slate-500">Projected trend leading up to your current health state.</p>
            </div>
          </div>
          
          <div className="flex-1 w-full min-h-0 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} tickFormatter={(val) => `Day ${val}`} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[40, 100]} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#2563EB', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Activity Distribution */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <Card hoverEffect="lift" className="h-[350px] flex flex-col">
            <h3 className="font-bold text-slate-800 mb-2">Activity Profile</h3>
            <p className="text-sm text-slate-500 mb-4">Based on: {profile.exercise}</p>
            
            <div className="flex-1 w-full min-h-0 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={activityDistribution}
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {activityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <Activity size={24} className="text-primary mb-1" />
                <span className="font-bold text-slate-800 text-lg">Active</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              {activityDistribution.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Weekly Sleep & Hydration */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          
          <Card hoverEffect="lift" className="h-[160px] flex items-center gap-6 p-6">
            <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
              <Moon size={32} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Sleep Quality Index</h3>
                  <p className="text-sm text-slate-500">{sleepInsight}</p>
                </div>
                <Badge variant={sleepVariant as any}>{profile.sleepHours} hrs/night</Badge>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all duration-1000" style={{ width: `${sleepPercentage}%` }} />
              </div>
            </div>
          </Card>

          <Card hoverEffect="lift" className="h-[160px] flex items-center gap-6 p-6">
            <div className="w-16 h-16 rounded-2xl bg-cyan-100 text-cyan-600 flex items-center justify-center shrink-0">
              <Droplets size={32} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Hydration Consistency</h3>
                  <p className="text-sm text-slate-500">{hydrationInsight}</p>
                </div>
                <Badge variant={hydrationVariant as any}>{profile.waterIntake}L Daily</Badge>
              </div>
              <div className="flex justify-between mt-4">
                {[1, 2, 3, 4, 5, 6, 7].map((day, i) => (
                  <div key={day} className="flex flex-col items-center gap-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${i < hitDays ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20' : 'bg-slate-100 text-slate-400'}`}>
                      {['M','T','W','T','F','S','S'][i]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

        </motion.div>
      </div>
    </motion.div>
  );
}
