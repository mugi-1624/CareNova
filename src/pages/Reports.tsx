import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useHealthStore } from '../store';
import { FileText, Download, Printer, TrendingUp, Activity, CheckCircle2, Share2, Pill, Calendar, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useRef, useState } from 'react';

export function Reports() {
  const { profile, vitals, getHealthScore, getBMI, symptomHistory, medications, appointments } = useHealthStore();
  const healthScore = getHealthScore();
  const bmi = getBMI();
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    if (!reportRef.current) return;
    try {
      setIsExporting(true);
      const canvas = await html2canvas(reportRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`CareNova_Health_Report_${format(new Date(), 'yyyy_MM_dd')}.pdf`);
    } catch (error) {
      console.error("Error generating PDF", error);
    } finally {
      setIsExporting(false);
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

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-6 pb-12">
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Health Reports</h1>
          <p className="text-slate-500 mt-1">Generated automatically from your interconnected health data.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" leftIcon={<Share2 size={18} />}>
            Share
          </Button>
          <Button variant="outline" leftIcon={<Printer size={18} />} onClick={() => window.print()}>
            Print
          </Button>
          <Button 
            variant="primary" 
            leftIcon={isExporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />} 
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            {isExporting ? 'Exporting...' : 'Export PDF'}
          </Button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <div ref={reportRef} className="bg-white rounded-xl">
          <Card className="bg-white border border-slate-200 shadow-lg print:shadow-none print:border-none">
          {/* Report Header */}
          <div className="border-b border-slate-200 pb-6 mb-6 flex items-start justify-between">
            <div className="flex items-center gap-3 font-bold text-2xl tracking-tight text-slate-800">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white text-lg">
                C
              </div>
              Carenova AI Report
            </div>
            <div className="text-right">
              <p className="font-bold text-slate-800">{format(new Date(), 'MMMM dd, yyyy')}</p>
              <p className="text-sm text-slate-500">Comprehensive Weekly Summary</p>
            </div>
          </div>

          {/* Patient Details */}
          <div className="bg-slate-50 rounded-xl p-4 mb-8 flex flex-wrap gap-x-12 gap-y-4 text-sm">
            <div>
              <p className="text-slate-500 uppercase tracking-wider text-xs mb-1">Patient Name</p>
              <p className="font-bold text-slate-800">{profile.name}</p>
            </div>
            <div>
              <p className="text-slate-500 uppercase tracking-wider text-xs mb-1">Age / Gender</p>
              <p className="font-bold text-slate-800">{profile.age} / {profile.gender}</p>
            </div>
            <div>
              <p className="text-slate-500 uppercase tracking-wider text-xs mb-1">Blood Type</p>
              <p className="font-bold text-danger">{profile.bloodGroup}</p>
            </div>
            <div>
              <p className="text-slate-500 uppercase tracking-wider text-xs mb-1">Height / Weight</p>
              <p className="font-bold text-slate-800">{profile.height} cm / {profile.weight} kg</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Core Metrics */}
            <div>
              <h3 className="font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <Activity size={18} className="text-primary" /> Key Health Metrics
              </h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center">
                  <span className="text-slate-600">Overall Health Score</span>
                  <Badge variant={healthScore > 80 ? 'primary' : healthScore > 60 ? 'warning' : 'danger'}>{healthScore}/100</Badge>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-slate-600">BMI Calculation</span>
                  <span className="font-bold text-slate-800">{bmi} <span className="text-xs text-slate-400 font-normal ml-1">({bmi > 25 ? 'Overweight' : bmi < 18.5 ? 'Underweight' : 'Normal'})</span></span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-slate-600">Resting Heart Rate</span>
                  <span className="font-bold text-slate-800">{vitals.heartRate} bpm</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-slate-600">Blood Pressure</span>
                  <span className="font-bold text-slate-800">{vitals.bloodPressureSys}/{vitals.bloodPressureDia} mmHg</span>
                </li>
              </ul>
            </div>

            {/* Treatment & Care Plan */}
            <div>
              <h3 className="font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <Pill size={18} className="text-accent" /> Treatment & Care Plan
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <Pill size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">Active Medications</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {medications.length > 0 
                        ? `Currently prescribed ${medications.length} medication(s). Compliance rate requires review.`
                        : "No active medications on file."}
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Calendar size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">Upcoming Appointments</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {appointments.filter(a => a.status === 'upcoming').length > 0 
                        ? `${appointments.filter(a => a.status === 'upcoming').length} upcoming consultation(s) scheduled.`
                        : "No upcoming appointments scheduled."}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* AI Analysis Summary */}
            <div>
              <h3 className="font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-accent" /> AI Insights & Progress
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">Excellent Hydration</p>
                    <p className="text-xs text-slate-500 mt-0.5">Your reported water intake of {profile.waterIntake}L/day is optimal for your body weight.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <FileText size={18} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">Recent Symptom Checks</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {symptomHistory.length > 0 
                        ? `You logged ${symptomHistory.length} symptom checks this week. Highest recorded risk: ${symptomHistory[0].riskLevel}.` 
                        : "No symptoms reported this week. Great job staying healthy!"}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Recommendations Block */}
          <div className="bg-blue-50/50 rounded-xl p-6 border border-blue-100">
            <h3 className="font-bold text-slate-800 mb-3 text-lg">Personalized Recommendations</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Based on your connected health profile and recent vitals, Carenova's AI suggests the following lifestyle adjustments to improve your health score over the next 30 days:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
              {profile.exercise === 'Never' || profile.exercise === 'Rarely' ? (
                <li>Incorporate at least 20 minutes of moderate cardiovascular exercise 3 times a week.</li>
              ) : (
                <li>Maintain your excellent exercise routine. Consider adding resistance training to improve bone density.</li>
              )}
              {profile.sleepHours < 7 && (
                <li>Your average sleep duration ({profile.sleepHours}h) is below optimal. Try adjusting your bedtime routine to achieve 7-8 hours.</li>
              )}
              {vitals.bloodPressureSys > 120 && (
                <li>Reduce dietary sodium intake to help manage your elevated systolic blood pressure.</li>
              )}
              <li>Schedule your annual physical examination, as you have no upcoming preventive checkups.</li>
            </ul>
          </div>
        </Card>
        </div>
      </motion.div>
    </motion.div>
  );
}
