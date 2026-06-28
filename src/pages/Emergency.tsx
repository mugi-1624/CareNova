import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useHealthStore } from '../store';
import { PhoneCall, AlertTriangle, MapPin, Share2, HeartPulse, User, CheckCircle2, ShieldAlert, Loader2 } from 'lucide-react';

const EMERGENCY_STEPS = [
  "Emergency Activated",
  "Preparing Medical Information",
  "Contacting Emergency Contact",
  "Sharing Current Location",
  "Locating Nearby Hospital",
  "Preparing Ambulance Request"
];

export function Emergency() {
  const { profile, getHealthScore, vitals } = useHealthStore();
  const healthScore = getHealthScore();
  const isHighRisk = healthScore < 50;

  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!isEmergencyActive) {
      setCurrentStep(0);
      setCountdown(5);
      return;
    }

    // Step progression logic
    if (currentStep < EMERGENCY_STEPS.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    } else if (currentStep === EMERGENCY_STEPS.length && countdown > 0) {
      // Start countdown before simulated dispatch
      const timer = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isEmergencyActive, currentStep, countdown]);

  const cancelEmergency = () => {
    setIsEmergencyActive(false);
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
    <div className="max-w-4xl mx-auto pb-12 relative">
      <AnimatePresence mode="wait">
        {!isEmergencyActive ? (
          <motion.div key="main" variants={containerVariants} initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.95 }} className="space-y-6">
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Emergency SOS</h1>
              <p className="text-slate-500 mt-1">Quick access to emergency services and your medical ID.</p>
            </motion.div>

            {isHighRisk && (
              <motion.div variants={itemVariants}>
                <div className="bg-danger/10 border border-danger/30 text-danger p-6 rounded-2xl flex items-start gap-4">
                  <AlertTriangle size={32} className="shrink-0 mt-1 animate-pulse" />
                  <div>
                    <h2 className="text-xl font-bold mb-1">High Health Risk Detected</h2>
                    <p className="text-danger/80">Based on your recent health profile and vitals, your health score is critically low ({healthScore}/100). Please ensure you have someone with you and consider contacting a healthcare professional immediately.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Big SOS Button */}
            <motion.div variants={itemVariants} className="flex justify-center py-8">
              <div className="relative group cursor-pointer" onClick={() => setIsEmergencyActive(true)}>
                <div className="absolute inset-0 bg-danger rounded-full blur-3xl opacity-20 group-hover:opacity-50 transition-opacity duration-500 animate-pulse" />
                <button className="relative w-48 h-48 rounded-full bg-gradient-to-b from-red-500 to-danger shadow-[0_20px_50px_rgba(239,68,68,0.5)] border-4 border-white flex flex-col items-center justify-center text-white transform transition-transform duration-300 hover:scale-105 active:scale-95">
                  <PhoneCall size={48} className="mb-2" />
                  <span className="text-2xl font-bold tracking-widest">SOS</span>
                </button>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center text-sm text-slate-400 mb-8">
              Press to initiate automated emergency protocol (Simulated)
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <motion.div variants={itemVariants} className="space-y-4">
                <Button variant="outline" className="w-full h-16 text-lg justify-start px-6 border-danger/20 text-danger hover:bg-danger hover:text-white" leftIcon={<PhoneCall />}>
                  Call Ambulance (911)
                </Button>
                <Button variant="outline" className="w-full h-16 text-lg justify-start px-6" leftIcon={<MapPin />}>
                  Locate Nearby Hospitals
                </Button>
                <Button variant="outline" className="w-full h-16 text-lg justify-start px-6" leftIcon={<Share2 />}>
                  Share Location & Medical ID
                </Button>
              </motion.div>

              {/* Medical ID Card */}
              <motion.div variants={itemVariants}>
                <Card className="h-full bg-gradient-to-br from-slate-800 to-slate-900 text-white border-none shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <HeartPulse size={120} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <User size={24} />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold tracking-wider">MEDICAL ID</h2>
                        <p className="text-white/60 text-sm">{profile.name}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div>
                        <p className="text-white/50 text-xs uppercase">Blood Type</p>
                        <p className="font-bold text-danger text-lg">{profile.bloodGroup}</p>
                      </div>
                      <div>
                        <p className="text-white/50 text-xs uppercase">Age / Gender</p>
                        <p className="font-bold">{profile.age} / {profile.gender.charAt(0)}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-white/50 text-xs uppercase">Allergies</p>
                        <p className="font-bold">{profile.allergies || 'None Known'}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-white/50 text-xs uppercase">Medical Conditions</p>
                        <p className="font-bold">{profile.medicalHistory || 'None'}</p>
                      </div>
                    </div>
                    
                    <div className="bg-danger/20 rounded-xl p-4 flex items-center justify-between border border-danger/30">
                      <div>
                        <p className="text-xs text-white/70 uppercase">Emergency Contact</p>
                        <p className="font-bold text-lg text-white">Jane Doe (Spouse)</p>
                        <p className="text-xs text-white/80">+1 (555) 019-8273</p>
                      </div>
                      <Button size="sm" variant="glass" className="bg-white/10 text-white border-white/20 hover:bg-white/20">Call</Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="active" 
            initial={{ opacity: 0, scale: 1.05 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-slate-900 flex flex-col items-center justify-center p-6 text-white"
          >
            {/* Animated Pulsing Background */}
            <div className="absolute inset-0 overflow-hidden flex items-center justify-center pointer-events-none">
              <div className="w-[800px] h-[800px] bg-danger/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '2s' }} />
            </div>

            <div className="relative z-10 w-full max-w-lg space-y-8">
              <div className="text-center">
                <ShieldAlert size={64} className="text-danger mx-auto mb-6 animate-pulse" />
                <h2 className="text-4xl font-bold tracking-tight mb-2 text-white">SOS ACTIVATED</h2>
                <p className="text-white/60">Automated dispatch sequence in progress...</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl border border-white/10 p-6 space-y-4 shadow-2xl">
                {EMERGENCY_STEPS.map((step, idx) => (
                  <div key={idx} className={`flex items-center gap-4 transition-all duration-500 ${idx > currentStep ? 'opacity-30' : 'opacity-100'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${idx < currentStep ? 'bg-success/20 text-success' : idx === currentStep ? 'bg-primary/20 text-primary' : 'bg-white/5 text-white/20'}`}>
                      {idx < currentStep ? <CheckCircle2 size={16} /> : idx === currentStep ? <Loader2 size={16} className="animate-spin" /> : <div className="w-2 h-2 bg-white/20 rounded-full" />}
                    </div>
                    <span className={`font-medium ${idx === currentStep ? 'text-white' : idx < currentStep ? 'text-slate-300' : 'text-slate-500'}`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>

              {currentStep >= EMERGENCY_STEPS.length ? (
                <div className="text-center bg-danger/10 border border-danger/30 rounded-3xl p-8">
                  {countdown > 0 ? (
                    <>
                      <p className="text-danger font-bold uppercase tracking-widest text-sm mb-4">Dispatching in</p>
                      <div className="text-8xl font-black text-white tabular-nums tracking-tighter">
                        {countdown}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-24 h-24 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-success/30">
                        <CheckCircle2 size={48} />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Request Dispatched</h3>
                      <p className="text-white/70 text-sm">
                        Ambulance ETA: 8 minutes.<br/>
                        Stay calm. Emergency contact notified.
                      </p>
                    </>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/40 rounded-2xl p-4 border border-white/5">
                    <p className="text-xs text-white/50 mb-1">Latest HR</p>
                    <p className="text-xl font-bold text-danger">{vitals.heartRate} BPM</p>
                  </div>
                  <div className="bg-slate-800/40 rounded-2xl p-4 border border-white/5">
                    <p className="text-xs text-white/50 mb-1">Target Hospital</p>
                    <p className="text-lg font-bold text-white truncate">City General</p>
                  </div>
                </div>
              )}

              <Button 
                onClick={cancelEmergency}
                variant="outline" 
                className="w-full h-14 border-white/20 text-white hover:bg-white/10"
              >
                {currentStep >= EMERGENCY_STEPS.length && countdown === 0 ? "Return to Dashboard" : "Cancel Emergency"}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
