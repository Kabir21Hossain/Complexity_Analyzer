import { useRef } from 'react';
import clsx from 'clsx';
import {
  FiPlay,
  FiUpload,
  FiCopy,
  FiDownload,
  FiTrash2,
  FiFileText,
} from 'react-icons/fi';
import { TbMinimize } from 'react-icons/tb';
import Logo from '../common/Logo';
import LanguageSelector from '../common/LanguageSelector';
import IconButton from '../common/IconButton';

export default function EditorToolbar({
  language,
  onLanguageChange,
  onAnalyze,
  onUpload,
  onCopy,
  onDownload,
  onClear,
  onToggleMinimap,
  showMinimap,
  isAnalyzing,
  onExportPdf,
}) {
  const fileInputRef = useRef(null);

  const handleFileClick = () => fileInputRef.current?.click();

  const utilityActions = [
    { icon: FiUpload, label: 'Upload file', onClick: handleFileClick },
    { icon: FiCopy, label: 'Copy code', onClick: onCopy },
    { icon: FiDownload, label: 'Download code', onClick: onDownload },
    {
      icon: TbMinimize,
      label: 'Toggle minimap',
      onClick: onToggleMinimap,
      active: showMinimap,
    },
    { icon: FiFileText, label: 'Export PDF', onClick: onExportPdf },
    { icon: FiTrash2, label: 'Clear editor (Ctrl+L)', onClick: onClear, danger: true },
  ];

  return (
    <header className="shrink-0 border-b border-white/[0.06] bg-[#0a0a12]/90 backdrop-blur-xl">
      {/* Primary row: brand + language + analyze */}
      <div className="flex h-12 items-center gap-3 px-3 min-w-0">
        <Logo compact />

        <div className="h-5 w-px shrink-0 bg-white/10" />

        <LanguageSelector value={language} onChange={onLanguageChange} />

        <div className="flex-1 min-w-0" />

        <button
          type="button"
          onClick={onAnalyze}
          disabled={isAnalyzing}
          title="Analyze code (Ctrl+Enter)"
          className={clsx(
            'inline-flex h-9 shrink-0 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-all',
            'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white',
            'border border-cyan-500/30 shadow-lg shadow-cyan-500/15',
            'hover:from-cyan-500 hover:to-indigo-500 hover:shadow-cyan-500/25',
            'disabled:opacity-50 disabled:pointer-events-none'
          )}
        >
          {isAnalyzing ? (
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            <FiPlay className="h-3.5 w-3.5" />
          )}
          Analyze
        </button>
      </div>

      {/* Secondary row: grouped icon actions — always horizontal */}
      <div className="flex h-9 items-center gap-2 border-t border-white/[0.04] bg-black/20 px-3 min-w-0">
        <input
          ref={fileInputRef}
          type="file"
          accept=".js,.ts,.py,.java,.cpp,.c,.txt,.jsx,.tsx"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
            e.target.value = '';
          }}
        />

        <div className="flex items-center gap-0.5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-0.5 min-w-0 overflow-x-auto">
          {utilityActions.map(({ icon, label, onClick, active, danger }) => (
            <IconButton
              key={label}
              icon={icon}
              label={label}
              onClick={onClick}
              active={active}
              variant={danger ? 'danger' : 'default'}
            />
          ))}
        </div>
      </div>
    </header>
  );
}
