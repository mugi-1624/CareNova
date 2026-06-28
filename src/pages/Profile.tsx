import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useHealthStore } from '../store';
import { User, Activity, Droplets, Heart, Save, CheckCircle2 } from 'lucide-react';

export function Profile() {
  const { profile, vitals, getHealthScore, updateProfile, updateVitals } = useHealthStore();
  
  const [formData, setFormData] = useState({ ...profile });
  const [vitalsData, setVitalsData] = useState({ ...vitals });
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    updateProfile(formData);
    updateVitals(vitalsData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-6 pb-12">
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Personal Health Profile</h1>
          <p className="text-slate-500 mt-1">Keep your information up to date for accurate AI predictions.</p>
        </div>
        <Button 
          variant="primary" 
          leftIcon={isSaved ? <CheckCircle2 size={18} /> : <Save size={18} />}
          onClick={handleSave}
          className={isSaved ? "bg-accent hover:bg-accent/90" : ""}
        >
          {isSaved ? "Saved Successfully" : "Save Profile"}
        </Button>
      </motion.div>

      {/* Premium Header Profile Summary */}
      <motion.div variants={itemVariants}>
        <Card className="bg-gradient-to-r from-primary to-blue-600 text-white border-none shadow-lg flex flex-col md:flex-row items-center gap-6 p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <User size={150} />
          </div>
          <div className="relative z-10 shrink-0">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full border-4 border-white/30 flex items-center justify-center text-4xl font-bold shadow-inner">
              {profile.name.charAt(0)}
            </div>
          </div>
          <div className="relative z-10 flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold mb-1 tracking-tight">{profile.name}</h2>
            <p className="text-white/80 font-medium mb-3">{profile.age} years • {profile.bloodGroup}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold shadow-sm border border-white/10">
                Health Score: {getHealthScore()}/100
              </span>
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold shadow-sm border border-white/10">
                {profile.exercise}
              </span>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Basic Info */}
        <motion.div variants={itemVariants}>
          <Card className="h-full">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <User size={18} />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Basic Information</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Full Name</label>
                <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Age</label>
                  <Input type="number" value={formData.age} onChange={e => setFormData({...formData, age: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Gender</label>
                  <select 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    value={formData.gender}
                    onChange={e => setFormData({...formData, gender: e.target.value})}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Height (cm)</label>
                  <Input type="number" value={formData.height} onChange={e => setFormData({...formData, height: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Weight (kg)</label>
                  <Input type="number" value={formData.weight} onChange={e => setFormData({...formData, weight: Number(e.target.value)})} />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Medical History */}
        <motion.div variants={itemVariants}>
          <Card className="h-full">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-danger/10 text-danger flex items-center justify-center">
                <Heart size={18} />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Medical History</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Blood Group</label>
                <select 
                  className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  value={formData.bloodGroup}
                  onChange={e => setFormData({...formData, bloodGroup: e.target.value})}
                >
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Pre-existing Conditions</label>
                <Input value={formData.medicalHistory} onChange={e => setFormData({...formData, medicalHistory: e.target.value})} placeholder="e.g. Asthma, Hypertension" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Allergies</label>
                <Input value={formData.allergies} onChange={e => setFormData({...formData, allergies: e.target.value})} placeholder="e.g. Peanuts, Penicillin" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Family History</label>
                <Input value={formData.familyHistory} onChange={e => setFormData({...formData, familyHistory: e.target.value})} placeholder="e.g. Diabetes in parents" />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Lifestyle */}
        <motion.div variants={itemVariants}>
          <Card className="h-full">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                <Activity size={18} />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Lifestyle</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Smoking</label>
                  <select 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    value={formData.smoking}
                    onChange={e => setFormData({...formData, smoking: e.target.value})}
                  >
                    <option>Never</option><option>Occasional</option><option>Regular</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Alcohol</label>
                  <select 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    value={formData.alcohol}
                    onChange={e => setFormData({...formData, alcohol: e.target.value})}
                  >
                    <option>Never</option><option>Occasional</option><option>Regular</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Exercise Frequency</label>
                <select 
                  className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  value={formData.exercise}
                  onChange={e => setFormData({...formData, exercise: e.target.value})}
                >
                  <option>Never</option><option>Rarely</option><option>1-2 times/week</option><option>3-4 times/week</option><option>Daily</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Sleep (Hours)</label>
                  <Input type="number" value={formData.sleepHours} onChange={e => setFormData({...formData, sleepHours: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Stress Level</label>
                  <select 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    value={formData.stressLevel}
                    onChange={e => setFormData({...formData, stressLevel: e.target.value})}
                  >
                    <option>Low</option><option>Moderate</option><option>High</option><option>Severe</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Current Vitals (Manual Entry for fallback) */}
        <motion.div variants={itemVariants}>
          <Card className="h-full bg-gradient-to-br from-slate-50 to-blue-50/50">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <Droplets size={18} />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Latest Vitals</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Heart Rate (bpm)</label>
                  <Input type="number" value={vitalsData.heartRate} onChange={e => setVitalsData({...vitalsData, heartRate: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Blood Sugar</label>
                  <Input type="number" value={vitalsData.bloodSugar} onChange={e => setVitalsData({...vitalsData, bloodSugar: Number(e.target.value)})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">BP Systolic</label>
                  <Input type="number" value={vitalsData.bloodPressureSys} onChange={e => setVitalsData({...vitalsData, bloodPressureSys: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">BP Diastolic</label>
                  <Input type="number" value={vitalsData.bloodPressureDia} onChange={e => setVitalsData({...vitalsData, bloodPressureDia: Number(e.target.value)})} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Oxygen Level (%)</label>
                <Input type="number" value={vitalsData.oxygenLevel} onChange={e => setVitalsData({...vitalsData, oxygenLevel: Number(e.target.value)})} />
              </div>
            </div>
          </Card>
        </motion.div>

      </div>
    </motion.div>
  );
}
