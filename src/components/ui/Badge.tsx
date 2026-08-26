import { motion } from 'framer-motion';

type BadgeVariant = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'bg-primary-50 text-primary',
  success: 'bg-emerald-light text-emerald-700',
  danger: 'bg-rose-light text-rose',
  warning: 'bg-accent-light text-amber-700',
  info: 'bg-blue-50 text-blue-600',
  neutral: 'bg-bg-2 text-text-2',
};

const dotStyles: Record<BadgeVariant, string> = {
  primary: 'bg-primary',
  success: 'bg-emerald',
  danger: 'bg-rose',
  warning: 'bg-accent',
  info: 'bg-blue-500',
  neutral: 'bg-text-3',
};

export default function Badge({ variant = 'primary', dot = false, icon, children, className = '' }: BadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {dot && <span className={`w-2 h-2 rounded-full ${dotStyles[variant]}`} />}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </motion.span>
  );
}
