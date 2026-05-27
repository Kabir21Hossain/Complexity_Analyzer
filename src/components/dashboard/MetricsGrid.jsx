import {
  FiClock,
  FiDatabase,
  FiGitBranch,
  FiTool,
  FiBookOpen,
  FiBox,
  FiRepeat,
  FiGitMerge,
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import MetricCard from './MetricCard';
import { getTrend } from '../../utils/complexityAnalyzer';
import { staggerContainer } from '../../animations/variants';

export default function MetricsGrid({ analysis }) {
  if (!analysis) return null;

  const cards = [
    {
      title: 'Time Complexity',
      value: analysis.timeComplexity,
      icon: FiClock,
      trend: 'neutral',
      accent: 'cyan',
    },
    {
      title: 'Space Complexity',
      value: analysis.spaceComplexity,
      icon: FiDatabase,
      trend: 'neutral',
      accent: 'purple',
    },
    {
      title: 'Cyclomatic',
      value: analysis.cyclomatic,
      icon: FiGitBranch,
      trend: getTrend(analysis.cyclomatic, 'cyclomatic'),
      accent: 'indigo',
    },
    {
      title: 'Maintainability',
      value: `${analysis.maintainability}%`,
      icon: FiTool,
      trend: getTrend(analysis.maintainability, 'score'),
      accent: 'emerald',
    },
    {
      title: 'Readability',
      value: `${analysis.readability}%`,
      icon: FiBookOpen,
      trend: getTrend(analysis.readability, 'score'),
      accent: 'emerald',
    },
    {
      title: 'Functions',
      value: analysis.functions,
      icon: FiBox,
      trend: analysis.functions >= 2 ? 'up' : 'neutral',
      accent: 'purple',
    },
    {
      title: 'Loops',
      value: analysis.loops,
      icon: FiRepeat,
      trend: getTrend(analysis.loops, 'loops'),
      accent: 'amber',
    },
    {
      title: 'Conditions',
      value: analysis.conditions,
      icon: FiGitMerge,
      trend: analysis.conditions > 8 ? 'down' : 'up',
      accent: 'indigo',
    },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {cards.map((card, i) => (
        <MetricCard key={card.title} {...card} index={i} />
      ))}
    </motion.div>
  );
}
