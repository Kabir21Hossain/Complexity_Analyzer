import { useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { motion } from 'framer-motion';
import { LANGUAGES } from '../../data/languages';

const EDITOR_OPTIONS = {
  fontSize: 14,
  fontFamily: "'JetBrains Mono', monospace",
  fontLigatures: true,
  minimap: { enabled: true },
  lineNumbers: 'on',
  roundedSelection: true,
  scrollBeyondLastLine: false,
  automaticLayout: true,
  tabSize: 2,
  wordWrap: 'on',
  padding: { top: 12, bottom: 12 },
  bracketPairColorization: { enabled: true },
  autoClosingBrackets: 'always',
  autoClosingQuotes: 'always',
  autoIndent: 'full',
  formatOnPaste: true,
  smoothScrolling: true,
  cursorBlinking: 'smooth',
  cursorSmoothCaretAnimation: 'on',
  renderLineHighlight: 'all',
  guides: { bracketPairs: true, indentation: true },
};

export default function CodeEditor({
  code,
  onChange,
  language,
  showMinimap,
  onDrop,
  onDragOver,
  onDragLeave,
  isDragging,
}) {
  const monacoLang = LANGUAGES.find((l) => l.id === language)?.monaco ?? 'javascript';

  const handleMount = useCallback((editor, monaco) => {
    monaco.editor.defineTheme('premium-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6b7280', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'c084fc' },
        { token: 'string', foreground: '34d399' },
        { token: 'number', foreground: '22d3ee' },
        { token: 'type', foreground: '818cf8' },
      ],
      colors: {
        'editor.background': '#0c0c14',
        'editor.foreground': '#e2e8f0',
        'editor.lineHighlightBackground': '#1a1a2800',
        'editorLineNumber.foreground': '#475569',
        'editorLineNumber.activeForeground': '#94a3b8',
        'editor.selectionBackground': '#22d3ee33',
        'editor.inactiveSelectionBackground': '#22d3ee18',
        'editorCursor.foreground': '#22d3ee',
        'editorWhitespace.foreground': '#1e293b',
        'editorIndentGuide.background': '#1e293b55',
        'editorIndentGuide.activeBackground': '#334155',
        'editorGutter.background': '#0a0a12',
      },
    });
    monaco.editor.setTheme('premium-dark');
    editor.focus();
  }, []);

  return (
    <motion.div
      className="monaco-wrapper relative flex h-full w-full min-w-0 flex-col flex-1"
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {isDragging && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-cyan-500/10 backdrop-blur-sm">
          <p className="text-sm font-medium text-cyan-400">Drop file to upload</p>
        </div>
      )}
      <Editor
        height="100%"
        language={monacoLang}
        value={code}
        onChange={(v) => onChange(v ?? '')}
        theme="premium-dark"
        options={{
          ...EDITOR_OPTIONS,
          minimap: { enabled: showMinimap },
        }}
        onMount={handleMount}
        loading={
          <div className="flex h-full items-center justify-center bg-[#0c0c14]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-500/30 border-t-cyan-400" />
          </div>
        }
      />
    </motion.div>
  );
}
