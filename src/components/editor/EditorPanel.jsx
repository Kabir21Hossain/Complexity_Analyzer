import clsx from 'clsx';
import { motion } from 'framer-motion';
import { FiFile } from 'react-icons/fi';
import { LANGUAGES } from '../../data/languages';

/**
 * Editor chrome: tab strip + bordered editor container
 */
export default function EditorPanel({
  language,
  children,
  isDragging,
}) {
  const langLabel = LANGUAGES.find((l) => l.id === language)?.label ?? 'Code';

  return (
    <div className="flex flex-1 flex-col min-h-0 min-w-0 w-full">
      {/* File tab strip */}
      <div className="flex h-9 shrink-0 items-end gap-0 border-b border-white/[0.06] bg-[#08080e] px-2 min-w-0">
        <div
          className={clsx(
            'flex items-center gap-2 rounded-t-md border border-b-0 px-3 py-1.5 text-xs',
            'border-white/10 bg-[#0c0c14] text-slate-300'
          )}
        >
          <FiFile className="h-3 w-3 text-cyan-400/80" />
          <span className="font-medium">main</span>
          <span className="text-slate-600">·</span>
          <span className="text-slate-500">{langLabel}</span>
        </div>
      </div>

      {/* Editor surface */}
      <motion.div
        className={clsx(
          'relative flex flex-1 flex-col min-h-0 min-w-0 w-full overflow-hidden',
          'border-x border-white/[0.04] bg-[#0c0c14]',
          isDragging && 'ring-2 ring-inset ring-cyan-500/40'
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}
