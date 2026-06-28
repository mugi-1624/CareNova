import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { useHealthStore } from '../store';
import { Calendar, Clock, Video, Building2, User } from 'lucide-react';

export function Appointments() {
  const { appointments, bookAppointment, cancelAppointment } = useHealthStore();
  const [showBooking, setShowBooking] = useState(false);
  
  const [formData, setFormData] = useState({
    doctor: '',
    specialization: 'General Physician',
    hospital: '',
    date: '',
    time: '',
    reason: '',
    type: 'physical' as 'physical' | 'video'
  });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    bookAppointment(formData);
    setShowBooking(false);
    setFormData({ doctor: '', specialization: 'General Physician', hospital: '', date: '', time: '', reason: '', type: 'physical' });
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
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Appointments</h1>
          <p className="text-slate-500 mt-1">Manage your consultations and hospital visits.</p>
        </div>
        <Button variant="primary" leftIcon={<Calendar size={18} />} onClick={() => setShowBooking(!showBooking)}>
          {showBooking ? 'Cancel Booking' : 'Book Appointment'}
        </Button>
      </motion.div>

      {showBooking && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
          <Card className="bg-white border-primary/20 p-6 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <h2 className="font-bold text-xl mb-6 text-slate-800 relative z-10">Book New Appointment</h2>
            
            <form onSubmit={handleBook} className="space-y-4 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Doctor Name</label>
                  <Input required placeholder="e.g. Dr. Jane Smith" value={formData.doctor} onChange={e => setFormData({...formData, doctor: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Specialization</label>
                  <select 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    value={formData.specialization}
                    onChange={e => setFormData({...formData, specialization: e.target.value})}
                  >
                    <option>General Physician</option>
                    <option>Cardiologist</option>
                    <option>Dermatologist</option>
                    <option>Neurologist</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Hospital / Clinic</label>
                  <Input required placeholder="e.g. Carenova Central" value={formData.hospital} onChange={e => setFormData({...formData, hospital: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Consultation Type</label>
                  <div className="flex gap-4 mt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="type" checked={formData.type === 'physical'} onChange={() => setFormData({...formData, type: 'physical'})} className="text-primary focus:ring-primary" />
                      <span className="text-slate-700 flex items-center gap-1"><Building2 size={16}/> Physical Visit</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="type" checked={formData.type === 'video'} onChange={() => setFormData({...formData, type: 'video'})} className="text-primary focus:ring-primary" />
                      <span className="text-slate-700 flex items-center gap-1"><Video size={16}/> Video Consult</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Date</label>
                  <Input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 ml-1">Time</label>
                  <Input required type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 ml-1">Reason for Visit</label>
                <Input required placeholder="Briefly describe your symptoms or reason for visit" value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
              </div>

              <div className="pt-4">
                <Button type="submit" variant="primary">Confirm Booking</Button>
              </div>
            </form>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {appointments.length === 0 ? (
          <motion.div variants={itemVariants} className="text-center py-12 text-slate-500 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <Calendar size={48} className="mx-auto mb-4 opacity-50" />
            <p>No appointments scheduled.</p>
          </motion.div>
        ) : (
          appointments.map(apt => (
            <motion.div key={apt.id} variants={itemVariants}>
              <Card hoverEffect="lift" className={`flex flex-col md:flex-row justify-between gap-6 ${apt.status === 'cancelled' ? 'opacity-60 bg-slate-50' : ''}`}>
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <User size={32} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-lg text-slate-800">{apt.doctor}</h3>
                      <Badge variant={apt.status === 'upcoming' ? 'primary' : apt.status === 'cancelled' ? 'danger' : 'gray'} size="sm">
                        {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-500 mb-3">{apt.specialization} • {apt.hospital}</p>
                    <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-700">
                      <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg">
                        <Calendar size={14} className="text-slate-500" /> {apt.date}
                      </span>
                      <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg">
                        <Clock size={14} className="text-slate-500" /> {apt.time}
                      </span>
                      <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg">
                        {apt.type === 'video' ? <Video size={14} className="text-slate-500" /> : <Building2 size={14} className="text-slate-500" />}
                        {apt.type === 'video' ? 'Video Consult' : 'Physical Visit'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-center md:justify-start gap-2">
                  {apt.status === 'upcoming' && (
                    <>
                      <Button variant="outline" size="sm" onClick={() => cancelAppointment(apt.id)}>Cancel</Button>
                      <Button variant="primary" size="sm">Reschedule</Button>
                    </>
                  )}
                </div>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
