import { motion } from 'framer-motion';
import clsx from 'clsx';
import TrendIndicator from '../common/TrendIndicator';
import { cardHover } from '../../animations/variants';

export default function MetricCard({
  title,
  value,
  icon: Icon,
  trend,
  accent = 'cyan',
  index = 0,
}) {
  const accentMap = {
    cyan: {
      border: 'border-cyan-500/20',
      gradient: 'from-cyan-500/20 to-transparent',
      icon: 'text-cyan-400',
    },
    purple: {
      border: 'border-purple-500/20',
      gradient: 'from-purple-500/20 to-transparent',
      icon: 'text-purple-400',
    },
    indigo: {
      border: 'border-indigo-500/20',
      gradient: 'from-indigo-500/20 to-transparent',
      icon: 'text-indigo-400',
    },
    emerald: {
      border: 'border-emerald-500/20',
      gradient: 'from-emerald-500/20 to-transparent',
      icon: 'text-emerald-400',
    },
    amber: {
      border: 'border-amber-500/20',
      gradient: 'from-amber-500/20 to-transparent',
      icon: 'text-amber-400',
    },
  };

  const styles = accentMap[accent] ?? accentMap.cyan;

  return (
    <motion.div
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      custom={index}
      className={clsx(
        'glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-4',
        'border transition-all duration-300',
        styles.border
      )}
    >
      <div
        className={clsx(
          'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300',
          styles.gradient
        )}
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="relative"
      >
        <div className="mb-3 flex items-start justify-between">
          <div
            className={clsx(
              'flex h-9 w-9 items-center justify-center rounded-xl border bg-gradient-to-br',
              styles.border,
              styles.gradient,
              styles.icon
            )}
          >
            {Icon && <Icon className="h-4 w-4" />}
          </div>
          <TrendIndicator trend={trend} />
        </div>
        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">{title}</p>
        <motion.p
          key={value}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-1 font-mono text-xl font-semibold text-slate-100"
        >
          {value}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
