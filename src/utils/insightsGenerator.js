import { HiOutlineLightBulb } from 'react-icons/hi2';
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiInfo,
  FiTrendingUp,
} from 'react-icons/fi';

/**
 * Generate AI-style insights from analysis metrics
 * @param {object} analysis
 * @returns {Array<{ id: string, text: string, type: 'success'|'warning'|'info'|'tip', icon: import('react').ComponentType }>}
 */
export function generateInsights(analysis) {
  const insights = [];
  const {
    nestedLoopDepth,
    readability,
    maintainability,
    cyclomatic,
    loops,
    functions,
    conditions,
    loc,
    timeComplexity,
    hasRecursion,
    commentRatio,
  } = analysis;

  if (nestedLoopDepth >= 3) {
    insights.push({
      id: 'deep-nesting',
      text: 'Deep nesting detected — consider extracting inner loops into helper functions.',
      type: 'warning',
      icon: FiAlertTriangle,
    });
  } else if (nestedLoopDepth === 2) {
    insights.push({
      id: 'nested-loops',
      text: 'Nested loops found — time complexity may be quadratic or higher.',
      type: 'info',
      icon: FiInfo,
    });
  }

  if (readability >= 80) {
    insights.push({
      id: 'readability-high',
      text: 'Code readability is excellent — clear structure and manageable line lengths.',
      type: 'success',
      icon: FiCheckCircle,
    });
  } else if (readability < 50) {
    insights.push({
      id: 'readability-low',
      text: 'Readability could improve — shorten long lines and add descriptive comments.',
      type: 'warning',
      icon: FiAlertTriangle,
    });
  }

  if (maintainability >= 75) {
    insights.push({
      id: 'maintain-high',
      text: 'Strong maintainability score — code is well-factored for future changes.',
      type: 'success',
      icon: FiTrendingUp,
    });
  } else if (maintainability < 55) {
    insights.push({
      id: 'maintain-low',
      text: 'Maintainability is below optimal — reduce branching and split large blocks.',
      type: 'warning',
      icon: FiAlertTriangle,
    });
  }

  if (conditions > 10) {
    insights.push({
      id: 'many-conditions',
      text: 'Too many conditional branches — consider polymorphism or lookup tables.',
      type: 'warning',
      icon: FiAlertTriangle,
    });
  }

  if (cyclomatic > 15) {
    insights.push({
      id: 'high-cyclomatic',
      text: `High cyclomatic complexity (${cyclomatic}) — add unit tests for all paths.`,
      type: 'warning',
      icon: FiAlertTriangle,
    });
  }

  if (loc > 80 && functions < 2) {
    insights.push({
      id: 'decompose',
      text: 'Function decomposition recommended — break monolithic code into smaller units.',
      type: 'tip',
      icon: HiOutlineLightBulb,
    });
  }

  if (loops > 5) {
    insights.push({
      id: 'many-loops',
      text: 'Multiple loops detected — profile for redundant iterations.',
      type: 'info',
      icon: FiInfo,
    });
  }

  if (hasRecursion) {
    insights.push({
      id: 'recursion',
      text: 'Recursive patterns found — verify base cases and stack depth limits.',
      type: 'info',
      icon: FiInfo,
    });
  }

  if (timeComplexity === 'O(n²)' || timeComplexity === 'O(n³)') {
    insights.push({
      id: 'time-complex',
      text: `Estimated time complexity ${timeComplexity} — explore more efficient algorithms.`,
      type: 'tip',
      icon: HiOutlineLightBulb,
    });
  }

  if (commentRatio < 5 && loc > 40) {
    insights.push({
      id: 'comments',
      text: 'Low comment density — document non-obvious logic for team maintainability.',
      type: 'tip',
      icon: HiOutlineLightBulb,
    });
  }

  if (functions >= 4 && readability >= 70) {
    insights.push({
      id: 'well-structured',
      text: 'Well-structured modular code with good separation of concerns.',
      type: 'success',
      icon: FiCheckCircle,
    });
  }

  if (insights.length === 0) {
    insights.push({
      id: 'default',
      text: 'Analysis complete — paste or write more code for deeper insights.',
      type: 'info',
      icon: FiInfo,
    });
  }

  return insights.slice(0, 6);
}

export const INSIGHT_STYLES = {
  success: { dot: 'bg-emerald-400', border: 'border-emerald-500/20' },
  warning: { dot: 'bg-amber-400', border: 'border-amber-500/20' },
  info: { dot: 'bg-cyan-400', border: 'border-cyan-500/20' },
  tip: { dot: 'bg-purple-400', border: 'border-purple-500/20' },
};
