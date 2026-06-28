
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Activity, Shield, ArrowRight, Brain, ActivitySquare } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden font-sans">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 font-bold text-2xl tracking-tight text-slate-800">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
            C
          </div>
          Carenova
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/auth/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link to="/auth/signup">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Background Decorative Blobs */}
        <div className="absolute top-20 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 right-20 w-96 h-96 bg-cyan-400/20 rounded-full blur-[100px] -z-10" />

        <div className="flex-1 text-center lg:text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Introducing Carenova AI v2.0
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-800 tracking-tight leading-[1.1] mb-6">
              AI Powered <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-500">
                Preventive Healthcare
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Helping people detect health risks early through intelligent, data-driven preventive healthcare solutions. Get personalized insights based on your unique profile.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/auth/signup">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight size={20} />}>
                  Start Your Journey
                </Button>
              </Link>
              <Button variant="glass" size="lg">
                View Live Demo
              </Button>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-slate-200 z-${10-i}`} />
                  ))}
                </div>
                <span>Joined by 10,000+ users</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-yellow-400">★★★★★</div>
                <span>4.9/5 Rating</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Illustration / Graphics */}
        <div className="flex-1 relative w-full max-w-lg lg:max-w-none z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main App Mockup Placeholder */}
            <div className="glass rounded-[2rem] p-4 relative shadow-2xl">
              <div className="w-full aspect-[4/3] bg-slate-100 rounded-[1.5rem] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                  alt="Dashboard Preview" 
                  className="w-full h-full object-cover opacity-80 mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
              
              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-12 top-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Activity size={24} />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Health Score</div>
                  <div className="font-bold text-xl text-slate-800">92/100</div>
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-8 bottom-20 bg-white p-4 rounded-2xl shadow-xl"
              >
                <div className="text-xs text-slate-500 mb-2">AI Prediction</div>
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Brain size={18} />
                  <span>All Systems Optimal</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Preview */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Enterprise Grade Healthcare Technology</h2>
            <p className="text-slate-600 text-lg">We combine advanced AI models with intuitive design to provide the most comprehensive health analysis.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ActivitySquare, title: 'Real-time Monitoring', desc: 'Connect your devices for 24/7 health tracking with instant anomaly detection.' },
              { icon: Brain, title: 'AI Predictive Analysis', desc: 'Our models predict potential health risks before they become serious issues.' },
              { icon: Shield, title: 'Bank-grade Security', desc: 'Your health data is encrypted and HIPAA compliant. You control who sees what.' },
            ].map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card hoverEffect="lift" className="h-full border-slate-100 bg-slate-50/50">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <feat.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{feat.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Placeholder */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center text-sm border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <div className="flex items-center gap-2 font-bold text-xl text-white mb-6">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm">
              C
            </div>
            Carenova
          </div>
          <p>© 2026 Carenova Inc. All rights reserved.</p>
          <p className="mt-2 text-xs">For demonstration purposes only.</p>
        </div>
      </footer>
    </div>
  );
}
