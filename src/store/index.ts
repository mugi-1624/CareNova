import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// --- Types ---

export interface ProfileData {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  bloodGroup: string;
  medicalHistory: string;
  allergies: string;
  familyHistory: string;
  smoking: string;
  alcohol: string;
  exercise: string;
  waterIntake: number;
  sleepHours: number;
  stressLevel: string;
  occupation: string;
  lifestyle: string;
}

export interface VitalsData {
  heartRate: number;
  bloodPressureSys: number;
  bloodPressureDia: number;
  bloodSugar: number;
  oxygenLevel: number;
  temperature: number;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  morning: boolean;
  afternoon: boolean;
  night: boolean;
  beforeFood: boolean;
  reminderTime: string;
  history: { date: string; status: 'completed' | 'missed' | 'upcoming' }[];
}

export interface Appointment {
  id: string;
  doctor: string;
  specialization: string;
  hospital: string;
  date: string;
  time: string;
  reason: string;
  type: 'video' | 'physical';
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'reminder' | 'alert' | 'achievement' | 'water' | 'exercise' | 'appointment' | 'risk' | 'ai';
  read: boolean;
  date: string;
}

export interface SymptomAnalysis {
  id: string;
  date: string;
  symptoms: string[];
  conditions: { name: string; confidence: number }[];
  riskLevel: 'Low' | 'Medium' | 'High' | 'Severe';
  recommendation: string;
}

// Phase 3: Gamification
export interface Challenge {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  unit: string;
  points: number;
  icon: string;
  isCompleted: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

// Phase 3: Wearables
export interface WearableDevice {
  id: string;
  name: string;
  type: 'watch' | 'ring' | 'band';
  isConnected: boolean;
  battery: number;
  lastSync: string;
}

// --- Store Interface ---

interface HealthStore {
  profile: ProfileData;
  vitals: VitalsData;
  medications: Medication[];
  appointments: Appointment[];
  notifications: Notification[];
  symptomHistory: SymptomAnalysis[];
  
  // Phase 3 State
  healthPoints: number;
  streakDays: number;
  challenges: Challenge[];
  achievements: Achievement[];
  wearables: WearableDevice[];
  
  // Actions
  updateProfile: (data: Partial<ProfileData>) => void;
  updateVitals: (data: Partial<VitalsData>) => void;
  addMedication: (med: Omit<Medication, 'id' | 'history'>) => void;
  updateMedicationStatus: (medId: string, date: string, status: 'completed' | 'missed') => void;
  bookAppointment: (apt: Omit<Appointment, 'id' | 'status'>) => void;
  cancelAppointment: (id: string) => void;
  addNotification: (notif: Omit<Notification, 'id' | 'read' | 'date'>) => void;
  markNotificationRead: (id: string) => void;
  deleteNotification: (id: string) => void;
  addSymptomAnalysis: (analysis: Omit<SymptomAnalysis, 'id' | 'date'>) => void;
  
  // Phase 3 Actions
  updateChallengeProgress: (id: string, value: number) => void;
  toggleWearableConnection: (id: string) => void;
  
