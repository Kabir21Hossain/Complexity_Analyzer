import clsx from 'clsx';
import { FiTrendingDown, FiTrendingUp, FiMinus } from 'react-icons/fi';

const config = {
  up: { icon: FiTrendingUp, className: 'text-emerald-400', label: 'Good' },
  down: { icon: FiTrendingDown, className: 'text-rose-400', label: 'Needs work' },
  neutral: { icon: FiMinus, className: 'text-slate-500', label: 'Moderate' },
};

export default function TrendIndicator({ trend = 'neutral' }) {
  const { icon: Icon, className, label } = config[trend] ?? config.neutral;

  return (
    <span
      className={clsx('inline-flex items-center gap-0.5 text-[10px] font-medium', className)}
      title={label}
    >
      <Icon className="h-3 w-3" />
    </span>
  );
}
