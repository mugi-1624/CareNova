import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/ui/ProgressRing';
import { ClipboardList, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useHealthStore } from '../store';

export function HealthAssessment() {
  const { profile, getHealthScore } = useHealthStore();
  const [step, setStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = [
    { id: 1, title: 'How often do you consume processed foods?', options: ['Rarely', 'Sometimes', 'Often', 'Daily'] },
    { id: 2, title: 'How many hours of deep sleep do you average?', options: ['> 7 hours', '5-6 hours', '4-5 hours', '< 4 hours'] },
    { id: 3, title: 'How would you rate your daily stress levels?', options: ['Low', 'Moderate', 'High', 'Severe'] },
    { id: 4, title: 'Do you have a family history of heart disease?', options: ['No', 'Yes, one parent', 'Yes, both parents', 'Not sure'] }
  ];

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  // Generate mock risks based on health score and profile
  const baseScore = getHealthScore();
  const heartRisk = profile.smoking !== 'Never' ? 65 : 25;
  const diabetesRisk = profile.exercise === 'Never' ? 70 : 30;
  const lifestyleScore = profile.waterIntake > 2 && profile.sleepHours > 6 ? 85 : 45;

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-6 pb-12">
      <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto mb-8">
        <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ClipboardList size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Health Risk Assessment</h1>
        <p className="text-slate-500 mt-2">Complete this quick questionnaire to generate a personalized health risk analysis.</p>
      </motion.div>

      {!isCompleted ? (
        <motion.div variants={itemVariants}>
          <Card className="max-w-2xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-100">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: `${(step / questions.length) * 100}%` }}
                animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            
            <div className="p-4 pt-8">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Question {step + 1} of {questions.length}</h2>
              <h3 className="text-2xl font-bold text-slate-800 mb-8">{questions[step].title}</h3>
              
              <div className="space-y-3">
                {questions[step].options.map((option, i) => (
                  <button 
                    key={i}
                    onClick={handleNext}
                    className="w-full p-4 rounded-xl border border-slate-200 text-left hover:border-primary hover:bg-primary/5 transition-all text-slate-700 font-medium group flex items-center justify-between"
                  >
                    {option}
                    <ArrowRight size={18} className="text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="space-y-6">
          <Card className="text-center p-12 bg-gradient-to-br from-primary/5 to-white border-primary/20">
            <CheckCircle2 size={48} className="text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Assessment Complete</h2>
            <p className="text-slate-600 max-w-md mx-auto mb-8">We have processed your responses along with your medical profile to generate your risk analysis.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
              <div className="flex flex-col items-center">
                <ProgressRing progress={baseScore} size={100} strokeWidth={8} color="#2563EB" label="Overall" />
              </div>
              <div className="flex flex-col items-center">
                <ProgressRing progress={heartRisk} size={100} strokeWidth={8} color={heartRisk > 50 ? "#EF4444" : "#10B981"} label="Heart Risk" />
              </div>
              <div className="flex flex-col items-center">
                <ProgressRing progress={diabetesRisk} size={100} strokeWidth={8} color={diabetesRisk > 50 ? "#F59E0B" : "#10B981"} label="Diabetes" />
              </div>
              <div className="flex flex-col items-center">
                <ProgressRing progress={lifestyleScore} size={100} strokeWidth={8} color="#8B5CF6" label="Lifestyle" />
              </div>
            </div>
          </Card>
          
          <div className="flex justify-center">
            <Button variant="outline" onClick={() => { setStep(0); setIsCompleted(false); }}>
              Retake Assessment
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