  // Computed values
  getBMI: () => number;
  getHealthScore: () => number;
}

// --- Initial Mock Data ---

const initialProfile: ProfileData = {
  name: 'Dr. Sarah Connor',
  age: 34,
  gender: 'Female',
  height: 170,
  weight: 65,
  bloodGroup: 'O+',
  medicalHistory: 'None',
  allergies: 'Penicillin',
  familyHistory: 'Diabetes (Father)',
  smoking: 'Never',
  alcohol: 'Occasional',
  exercise: '3-4 times/week',
  waterIntake: 2.5,
  sleepHours: 7.5,
  stressLevel: 'Moderate',
  occupation: 'Cardiologist',
  lifestyle: 'Active',
};

const initialVitals: VitalsData = {
  heartRate: 72,
  bloodPressureSys: 118,
  bloodPressureDia: 75,
  bloodSugar: 95,
  oxygenLevel: 98,
  temperature: 98.6,
};

const initialChallenges: Challenge[] = [
  { id: '1', title: 'Hydration Master', description: 'Drink 3 liters of water', target: 3, current: 2.5, unit: 'L', points: 50, icon: 'Droplets', isCompleted: false },
  { id: '2', title: 'Step Goal', description: 'Walk 10,000 steps', target: 10000, current: 8432, unit: 'steps', points: 100, icon: 'Activity', isCompleted: false },
  { id: '3', title: 'Deep Sleep', description: 'Get 8 hours of sleep', target: 8, current: 7.5, unit: 'hrs', points: 80, icon: 'Moon', isCompleted: false },
];

const initialAchievements: Achievement[] = [
  { id: '1', title: 'Healthy Starter', description: 'Completed your profile.', icon: 'Star', unlockedAt: new Date().toISOString() },
  { id: '2', title: 'Consistency King', description: 'Hit a 7 day streak.', icon: 'Flame', unlockedAt: new Date().toISOString() },
  { id: '3', title: 'Fitness Hero', description: 'Burned 5000 active calories in a week.', icon: 'Zap' },
];

const initialWearables: WearableDevice[] = [
  { id: 'w1', name: 'Apple Watch Series 9', type: 'watch', isConnected: true, battery: 84, lastSync: 'Just now' },
  { id: 'w2', name: 'Oura Ring Gen 3', type: 'ring', isConnected: false, battery: 42, lastSync: '2 days ago' },
];

// --- Store Creation ---

export const useHealthStore = create<HealthStore>()(
  persist(
    (set, get) => ({
      profile: initialProfile,
      vitals: initialVitals,
      medications: [],
      appointments: [],
      notifications: [],
      symptomHistory: [],
      
      // Phase 3
      healthPoints: 1250,
      streakDays: 14,
      challenges: initialChallenges,
      achievements: initialAchievements,
      wearables: initialWearables,

      updateProfile: (data) => set((state) => ({ profile: { ...state.profile, ...data } })),
      
      updateVitals: (data) => set((state) => {
        const newVitals = { ...state.vitals, ...data };
        return { vitals: newVitals };
      }),

      addMedication: (med) => set((state) => ({
        medications: [...state.medications, { ...med, id: Math.random().toString(36).substr(2, 9), history: [] }]
      })),

      updateMedicationStatus: (medId, date, status) => set((state) => ({
        medications: state.medications.map(m => m.id === medId ? {
          ...m,
          history: [...m.history.filter(h => h.date !== date), { date, status }]
        } : m)
      })),

      bookAppointment: (apt) => set((state) => ({
        appointments: [...state.appointments, { ...apt, id: Math.random().toString(36).substr(2, 9), status: 'upcoming' }]
      })),

      cancelAppointment: (id) => set((state) => ({
        appointments: state.appointments.map(a => a.id === id ? { ...a, status: 'cancelled' } : a)
      })),

      addNotification: (notif) => set((state) => ({
        notifications: [{ ...notif, id: Math.random().toString(36).substr(2, 9), read: false, date: new Date().toISOString() }, ...state.notifications]
      })),

      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      })),
      
      deleteNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      })),

      addSymptomAnalysis: (analysis) => set((state) => ({ 
        symptomHistory: [{ ...analysis, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString() }, ...state.symptomHistory] 
      })),
      
      // Phase 3 Implementations
      updateChallengeProgress: (id, value) => set((state) => {
        const challenges = state.challenges.map(c => {
          if (c.id === id) {
            const current = Math.min(c.target, c.current + value);
            const isCompleted = current >= c.target;
            
            // Give points if newly completed
            if (isCompleted && !c.isCompleted) {
              setTimeout(() => get().addNotification({
                title: 'Challenge Completed!',
                message: `You earned ${c.points} Health Points.`,
                type: 'achievement'
              }), 500);
            }
            
            return { ...c, current, isCompleted };
          }
          return c;
        });
        
        // Calculate new total points
        const pointsEarned = state.challenges.find(c => c.id === id && !c.isCompleted && c.current + value >= c.target)?.points || 0;
        
        return { challenges, healthPoints: state.healthPoints + pointsEarned };
      }),

      toggleWearableConnection: (id) => set((state) => ({
        wearables: state.wearables.map(w => w.id === id ? { 
          ...w, 
          isConnected: !w.isConnected, 
          lastSync: !w.isConnected ? 'Just now' : w.lastSync 
        } : w)
      })),

      getBMI: () => {
        const { height, weight } = get().profile;
        if (!height || !weight) return 0;
        const heightM = height / 100;
        return Number((weight / (heightM * heightM)).toFixed(1));
      },

      getHealthScore: () => {
        const { profile, vitals, streakDays } = get();
        let score = 100;
        
        const bmi = get().getBMI();
        if (bmi < 18.5 || bmi > 25) score -= 10;
        if (bmi >= 30) score -= 10;
        if (profile.smoking === 'Regular') score -= 15;
        if (profile.exercise === 'Rarely' || profile.exercise === 'Never') score -= 10;
        if (vitals.bloodPressureSys > 130) score -= 10;
        
        // Bonus for streak
        if (streakDays > 7) score += 5;
        
        return Math.max(0, Math.min(100, score));
      }
    }),
    {
      name: 'carenova-storage', // localStorage key
    }
  )
);
