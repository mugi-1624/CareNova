import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { useHealthStore } from '../store';
import { Pill, Plus, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export function Medications() {
  const { medications, addMedication, updateMedicationStatus } = useHealthStore();
  const [showAdd, setShowAdd] = useState(false);
  const todayStr = format(new Date(), 'yyyy-MM-dd');

  // Form State
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [beforeFood, setBeforeFood] = useState(false);
  const [morning, setMorning] = useState(false);
  const [afternoon, setAfternoon] = useState(false);
  const [night, setNight] = useState(false);
  const [reminderTime, setReminderTime] = useState('08:00 AM');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dosage || (!morning && !afternoon && !night)) return;

    addMedication({
      name,
      dosage,
      beforeFood,
      morning,
      afternoon,
      night,
      reminderTime
    });

    // Reset and close
    setName('');
    setDosage('');
    setBeforeFood(false);
    setMorning(false);
    setAfternoon(false);
    setNight(false);
    setReminderTime('08:00 AM');
    setShowAdd(false);
  };

  const markStatus = (medId: string, status: 'completed' | 'missed') => {
    updateMedicationStatus(medId, todayStr, status);
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-5xl mx-auto space-y-6 pb-12">
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Medication Plan</h1>
          <p className="text-slate-500 mt-1">Manage your prescriptions and daily intake.</p>
        </div>
        <Button variant="primary" leftIcon={<Plus size={18} />} onClick={() => setShowAdd(!showAdd)}>
          {showAdd ? 'Cancel' : 'Add Medication'}
        </Button>
      </motion.div>

      <AnimatePresence>
        {showAdd && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Card className="bg-white border-primary/20 p-6 mb-8 shadow-lg">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Pill size={18} />
                </div>
                <h2 className="font-bold text-xl text-slate-800">Add New Medication</h2>
              </div>

              <form onSubmit={handleAddMedication} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 ml-1">Medication Name</label>
                    <Input 
                      placeholder="e.g. Aspirin" 
                      value={name} 
                      onChange={e => setName(e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 ml-1">Dosage</label>
                    <Input 
                      placeholder="e.g. 500mg" 
                      value={dosage} 
                      onChange={e => setDosage(e.target.value)} 
                      required 
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1 mb-2 block">Schedule (Select all that apply)</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={morning} onChange={e => setMorning(e.target.checked)} className="w-5 h-5 text-primary rounded focus:ring-primary" />
                      <span className="text-sm text-slate-700 font-medium">Morning</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={afternoon} onChange={e => setAfternoon(e.target.checked)} className="w-5 h-5 text-primary rounded focus:ring-primary" />
                      <span className="text-sm text-slate-700 font-medium">Afternoon</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={night} onChange={e => setNight(e.target.checked)} className="w-5 h-5 text-primary rounded focus:ring-primary" />
                      <span className="text-sm text-slate-700 font-medium">Night</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 ml-1">Meal Timing</label>
                    <select 
                      className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary mt-1"
                      value={beforeFood ? "Before Food" : "After Food"}
                      onChange={e => setBeforeFood(e.target.value === "Before Food")}
                    >
                      <option>After Food</option>
                      <option>Before Food</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 ml-1">Reminder Time</label>
                    <Input 
                      type="time" 
                      value={reminderTime} 
                      onChange={e => setReminderTime(e.target.value)} 
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <Button type="button" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
                  <Button type="submit" variant="primary">Save Medication</Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col - Today's Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-slate-800 mb-2">Today's Schedule</h2>
          {medications.length === 0 ? (
            <Card className="text-center p-8 bg-slate-50 border-dashed border-2">
              <Pill size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-bold text-slate-700 mb-1">No Medications Scheduled</h3>
              <p className="text-slate-500 text-sm">Add your prescriptions above to start tracking.</p>
            </Card>
          ) : (
            medications.map(med => {
              const todayHistory = med.history.find(h => h.date === todayStr);
              const isCompleted = todayHistory?.status === 'completed';
              const isMissed = todayHistory?.status === 'missed';

              return (
                <motion.div key={med.id} variants={itemVariants}>
                  <Card className={`flex flex-col sm:flex-row gap-4 justify-between transition-all ${isCompleted ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200 hover:border-primary/30 hover:shadow-md'}`}>
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-primary/10 text-primary'}`}>
                        {isCompleted ? <CheckCircle2 size={24} /> : <Pill size={24} />}
                      </div>
                      <div>
                        <h3 className={`font-bold text-lg ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-800'}`}>{med.name}</h3>
                        <p className="text-sm text-slate-500">{med.dosage} • {med.beforeFood ? 'Before Food' : 'After Food'}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {med.morning && <Badge variant="gray" size="sm">Morning</Badge>}
                          {med.afternoon && <Badge variant="gray" size="sm">Afternoon</Badge>}
                          {med.night && <Badge variant="gray" size="sm">Night</Badge>}
                          <Badge variant="primary" size="sm" className="bg-primary/5 border-none">
                            <Clock size={12} className="mr-1 inline" /> {med.reminderTime}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mt-4 sm:mt-0 shrink-0">
                      {!isCompleted && !isMissed ? (
                        <>
                          <button onClick={() => markStatus(med.id, 'missed')} className="p-2 text-slate-400 hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
                            <XCircle size={24} />
                          </button>
                          <button onClick={() => markStatus(med.id, 'completed')} className="p-2 text-slate-400 hover:text-green-500 hover:bg-green-100 rounded-lg transition-colors">
                            <CheckCircle2 size={24} />
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center gap-3">
                          <Badge variant={isCompleted ? 'accent' : 'danger'}>
                            {isCompleted ? 'Taken' : 'Missed'}
                          </Badge>
                          <button onClick={() => markStatus(med.id, 'completed')} className="text-xs text-slate-400 hover:text-slate-600 underline">Undo</button>
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              )
            })
          )}
        </div>

        {/* Right Col - Summary */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white">
              <h3 className="font-bold mb-6">Weekly Adherence</h3>
              <div className="flex items-end justify-between h-32 pb-2">
                {[100, 100, 50, 100, 100, 0, 100].map((val, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="w-8 h-full bg-white/10 rounded-t-md relative flex items-end">
                      <motion.div 
                        initial={{ height: 0 }} 
                        animate={{ height: `${val}%` }} 
                        className={`w-full rounded-t-md ${val === 100 ? 'bg-accent' : val === 50 ? 'bg-warning' : 'bg-danger'}`}
                      />
                    </div>
                    <span className="text-xs text-white/50">{['M','T','W','T','F','S','S'][i]}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
