import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { useHealthStore } from '../store';
import { Pill, Activity, Calendar, Trophy, FileText, Bell } from 'lucide-react';
import { format, subDays } from 'date-fns';

export function Timeline() {
  const { appointments, symptomHistory, achievements } = useHealthStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  // Compile a unified timeline from the store
  const rawEvents: any[] = [];
  
  appointments.forEach(apt => {
    rawEvents.push({
      id: `apt-${apt.id}`,
      type: 'appointment',
      date: new Date(apt.date),
      title: `Appointment with ${apt.doctor}`,
      desc: `${apt.specialization} at ${apt.hospital}`,
      icon: Calendar,
      color: 'bg-primary text-white'
    });
  });

  symptomHistory.forEach(symp => {
    rawEvents.push({
      id: `symp-${symp.id}`,
      type: 'symptom',
      date: new Date(symp.date),
      title: `AI Symptom Check`,
      desc: `Risk Level: ${symp.riskLevel}. Symptoms: ${symp.symptoms.join(', ')}`,
      icon: Activity,
      color: symp.riskLevel === 'Severe' ? 'bg-danger text-white' : 'bg-warning text-white'
    });
  });

  achievements.filter(a => a.unlockedAt).forEach(ach => {
    rawEvents.push({
      id: `ach-${ach.id}`,
      type: 'achievement',
      date: new Date(ach.unlockedAt!),
      title: `Achievement Unlocked!`,
      desc: `Earned the "${ach.title}" badge.`,
      icon: Trophy,
      color: 'bg-accent text-white'
    });
  });

  // Mock some older data for visual density
  rawEvents.push({
    id: 'mock-1',
    type: 'report',
    date: subDays(new Date(), 2),
    title: 'Monthly Health Report Generated',
    desc: 'Your overall health score improved by 5 points.',
    icon: FileText,
    color: 'bg-blue-500 text-white'
  });
  
  rawEvents.push({
    id: 'mock-2',
    type: 'medication',
    date: subDays(new Date(), 1),
    title: 'Prescription Renewed',
    desc: 'Vitamin D3 (1000 IU) prescription renewed for 3 months.',
    icon: Pill,
    color: 'bg-green-500 text-white'
  });

  // Sort by date descending
  const sortedEvents = rawEvents.sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-8 pb-12">
      
      <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-slate-800 tracking-tight mb-4">Health Timeline</h1>
        <p className="text-slate-500 text-lg">A chronological log of your entire healthcare journey, AI analyses, and achievements.</p>
      </motion.div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent transform md:-translate-x-1/2" />

        <div className="space-y-8 relative z-10">
          {sortedEvents.map((event, index) => {
            const isEven = index % 2 === 0;
            const Icon = event.icon;

            return (
              <motion.div key={event.id} variants={itemVariants} className={`flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} gap-6 md:gap-12`}>
                
                {/* Content */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:text-left' : 'md:text-right'} pl-24 md:pl-0`}>
                  <Card hoverEffect="lift" className="inline-block w-full max-w-md bg-white/80">
                    <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider flex items-center gap-2 justify-start md:justify-end">
                      {!isEven && <span className="hidden md:inline">{format(event.date, 'MMM dd, yyyy - h:mm a')}</span>}
                      {isEven && <span className="md:hidden">{format(event.date, 'MMM dd, yyyy - h:mm a')}</span>}
                      <Bell size={14} className={isEven ? 'md:hidden' : 'hidden md:block'} />
                      {isEven && <span className="hidden md:inline">{format(event.date, 'MMM dd, yyyy - h:mm a')}</span>}
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1">{event.title}</h3>
                    <p className="text-sm text-slate-500">{event.desc}</p>
                  </Card>
                </div>

                {/* Center Icon */}
                <div className="absolute left-4 md:left-1/2 w-12 h-12 rounded-full border-4 border-slate-50 shadow-xl flex items-center justify-center z-20 md:-translate-x-1/2 shrink-0" style={{ transform: 'translateY(10px)' }}>
                  <div className={`w-full h-full rounded-full flex items-center justify-center ${event.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                {/* Empty Space for alignment on Desktop */}
                <div className="hidden md:block w-1/2" />

              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.div>
  );
}
