import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useHealthStore } from '../store';
import { Activity, ArrowRight, Brain, CheckCircle2, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

type Timeframe = '30' | '90' | '180' | '365';

export function HealthPrediction() {
  const { profile, getHealthScore, getBMI } = useHealthStore();
  const [timeframe, setTimeframe] = useState<Timeframe>('90');
  
  const baseScore = getHealthScore();
  const baseBMI = getBMI();
  const isHealthyHabits = profile.exercise === 'Active' || profile.exercise === 'Very Active' || profile.smoking === 'Never';

  // Generate projections based on actual current habits
  const projections = useMemo(() => {
    const days = parseInt(timeframe);
    const scoreDelta = isHealthyHabits ? (days / 365) * 15 : -(days / 365) * 20;
    const weightDelta = isHealthyHabits ? -(days / 365) * 5 : (days / 365) * 8; // Change in KG over a year
    
    const projectedScore = Math.max(0, Math.min(100, Math.round(baseScore + scoreDelta)));
    const projectedWeight = Math.round((profile.weight + weightDelta) * 10) / 10;
    
    // Recalculate BMI based on projected weight
    const heightM = profile.height / 100;
    const projectedBMI = heightM > 0 ? Number((projectedWeight / (heightM * heightM)).toFixed(1)) : baseBMI;

    return {
      score: projectedScore,
      scoreChange: projectedScore - baseScore,
      weight: projectedWeight,
      weightChange: weightDelta,
      bmi: projectedBMI,
      heartRisk: isHealthyHabits ? 'Decreasing' : 'Elevated',
      diabetesRisk: projectedBMI > 25 ? 'High' : 'Low',
    };
  }, [timeframe, baseScore, baseBMI, isHealthyHabits, profile.weight, profile.height]);

  const trendData = useMemo(() => {
    const days = parseInt(timeframe);
    return Array.from({ length: 6 }).map((_, i) => {
      const pointDay = Math.round((days / 5) * i);
      const prog = pointDay / days;
      const pointScore = baseScore + (projections.score - baseScore) * prog;
      return {
        day: `Day ${pointDay}`,
        score: Math.round(pointScore),
      };
    });
  }, [timeframe, baseScore, projections.score]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8 pb-12">
      
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">AI Health Prediction</h1>
          <p className="text-slate-500 mt-1">Simulated trajectory based on your current lifestyle and vitals.</p>
        </div>
        <div className="flex bg-white/50 backdrop-blur-md p-1 rounded-xl shadow-sm border border-slate-200/50 overflow-x-auto custom-scrollbar">
          {(['30', '90', '180', '365'] as Timeframe[]).map(t => (
            <button 
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${timeframe === t ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {t} Days
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-[400px] flex flex-col relative overflow-hidden bg-white/80">
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isHealthyHabits ? 'bg-accent/10 text-accent' : 'bg-danger/10 text-danger'}`}>
                  <Brain size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">{timeframe}-Day Projection</h2>
                  <p className="text-sm text-slate-500">Projected Health Score: {projections.score}</p>
                </div>
              </div>
              <Badge variant={isHealthyHabits ? 'accent' : 'danger'} className="text-lg py-1 px-3">
                {projections.scoreChange > 0 ? '+' : ''}{Math.round(projections.scoreChange)} pts
              </Badge>
            </div>
            
            <div className="flex-1 w-full min-h-0 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isHealthyHabits ? "#8b5cf6" : "#ef4444"} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={isHealthyHabits ? "#8b5cf6" : "#ef4444"} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[0, 100]} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="score" stroke={isHealthyHabits ? "#8b5cf6" : "#ef4444"} strokeWidth={4} fillOpacity={1} fill="url(#colorProjected)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Projected Metrics */}
        <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
          <Card hoverEffect="lift">
            <h3 className="font-bold text-slate-800 mb-4">Estimated Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Activity size={18} className="text-slate-400" />
                  <span className="font-medium text-slate-700">Weight</span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">{projections.weight} kg</p>
                  <p className={`text-xs font-bold ${projections.weightChange <= 0 ? 'text-accent' : 'text-danger'}`}>
                    {projections.weightChange > 0 ? '+' : ''}{projections.weightChange.toFixed(1)} kg
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Activity size={18} className="text-slate-400" />
                  <span className="font-medium text-slate-700">BMI Target</span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">{projections.bmi}</p>
                  <p className="text-xs text-slate-500">Currently {baseBMI}</p>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <AlertTriangle size={18} className="text-slate-400" />
                  <span className="font-medium text-slate-700">Risk Profile</span>
                </div>
                <Badge variant={projections.scoreChange >= 0 ? 'accent' : 'danger'}>{projections.heartRisk}</Badge>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Scenario Analysis */}
        <motion.div variants={itemVariants} className="lg:col-span-3">
          <Card className="bg-gradient-to-r from-slate-900 to-slate-800 text-white border-none shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Brain size={200} />
            </div>
            
            <h2 className="text-2xl font-bold mb-6 relative z-10 flex items-center gap-2">
              <ArrowRight size={24} className={isHealthyHabits ? 'text-accent' : 'text-danger'} />
              Lifestyle Outcome Analysis
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-2 text-accent font-bold text-lg mb-4">
                  <CheckCircle2 size={20} /> Positive Trajectory
                </div>
                <p className="text-white/80 leading-relaxed text-sm mb-4">
                  If you maintain an active lifestyle and hydrate properly, your resting heart rate will stabilize, and cardiovascular risk will decrease significantly over the next {timeframe} days.
                </p>
                {!isHealthyHabits && (
                  <div className="p-3 bg-accent/20 border border-accent/30 rounded-xl text-accent-100 text-sm">
                    <strong>Action:</strong> Increase your physical activity to "Active" to unlock this trajectory.
                  </div>
                )}
              </div>

              <div className="bg-white/5 rounded-2xl p-6 backdrop-blur-md border border-white/5">
                <div className="flex items-center gap-2 text-danger font-bold text-lg mb-4">
                  <AlertTriangle size={20} /> Negative Trajectory
                </div>
                <p className="text-white/70 leading-relaxed text-sm mb-4">
                  Continuing with low activity or poor habits could lead to increased BMI ({projections.bmi > 25 ? 'High Risk' : 'Elevated'}), higher resting blood pressure, and degraded sleep quality.
                </p>
                {isHealthyHabits && (
                  <div className="p-3 bg-accent/10 border-none rounded-xl text-white/80 text-sm">
                    <strong>Status:</strong> You are currently avoiding this trajectory. Keep up the good work!
                  </div>
                )}
              </div>
            </div>
          </Card>
        </motion.div>

      </div>
    </motion.div>
  );
}
