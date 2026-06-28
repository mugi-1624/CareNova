import { useState, useRef } from 'react';
import type { ReactNode, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  leftIcon, 
  rightIcon, 
  children,
  onClick,
  ...props 
}: ButtonProps) {
  const [ripples, setRipples] = useState<{ x: number, y: number, id: number }[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const baseStyles = 'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden relative';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-700 shadow-lg shadow-primary/30 hover:shadow-primary/50 focus:ring-primary/50',
    secondary: 'bg-secondary text-white hover:bg-cyan-600 shadow-lg shadow-secondary/30 hover:shadow-secondary/50 focus:ring-secondary/50',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900',
    glass: 'bg-white/40 backdrop-blur-xl border border-white/60 text-slate-800 hover:bg-white/60 shadow-[0_4px_16px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgb(0,0,0,0.08)]',
    danger: 'bg-danger text-white hover:bg-red-600 shadow-lg shadow-danger/30 hover:shadow-danger/50 focus:ring-danger/50',
    outline: 'bg-transparent text-slate-700 border-2 border-slate-200 hover:border-primary hover:text-primary',
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg font-semibold',
  };

  const createRipple = (event: MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const newRipple = { x, y, id: Date.now() };
    setRipples(prev => [...prev, newRipple]);

    if (onClick) {
      onClick(event as any);
    }
  };

  const handleAnimationEnd = (id: number) => {
    setRipples(prev => prev.filter(ripple => ripple.id !== id));
  };

  return (
    <motion.button
      ref={buttonRef}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={isLoading || props.disabled}
      onClick={createRipple}
      {...props}
    >
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-[ripple-animation_600ms_linear] pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: Math.max(buttonRef.current?.clientWidth || 0, buttonRef.current?.clientHeight || 0),
            height: Math.max(buttonRef.current?.clientWidth || 0, buttonRef.current?.clientHeight || 0),
          }}
          onAnimationEnd={() => handleAnimationEnd(ripple.id)}
        />
      ))}
      
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
      <span className="relative z-10">{children as ReactNode}</span>
      {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </motion.button>
  );
}
