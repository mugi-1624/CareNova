
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

export function AuthLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50 overflow-hidden">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-primary items-center justify-center overflow-hidden">
        {/* Background Gradients & Effects */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary to-purple opacity-90 z-10" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay z-0" />
        
        <div className="relative z-20 text-white p-12 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded-full" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">Carenova</h1>
            </div>
            
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              AI Powered Preventive Healthcare
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-12">
              Helping you detect health risks early through intelligent, data-driven preventive healthcare solutions.
            </p>
            
            <div className="flex gap-4">
              {/* Floating aesthetic elements */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="glass p-4 rounded-2xl flex items-center gap-4 w-64"
              >
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">❤️</span>
                </div>
                <div>
                  <div className="text-sm text-white/80">Heart Rate</div>
                  <div className="font-bold text-xl">72 BPM</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-white relative z-20">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
