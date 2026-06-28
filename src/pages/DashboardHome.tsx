import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressRing } from '../components/ui/ProgressRing';
import { useHealthStore } from '../store';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Activity, 
  Flame, 
  Calendar, 
  ChevronRight,
  TrendingUp,
  Wind,
  AlertTriangle,
  User,
  Scale
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell
} from 'recharts';

export function DashboardHome() {
  const { profile, vitals, appointments, getHealthScore, getBMI } = useHealthStore();

  const healthScore = getHealthScore();
  const bmi = getBMI();
  const upcomingApts = appointments.filter(a => a.status === 'upcoming');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  // Mock activity data for the chart
  const activityData = [
    { name: 'Mo', value: 40 },
    { name: 'Tu', value: 70 },
    { name: 'We', value: 45 },
    { name: 'Th', value: 90 },
    { name: 'Fr', value: 65 },
    { name: 'Sa', value: 80 },
    { name: 'Su', value: 55 },
  ];

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* Welcome Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Good morning, {profile.name} 👋</h1>
          <p className="text-slate-500 mt-1">Here is your daily health intelligence summary.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/app/appointments">
            <Button variant="secondary" leftIcon={<Calendar size={18} />}>
              Schedule Appointment
            </Button>
          </Link>
          <Link to="/app/assessment">
            <Button variant="primary">
              New Assessment
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2/3 width on large screens) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Health Score Card */}
          <motion.div variants={itemVariants}>
            <Card hoverEffect="lift" className="bg-gradient-to-br from-primary to-blue-800 text-white border-none relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 p-4">
                <div className="shrink-0 bg-white rounded-full p-2">
                  <ProgressRing 
                    progress={healthScore} 
                    size={140} 
                    strokeWidth={12} 
                    color={healthScore > 80 ? "#10B981" : healthScore > 60 ? "#F59E0B" : "#EF4444"} 
                    trackColor="#e2e8f0" 
                    label="Score" 
                  />
                </div>
                <div>
                  <Badge variant="primary" className="bg-white/20 text-white border-white/30 backdrop-blur-md mb-3">
                    {healthScore > 80 ? 'Excellent' : healthScore > 60 ? 'Fair' : 'Needs Attention'}
                  </Badge>
                  <h2 className="text-2xl font-bold mb-2">
                    Your overall health score is {healthScore > 80 ? 'Excellent' : healthScore > 60 ? 'Fair' : 'Low'}
                  </h2>
                  <p className="text-white/80 leading-relaxed mb-4 text-sm max-w-md">
                    Based on your profile, BMI ({bmi}), and recent vitals, your health is currently tracking well. 
                  </p>
                  <Link to="/app/reports">
                    <Button variant="glass" size="sm" rightIcon={<ChevronRight size={16} />}>
                      View Detailed Analysis
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Vitals Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Heart Rate', value: vitals.heartRate, unit: 'bpm', icon: Heart, color: 'text-danger', bg: 'bg-danger/10' },
              { label: 'Blood Pressure', value: `${vitals.bloodPressureSys}/${vitals.bloodPressureDia}`, unit: 'mmHg', icon: Activity, color: 'text-primary', bg: 'bg-primary/10' },
              { label: 'Blood Oxygen', value: vitals.oxygenLevel, unit: '%', icon: Wind, color: 'text-secondary', bg: 'bg-secondary/10' },
              { label: 'BMI', value: bmi, unit: '', icon: Scale, color: 'text-blue-500', bg: 'bg-blue-500/10' },
            ].map((vital, i) => (
              <Card key={i} hoverEffect="glow" className="p-5 flex flex-col items-center text-center">
                <div className={`w-12 h-12 rounded-2xl ${vital.bg} ${vital.color} flex items-center justify-center mb-4`}>
                  <vital.icon size={24} />
                </div>
                <div className="text-sm text-slate-500 mb-1">{vital.label}</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-800">{vital.value}</span>
                  <span className="text-xs font-medium text-slate-400">{vital.unit}</span>
                </div>
              </Card>
            ))}
          </motion.div>

          {/* Activity Chart using Recharts */}
          <motion.div variants={itemVariants}>
            <Card className="h-80 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-slate-800">Weekly Activity Trends</h3>
                <Badge variant="gray">This Week</Badge>
              </div>
              <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={32}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <RechartsTooltip 
                      cursor={{fill: '#f1f5f9'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                      {activityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.value > 80 ? '#2563EB' : '#93c5fd'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

        </div>

        {/* Right Column */}
        <div className="space-y-6">
          
          {/* AI Insights */}
          <motion.div variants={itemVariants}>
            <Card className="bg-gradient-to-br from-purple-50 to-white border-purple-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple/10 text-purple flex items-center justify-center">
                  <Flame size={18} />
                </div>
                <h3 className="font-bold text-slate-800">AI Insights</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="mt-1"><TrendingUp size={16} className="text-accent" /></div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Hydration Needs Attention</p>
                    <p className="text-xs text-slate-500 mt-0.5">Your daily water intake is {profile.waterIntake}L. Aim for at least 3L based on your activity level.</p>
                  </div>
                </li>
                {vitals.bloodPressureSys > 120 && (
                  <li className="flex gap-3">
                    <div className="mt-1"><AlertTriangle size={16} className="text-warning" /></div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">Slightly Elevated BP</p>
                      <p className="text-xs text-slate-500 mt-0.5">Your systolic pressure is {vitals.bloodPressureSys}. Monitor this closely over the next week.</p>
                    </div>
                  </li>
                )}
              </ul>
            </Card>
          </motion.div>

          {/* Upcoming Appointments */}
          <motion.div variants={itemVariants}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-800">Upcoming Appointments</h3>
                <Link to="/app/appointments">
                  <Button variant="ghost" size="sm" className="text-primary h-8 px-2">See all</Button>
                </Link>
              </div>
              <div className="space-y-3">
                {upcomingApts.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">No upcoming appointments.</p>
                ) : (
                  upcomingApts.map((apt) => (
                    <div key={apt.id} className="p-3 rounded-xl border border-slate-100 hover:border-primary/30 transition-colors flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                        <User size={18} className="text-slate-400" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-bold text-slate-800 truncate">{apt.doctor}</p>
                        <p className="text-xs text-slate-500 truncate">{apt.type === 'video' ? 'Video Consult' : apt.hospital}</p>
                        <p className="text-xs text-primary font-medium mt-1">{apt.date} at {apt.time}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
