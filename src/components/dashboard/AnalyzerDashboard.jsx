import { motion, AnimatePresence } from 'framer-motion';
import { FiBarChart2, FiPieChart, FiActivity, FiLayers } from 'react-icons/fi';
import GlassCard from '../common/GlassCard';
import MetricsGrid from './MetricsGrid';
import InsightsPanel from './InsightsPanel';
import ComplexityBarChart from '../../charts/ComplexityBarChart';
import ComplexityRadarChart from '../../charts/ComplexityRadarChart';
import StructurePieChart from '../../charts/StructurePieChart';
import MetricsLineChart from '../../charts/MetricsLineChart';
import { fadeIn } from '../../animations/variants';

function ChartSection({ title, icon: Icon, children }) {
  return (
    <GlassCard className="p-4">
      <div className="mb-3 flex items-center gap-2">
        {Icon && <Icon className="h-4 w-4 text-cyan-400/80" />}
        <h3 className="text-xs font-semibold text-slate-300">{title}</h3>
      </div>
      {children}
    </GlassCard>
  );
}

function EmptyState() {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/10">
        <FiActivity className="h-8 w-8 text-cyan-400/60" />
      </div>
      <h2 className="text-lg font-semibold text-slate-300">Ready to analyze</h2>
      <p className="mt-2 max-w-xs text-sm text-slate-500">
        Write or paste code, then click <span className="text-cyan-400">Analyze</span> or press{' '}
        <kbd className="rounded bg-white/5 px-1 font-mono text-xs">Ctrl+Enter</kbd>
      </p>
    </motion.div>
  );
}

function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center gap-4 py-16"
    >
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-500/20 border-t-cyan-400" />
        <div className="absolute inset-2 animate-ping rounded-full bg-cyan-400/10" />
      </div>
      <p className="text-sm text-slate-400">Analyzing code structure…</p>
    </motion.div>
  );
}

export default function AnalyzerDashboard({
  analysis,
  insights,
  isAnalyzing,
  hasAnalyzed,
}) {
  return (
    <div className="flex h-full flex-col">
      <header className="shrink-0 border-b border-white/5 px-5 py-4 backdrop-blur-md">
        <motion.h2
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg font-semibold gradient-text"
        >
          Analyzer Dashboard
        </motion.h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time complexity metrics & visualizations
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
        <div className="space-y-4" id="analysis-export">
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <LoadingOverlay key="loading" />
            ) : !hasAnalyzed ? (
              <EmptyState key="empty" />
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                  <>
                    <MetricsGrid analysis={analysis} />

                    {/* Summary stats row */}
                    <GlassCard className="flex flex-wrap gap-4 p-4 text-xs">
                      <div>
                        <span className="text-slate-500">LOC </span>
                        <span className="font-mono font-medium text-cyan-400">{analysis?.loc}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Nesting </span>
                        <span className="font-mono font-medium text-purple-400">
                          {analysis?.nestedLoopDepth}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500">Avg line </span>
                        <span className="font-mono font-medium text-indigo-400">
                          {analysis?.avgLineLength} chars
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500">Comments </span>
                        <span className="font-mono font-medium text-emerald-400">
                          {analysis?.commentRatio}%
                        </span>
                      </div>
                    </GlassCard>

                    <ChartSection title="Complexity Distribution" icon={FiBarChart2}>
                      <ComplexityBarChart data={analysis?.chartData?.bar} />
                    </ChartSection>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <ChartSection title="Quality Radar" icon={FiLayers}>
                        <ComplexityRadarChart data={analysis?.chartData?.radar} />
                      </ChartSection>
                      <ChartSection title="Code Structure" icon={FiPieChart}>
                        <StructurePieChart data={analysis?.chartData?.pie} />
                      </ChartSection>
                    </div>

                    <ChartSection title="Metrics Overview" icon={FiActivity}>
                      <MetricsLineChart data={analysis?.chartData?.line} />
                    </ChartSection>

                    <InsightsPanel insights={insights} />
                  </>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
