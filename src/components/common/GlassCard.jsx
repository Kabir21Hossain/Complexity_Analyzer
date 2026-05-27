import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className,
  hover = true,
  glow,
  ...motionProps
}) {
  return (
    <motion.div
      className={clsx(
        'glass-card rounded-2xl',
        hover && 'glass-card-hover transition-all duration-300',
        glow === 'cyan' && 'neon-glow-cyan',
        glow === 'purple' && 'neon-glow-purple',
        className
      )}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
