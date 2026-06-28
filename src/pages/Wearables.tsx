import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useHealthStore } from '../store';
import { Watch, Smartphone, Activity, BatteryFull, RefreshCw, CheckCircle2, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export function Wearables() {
  const { wearables, toggleWearableConnection } = useHealthStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-5xl mx-auto space-y-8 pb-12">
      
      <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto mb-12">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
          <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-primary/20 text-primary">
            <Watch size={40} />
          </div>
          <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md border border-slate-100 text-slate-500">
            <Smartphone size={20} />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-slate-800 tracking-tight mb-4">Device Integration</h1>
        <p className="text-slate-500 text-lg">Connect your smartwatches and fitness trackers to sync real-time health data directly into Carenova's AI engine.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Connected Devices */}
        {wearables.map(device => (
          <motion.div key={device.id} variants={itemVariants}>
            <Card hoverEffect="lift" className={cn(
              "relative overflow-hidden h-full flex flex-col transition-all duration-500",
              device.isConnected ? "border-primary/50 shadow-[0_0_30px_rgba(37,99,235,0.1)]" : "border-slate-200 opacity-70 grayscale"
            )}>
              {device.isConnected && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              )}
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner",
                  device.type === 'watch' ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-600'
                )}>
                  {device.type === 'watch' ? <Watch size={28} /> : <Activity size={28} />}
                </div>
                
                {device.isConnected && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Connected
                  </div>
                )}
              </div>

              <h2 className="text-xl font-bold text-slate-800 mb-1 relative z-10">{device.name}</h2>
              
              {device.isConnected ? (
                <div className="space-y-4 mb-6 relative z-10 flex-1">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <RefreshCw size={14} className="animate-spin-slow text-primary" /> Last synced: {device.lastSync}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <BatteryFull size={16} className={device.battery > 20 ? 'text-green-500' : 'text-danger'} /> Battery: {device.battery}%
                  </div>
                  <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-2">
                    <div className="text-center">
                      <div className="text-xs text-slate-400">Heart</div>
                      <div className="font-bold text-slate-700 text-sm flex items-center justify-center gap-1"><CheckCircle2 size={12} className="text-primary"/> Sync</div>
                    </div>
                    <div className="text-center border-l border-r border-slate-100">
                      <div className="text-xs text-slate-400">Sleep</div>
                      <div className="font-bold text-slate-700 text-sm flex items-center justify-center gap-1"><CheckCircle2 size={12} className="text-primary"/> Sync</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-slate-400">Steps</div>
                      <div className="font-bold text-slate-700 text-sm flex items-center justify-center gap-1"><CheckCircle2 size={12} className="text-primary"/> Sync</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mb-6 relative z-10 flex-1 text-slate-500 text-sm">
                  Device is disconnected. Click to pair and resume syncing your health data.
                </div>
              )}

              <Button 
                variant={device.isConnected ? 'outline' : 'primary'} 
                className="w-full relative z-10"
                onClick={() => toggleWearableConnection(device.id)}
              >
                {device.isConnected ? 'Disconnect' : 'Connect Device'}
              </Button>
            </Card>
          </motion.div>
        ))}

        {/* Add New Device Prototype */}
        <motion.div variants={itemVariants}>
          <Card hoverEffect="lift" className="h-full border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-center p-8 group cursor-pointer hover:border-primary/50 transition-colors">
            <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 group-hover:text-primary transition-transform">
              <Plus size={32} className="text-slate-400 group-hover:text-primary transition-colors" />
            </div>
            <h3 className="font-bold text-slate-700 mb-2">Add New Device</h3>
            <p className="text-sm text-slate-500 mb-6">Support for Garmin, Mi Band, and medical Bluetooth devices.</p>
            <Button variant="ghost">Browse Compatible Devices</Button>
          </Card>
        </motion.div>
      </div>

    </motion.div>
  );
}
