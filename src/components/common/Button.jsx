import clsx from 'clsx';
import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white border-cyan-500/30 shadow-lg shadow-cyan-500/10',
  secondary:
    'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10 hover:border-white/20',
  ghost: 'bg-transparent hover:bg-white/5 text-slate-400 hover:text-slate-200 border-transparent',
  danger: 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border-rose-500/20',
};

/**
 * Reusable toolbar button
 */
export default function Button({
  children,
  variant = 'secondary',
  className,
  icon: Icon,
  loading,
  disabled,
  ...props
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      className={clsx(
        'inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none',
        variants[variant],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : (
        Icon && <Icon className="h-3.5 w-3.5 shrink-0" />
      )}
      {children}
    </motion.button>
  );
}
