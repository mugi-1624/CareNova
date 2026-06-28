import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

export interface CardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  children: ReactNode;
  hoverEffect?: 'none' | 'lift' | 'glow' | 'tilt';
  className?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, hoverEffect = 'glow', className, ...props }, ref) => {
    
    // Removed 3D tilt, continuous floating, and excessive scaling
    // Only keeping gentle shadow/glow on hover for premium medical feel.
    
    const baseStyles = 'glass-card bg-white/70 rounded-2xl p-6 transition-all duration-300 ease-in-out';
    
    const hoverStyles = {
      none: '',
      lift: 'hover:shadow-lg hover:-translate-y-0.5', // Minimized lift
      glow: 'hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:bg-white/80',
      tilt: 'hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:bg-white/80', // Fallback
    };

    return (
      <motion.div 
        ref={ref}
        className={cn(baseStyles, hoverStyles[hoverEffect], className)}
        {...props}
      >
        <div className="relative z-10">
          {children as ReactNode}
        </div>
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
