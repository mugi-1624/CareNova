import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useHealthStore } from '../store';
import { Trophy, Flame, Droplets, Activity, Moon, Star, Zap, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const iconMap: any = {
  Droplets, Activity, Moon, Star, Flame, Zap
};

export function Challenges() {
  const { challenges, achievements, healthPoints, streakDays, updateChallengeProgress } = useHealthStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  } as any;

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8 pb-12">
      
      {/* Header with Stats */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-[32px] text-white shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse" />
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse animation-delay-2000" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2 text-primary/80">
            <Trophy size={24} />
            <span className="font-bold tracking-widest uppercase text-sm">Health Gamification</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Level Up Your Health</h1>
          <p className="text-slate-400 max-w-md text-lg">Complete daily challenges to earn points, build streaks, and unlock achievements.</p>
        </div>

        <div className="flex gap-4 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 text-center min-w-[120px]">
            <Flame size={28} className="text-orange-500 mx-auto mb-1" />
            <div className="text-3xl font-bold">{streakDays}</div>
            <div className="text-xs text-white/50 uppercase tracking-widest mt-1">Day Streak</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 text-center min-w-[120px]">
            <Star size={28} className="text-yellow-400 mx-auto mb-1" />
            <div className="text-3xl font-bold">{healthPoints}</div>
            <div className="text-xs text-white/50 uppercase tracking-widest mt-1">Total Points</div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Daily Challenges */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold text-slate-800">Daily Challenges</h2>
          </motion.div>
          
          <div className="space-y-4">
            {challenges.map(challenge => {
              const Icon = iconMap[challenge.icon] || Activity;
              const progressPct = (challenge.current / challenge.target) * 100;
              
              return (
                <motion.div key={challenge.id} variants={itemVariants}>
                  <Card className={cn(
                    "relative overflow-hidden transition-all duration-500",
                    challenge.isCompleted ? "bg-primary/5 border-primary/20" : ""
                  )}>
                    {challenge.isCompleted && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                    )}
                    
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner",
                          challenge.isCompleted ? "bg-primary text-white" : "bg-slate-100 text-slate-500"
                        )}>
                          <Icon size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800 text-lg">{challenge.title}</h3>
                          <p className="text-sm text-slate-500">{challenge.description}</p>
                        </div>
                      </div>
                      <div className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                        <Star size={12} className="fill-yellow-500" /> {challenge.points} pts
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span className={challenge.isCompleted ? "text-primary" : "text-slate-600"}>
                          {challenge.current} / {challenge.target} {challenge.unit}
                        </span>
                        <span className="text-slate-400">{Math.floor(progressPct)}%</span>
                      </div>
                      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPct}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={cn(
                            "h-full rounded-full relative",
                            challenge.isCompleted ? "bg-primary" : "bg-gradient-to-r from-blue-400 to-blue-600"
                          )}
                        />
                      </div>
                    </div>

                    {!challenge.isCompleted && (
                      <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => updateChallengeProgress(challenge.id, challenge.target * 0.25)}>
                          +25%
                        </Button>
                        <Button variant="primary" size="sm" onClick={() => updateChallengeProgress(challenge.id, challenge.target)}>
                          Complete
                        </Button>
                      </div>
                    )}
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-800">Achievements</h2>
              <button className="text-primary text-sm font-medium hover:underline flex items-center">
                View All <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement) => {
              const Icon = iconMap[achievement.icon] || Star;
              const isUnlocked = !!achievement.unlockedAt;

              return (
                <motion.div key={achievement.id} variants={itemVariants}>
                  <Card hoverEffect="glow" className={cn(
                    "text-center p-6 h-full flex flex-col items-center justify-center",
                    !isUnlocked && "opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
                  )}>
                    <div className={cn(
                      "w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-xl",
                      isUnlocked ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white" : "bg-slate-200 text-slate-400"
                    )}>
                      <Icon size={32} />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">{achievement.title}</h3>
                    <p className="text-xs text-slate-500">{achievement.description}</p>
                    
                    {isUnlocked && (
                      <div className="mt-3 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-full">
                        Unlocked
                      </div>
                    )}
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
