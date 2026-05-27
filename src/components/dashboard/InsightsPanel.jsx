import { motion } from 'framer-motion';
import clsx from 'clsx';
import GlassCard from '../common/GlassCard';
import { INSIGHT_STYLES } from '../../utils/insightsGenerator';
import { fadeInUp, staggerContainer } from '../../animations/variants';
import { HiSparkles } from 'react-icons/hi2';

export default function InsightsPanel({ insights }) {
  if (!insights?.length) return null;

  return (
    <GlassCard className="p-4" glow="purple">
      <div className="mb-4 flex items-center gap-2">
        <HiSparkles className="h-4 w-4 text-purple-400" />
        <h3 className="text-sm font-semibold text-slate-200">AI Insights</h3>
        <span className="ml-auto rounded-full bg-purple-500/10 px-2 py-0.5 text-[10px] text-purple-400">
          {insights.length} findings
        </span>
      </div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-2"
      >
        {insights.map((insight, i) => {
          const style = INSIGHT_STYLES[insight.type] ?? INSIGHT_STYLES.info;
          const Icon = insight.icon;

          return (
            <motion.li
              key={insight.id}
              variants={fadeInUp}
              custom={i}
              className={clsx(
                'group flex items-start gap-3 rounded-xl border bg-white/[0.02] p-3',
                'transition-all duration-200 hover:bg-white/[0.04] hover:translate-x-0.5',
                style.border
              )}
            >
              <span className={clsx('mt-1.5 h-2 w-2 shrink-0 rounded-full', style.dot)} />
              {Icon && (
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 group-hover:text-slate-400" />
              )}
              <p className="text-xs leading-relaxed text-slate-400 group-hover:text-slate-300">
                {insight.text}
              </p>
            </motion.li>
          );
        })}
      </motion.ul>
    </GlassCard>
  );
}
