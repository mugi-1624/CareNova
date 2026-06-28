import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call for sending reset link
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      // Wait a moment then navigate to OTP
      setTimeout(() => {
        navigate('/auth/otp', { state: { email } });
      }, 2500);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full relative"
    >
      <Link to="/auth/login" className="absolute -top-12 left-0 text-slate-500 hover:text-primary transition-colors flex items-center gap-1 text-sm font-medium">
        <ArrowLeft size={16} /> Back to login
      </Link>

      <AnimatePresence mode="wait">
        {!isSent ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <div className="mb-10 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Forgot Password?</h2>
              <p className="text-slate-500">No worries, we'll send you reset instructions.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 ml-1">Email Address</label>
                <Input 
                  type="email" 
                  placeholder="Enter your registered email" 
                  icon={Mail} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                className="w-full h-12"
                isLoading={isLoading}
                rightIcon={!isLoading && <ArrowRight size={18} />}
              >
                {isLoading ? 'Sending...' : 'Send Recovery Code'}
              </Button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6 relative">
              <div className="absolute inset-0 border-4 border-success/20 rounded-full animate-ping"></div>
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Code Sent!</h2>
            <p className="text-slate-500 mb-6">
              We have sent a 6-digit recovery code to <br/>
              <span className="font-bold text-slate-700">{email}</span>
            </p>
            <p className="text-sm text-slate-400 animate-pulse">Redirecting to verification...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
