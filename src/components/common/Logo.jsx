import { motion } from 'framer-motion';
import { SiCodeigniter } from 'react-icons/si';

export default function Logo({ compact = false }) {
  return (
    <motion.div
      className="flex items-center gap-2 shrink-0 min-w-0"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/25">
        <SiCodeigniter className="h-4 w-4 text-cyan-400" />
      </div>
      {!compact && (
        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold tracking-tight gradient-text">
            Complexity Analyzer
          </h1>
          <p className="text-[10px] text-slate-500 font-medium">AI-powered insights</p>
        </div>
      )}
      {compact && (
        <div className="hidden min-w-0 md:block">
          <h1 className="truncate text-xs font-semibold tracking-tight text-slate-200">
            Complexity<span className="text-cyan-400">.</span>
          </h1>
        </div>
      )}
    </motion.div>
  );
}
