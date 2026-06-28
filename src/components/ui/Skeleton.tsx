import { cn } from '../../lib/utils';
import { motion, type HTMLMotionProps } from 'framer-motion';

export interface SkeletonProps extends HTMLMotionProps<"div"> {
  shape?: 'circle' | 'rectangle';
}

export function Skeleton({ className, shape = 'rectangle', ...props }: SkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0.5 }}
      animate={{ opacity: 1 }}
      transition={{
        repeat: Infinity,
        repeatType: "reverse",
        duration: 1,
        ease: "easeInOut"
      }}
      className={cn(
        'bg-slate-200',
        shape === 'circle' ? 'rounded-full' : 'rounded-xl',
        className
      )}
      {...props}
    />
  );
}
