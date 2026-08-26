import { motion, type HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';

interface CardProps extends HTMLMotionProps<'div'> {
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
  children: React.ReactNode;
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ hover = false, padding = 'md', border = true, className = '', children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { scale: 1.01, y: -2 } : undefined}
        whileTap={hover ? { scale: 0.995 } : undefined}
        transition={{ duration: 0.2 }}
        className={`
          bg-surface rounded-2xl
          ${border ? 'border border-border/50' : ''}
          ${hover ? 'hover:shadow-lg hover:border-primary/20 cursor-pointer transition-shadow duration-300' : 'shadow-sm'}
          ${paddingStyles[padding]}
          ${className}
        `}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
export default Card;
