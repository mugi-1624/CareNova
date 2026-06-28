import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || 'your email';
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return; // Prevent multiple chars
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.some(digit => !digit)) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/auth/reset');
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full relative"
    >
      <Link to="/auth/forgot" className="absolute -top-12 left-0 text-slate-500 hover:text-primary transition-colors flex items-center gap-1 text-sm font-medium">
        <ArrowLeft size={16} /> Back
      </Link>

      <div className="mb-10 text-center lg:text-left">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Verify Email</h2>
        <p className="text-slate-500">
          Enter the 6-digit code sent to <br/>
          <span className="font-bold text-slate-700">{email}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-2xl font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
            />
          ))}
        </div>

        <Button 
          type="submit" 
          variant="primary" 
          className="w-full h-12"
          isLoading={isLoading}
          disabled={otp.some(digit => !digit)}
          rightIcon={!isLoading && <CheckCircle2 size={18} />}
        >
          {isLoading ? 'Verifying...' : 'Verify Code'}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-600">
        Didn't receive the code?{' '}
        <button className="text-primary font-bold hover:underline">
          Resend
        </button>
      </p>
    </motion.div>
  );
}
