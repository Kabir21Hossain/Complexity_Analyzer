import { motion } from 'framer-motion';
import { FiHash, FiType, FiAlignLeft } from 'react-icons/fi';

export default function TypingStats({ lineCount, charCount, wordCount, wpm }) {
  const items = [
    { icon: FiAlignLeft, label: 'Lines', value: lineCount },
    { icon: FiType, label: 'Chars', value: charCount },
    { icon: FiHash, label: 'Words', value: wordCount },
    { label: 'WPM', value: wpm, mono: true },
  ];

  return (
    <motion.div
      className="flex h-9 shrink-0 items-center justify-between gap-4 border-t border-white/[0.06] bg-[#0a0a12]/80 px-4 text-[11px] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex items-center gap-5 min-w-0 overflow-x-auto">
        {items.map(({ icon: Icon, label, value, mono }) => (
          <div key={label} className="flex items-center gap-1.5 shrink-0">
            {Icon && <Icon className="h-3 w-3 text-slate-600" />}
            <span className="text-slate-600">{label}</span>
            <span
              className={
                mono
                  ? 'font-mono font-medium text-cyan-400/90 tabular-nums'
                  : 'font-mono font-medium text-slate-400 tabular-nums'
              }
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      <div className="hidden sm:flex items-center gap-3 shrink-0 text-slate-600">
        <span className="flex items-center gap-1">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
            Ctrl
          </kbd>
          <span className="text-slate-600">+</span>
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
            Enter
          </kbd>
          <span className="ml-1 text-slate-500">analyze</span>
        </span>
        <span className="h-3 w-px bg-white/10" />
        <span className="flex items-center gap-1">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
            Ctrl
          </kbd>
          <span className="text-slate-600">+</span>
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
            L
          </kbd>
          <span className="ml-1 text-slate-500">clear</span>
        </span>
      </div>
    </motion.div>
  );
}
