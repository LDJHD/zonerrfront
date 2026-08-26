import { motion } from 'framer-motion';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  firstName: string;
  lastName: string;
  size?: AvatarSize;
  online?: boolean;
  gradient?: boolean;
  className?: string;
}

const sizeStyles: Record<AvatarSize, { container: string; text: string; ring: string; dot: string }> = {
  xs: { container: 'w-8 h-8', text: 'text-[10px]', ring: '', dot: 'w-2.5 h-2.5 border-[2px]' },
  sm: { container: 'w-10 h-10', text: 'text-xs', ring: '', dot: 'w-3 h-3 border-2' },
  md: { container: 'w-11 h-11', text: 'text-sm', ring: 'ring-2 ring-primary/10', dot: 'w-3.5 h-3.5 border-[3px]' },
  lg: { container: 'w-14 h-14', text: 'text-sm', ring: 'ring-2 ring-primary/10', dot: 'w-4 h-4 border-[3px]' },
  xl: { container: 'w-24 h-24', text: 'text-3xl', ring: 'ring-2 ring-primary/10', dot: 'w-5 h-5 border-[3px]' },
};

export default function Avatar({ firstName, lastName, size = 'md', online, gradient = true, className = '' }: AvatarProps) {
  const s = sizeStyles[size];
  const initials = `${firstName?.[0] || ''}${lastName?.[0] || ''}`;

  return (
    <div className={`relative shrink-0 ${className}`}>
      <motion.div whileHover={{ scale: 1.05 }}
        className={`
          ${s.container} rounded-full flex items-center justify-center
          ${gradient
            ? 'bg-gradient-to-br from-primary/20 to-primary/5'
            : 'bg-gradient-to-br from-primary to-primary-dark'
          }
          ${s.ring}
        `}
      >
        <span className={`font-bold ${gradient ? 'text-primary' : 'text-white'} ${s.text}`}>
          {initials}
        </span>
      </motion.div>
      {online !== undefined && (
        <div className={`absolute -bottom-0.5 -right-0.5 ${s.dot} rounded-full border-surface ${online ? 'bg-emerald' : 'bg-text-3/30'}`} />
      )}
    </div>
  );
}
