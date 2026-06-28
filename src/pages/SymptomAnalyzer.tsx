import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useHealthStore } from '../store';
import { Brain, Activity, AlertTriangle, Check } from 'lucide-react';

const COMMON_SYMPTOMS = [
  'Fever', 'Cold', 'Headache', 'Chest Pain', 'Cough', 'Vomiting',
  'Fatigue', 'Dizziness', 'Shortness of Breath', 'Joint Pain',
  'Body Pain', 'High Temperature', 'Abdominal Pain', 'Nausea'
];

export function SymptomAnalyzer() {
  const { addSymptomAnalysis } = useHealthStore();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleAnalyze = () => {
    if (selectedSymptoms.length === 0) return;
    
    setIsAnalyzing(true);
    setResult(null);

    // Mock AI Analysis Logic
    setTimeout(() => {
      let riskLevel = 'Low';
      let conditions = [{ name: 'Common Cold', confidence: 85 }];
      let recommendation = 'Rest and stay hydrated. Consider taking over-the-counter cold medication.';

      if (selectedSymptoms.includes('Chest Pain') || selectedSymptoms.includes('Shortness of Breath')) {
        riskLevel = 'Severe';
        conditions = [{ name: 'Possible Cardiac Event', confidence: 92 }];
        recommendation = 'SEEK IMMEDIATE MEDICAL ATTENTION. Call emergency services immediately.';
      } else if (selectedSymptoms.includes('High Temperature') && selectedSymptoms.includes('Cough')) {
        riskLevel = 'Medium';
        conditions = [{ name: 'Flu (Influenza)', confidence: 78 }, { name: 'COVID-19', confidence: 65 }];
        recommendation = 'Isolate yourself, rest, and drink plenty of fluids. Consult a doctor if symptoms worsen.';
      }

      const analysisResult = {
        symptoms: selectedSymptoms,
        conditions,
        riskLevel: riskLevel as any,
        recommendation
      };

      setResult(analysisResult);
      addSymptomAnalysis(analysisResult);
      setIsAnalyzing(false);
    }, 2000);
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
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-5xl mx-auto space-y-6 pb-12">
      <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto mb-8">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Brain size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">AI Symptom Analyzer</h1>
        <p className="text-slate-500 mt-2">
          Select the symptoms you are currently experiencing. Our AI engine will analyze them against millions of medical data points to provide insights.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side - Selection */}
        <motion.div variants={itemVariants}>
          <Card className="h-full">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Select Symptoms</h2>
            <div className="flex flex-wrap gap-3 mb-8">
              {COMMON_SYMPTOMS.map(symptom => (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border flex items-center gap-2
                    ${selectedSymptoms.includes(symptom) 
                      ? 'bg-primary text-white border-primary shadow-md shadow-primary/20' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-primary/50'
                    }`}
                >
                  {selectedSymptoms.includes(symptom) && <Check size={14} />}
                  {symptom}
                </button>
              ))}
            </div>
            
            <Button 
              variant="primary" 
              className="w-full h-14 text-lg" 
              onClick={handleAnalyze}
              isLoading={isAnalyzing}
              disabled={selectedSymptoms.length === 0}
            >
              Analyze Symptoms
            </Button>
          </Card>
        </motion.div>

        {/* Right Side - Results */}
        <motion.div variants={itemVariants}>
          <AnimatePresence mode="wait">
            {!result && !isAnalyzing && (
              <motion.div 
                key="empty" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50 text-slate-400 text-center"
              >
                <Activity size={48} className="mb-4 opacity-50" />
                <p>Select symptoms and click analyze to see AI insights.</p>
              </motion.div>
            )}

            {isAnalyzing && (
              <motion.div 
                key="loading" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-8 rounded-3xl bg-white shadow-sm border border-slate-100"
              >
                <div className="w-16 h-16 relative mb-6">
                  <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                  <Brain size={24} className="absolute inset-0 m-auto text-primary animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Analyzing medical parameters...</h3>
                <p className="text-slate-500">Cross-referencing your profile with global health databases.</p>
              </motion.div>
            )}

            {result && (
              <motion.div 
                key="result" 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="h-full"
              >
                <Card hoverEffect="none" className="h-full border-primary/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6">
                    <Badge variant={result.riskLevel === 'Severe' ? 'danger' : result.riskLevel === 'High' ? 'warning' : 'primary'}>
                      {result.riskLevel} Risk
                    </Badge>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-slate-800 mb-6 pr-24">Analysis Results</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Possible Conditions</h3>
                      {result.conditions.map((cond: any, i: number) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl mb-2">
                          <span className="font-bold text-slate-800">{cond.name}</span>
                          <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">{cond.confidence}% Match</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Recommendation</h3>
                      <div className={`p-4 rounded-xl border ${result.riskLevel === 'Severe' ? 'bg-danger/5 border-danger/20 text-danger-900' : 'bg-primary/5 border-primary/20 text-slate-800'}`}>
                        {result.recommendation}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-start gap-3">
                    <AlertTriangle size={20} className="text-warning shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-500 leading-relaxed">
                      <strong>Disclaimer:</strong> This is an AI-assisted health assessment and not a medical diagnosis. The information provided is for educational purposes only. If you are experiencing a medical emergency, please call your local emergency services immediately.
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
