import { forwardRef, type InputHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  hint?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, hint, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-semibold text-text-2 mb-1.5 uppercase tracking-wider">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-3">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={`
              w-full px-4 py-3.5 bg-bg border rounded-xl text-sm
              focus:outline-none focus:ring-4 transition-all placeholder:text-text-3
              ${icon ? 'pl-11' : ''}
              ${error
                ? 'border-rose focus:border-rose focus:ring-rose/10'
                : 'border-border focus:border-primary focus:ring-primary/10'
              }
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
            className="text-xs text-rose mt-1.5 font-medium">{error}</motion.p>
        )}
        {hint && !error && (
          <p className="text-xs text-text-3 mt-1.5">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
