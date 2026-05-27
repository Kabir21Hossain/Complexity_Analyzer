import clsx from 'clsx';
import { motion } from 'framer-motion';

const variants = {
  default:
    'text-slate-400 hover:text-slate-200 hover:bg-white/[0.08] border-transparent',
  active: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  danger: 'text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border-transparent',
};

/**
 * Compact square icon button for toolbars
 */
export default function IconButton({
  icon: Icon,
  label,
  variant = 'default',
  active,
  className,
  ...props
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      title={label}
      aria-label={label}
      className={clsx(
        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors duration-150',
        active ? variants.active : variants[variant] ?? variants.default,
        className
      )}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4" />}
    </motion.button>
  );
}
