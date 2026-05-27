import { useState, useCallback, useRef } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import AnimatedBackground from './components/background/AnimatedBackground';
import SplitLayout from './layouts/SplitLayout';
import EditorToolbar from './components/editor/EditorToolbar';
import CodeEditor from './components/editor/CodeEditor';
import EditorPanel from './components/editor/EditorPanel';
import AnalyzerDashboard from './components/dashboard/AnalyzerDashboard';
import TypingStats from './components/common/TypingStats';
import { useCodeAnalysis } from './hooks/useCodeAnalysis';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useTypingStats } from './hooks/useTypingStats';
import { DEFAULT_LANGUAGE } from './data/languages';
import { SAMPLE_CODE } from './data/sampleCode';
import { LANGUAGES } from './data/languages';
import {
  readFileAsText,
  detectLanguageFromFilename,
  downloadTextFile,
  copyToClipboard,
} from './utils/fileHelpers';
import { exportAnalysisPdf } from './utils/exportPdf';
import { useMediaQuery } from './hooks/useMediaQuery';

export default function App() {
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  const [code, setCode] = useState(SAMPLE_CODE[DEFAULT_LANGUAGE]);
  const [showMinimap, setShowMinimap] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const exportRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');

  const { analysis, insights, isAnalyzing, hasAnalyzed, analyze, reset } =
    useCodeAnalysis();
  const typingStats = useTypingStats(code);

  const handleAnalyze = useCallback(async () => {
    if (!code.trim()) {
      toast.error('Please enter some code to analyze');
      return;
    }
    await analyze(code);
    toast.success('Analysis complete');
  }, [code, analyze]);

  const handleClear = useCallback(() => {
    setCode('');
    reset();
    typingStats.resetStats();
    toast('Editor cleared', { icon: '🗑️' });
  }, [reset, typingStats]);

  const handleLanguageChange = useCallback((langId) => {
    setLanguage(langId);
    setCode(SAMPLE_CODE[langId] ?? '');
    reset();
  }, [reset]);

  const handleUpload = useCallback(
    async (file) => {
      try {
        const text = await readFileAsText(file);
        const detected = detectLanguageFromFilename(file.name);
        if (detected) setLanguage(detected);
        setCode(text);
        reset();
        toast.success(`Loaded ${file.name}`);
      } catch {
        toast.error('Failed to read file');
      }
    },
    [reset]
  );

  const handleDrop = useCallback(
    async (e) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) await handleUpload(file);
    },
    [handleUpload]
  );

  const handleCopy = useCallback(async () => {
    const ok = await copyToClipboard(code);
    toast[ok ? 'success' : 'error'](ok ? 'Copied to clipboard' : 'Copy failed');
  }, [code]);

  const handleDownload = useCallback(() => {
    const lang = LANGUAGES.find((l) => l.id === language);
    downloadTextFile(code, `code-snippet${lang?.ext ?? '.txt'}`);
    toast.success('Download started');
  }, [code, language]);

  const handleExportPdf = useCallback(async () => {
    if (!hasAnalyzed) {
      toast.error('Run analysis first before exporting');
      return;
    }
    const el = exportRef.current;
    if (!el) return;
    toast.loading('Generating PDF…', { id: 'pdf' });
    try {
      await exportAnalysisPdf(el, 'complexity-analysis.pdf');
      toast.success('PDF exported', { id: 'pdf' });
    } catch {
      toast.error('PDF export failed', { id: 'pdf' });
    }
  }, [hasAnalyzed]);

  useKeyboardShortcuts({
    onAnalyze: handleAnalyze,
    onClear: handleClear,
  });

  const editorPanel = (
    <motion.div
      className="flex h-full w-full min-w-0 flex-col min-h-0 bg-gradient-to-b from-[#0a0a10] to-[#0c0c14]"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <EditorToolbar
        language={language}
        onLanguageChange={handleLanguageChange}
        onAnalyze={handleAnalyze}
        onUpload={handleUpload}
        onCopy={handleCopy}
        onDownload={handleDownload}
        onClear={handleClear}
        onToggleMinimap={() => setShowMinimap((m) => !m)}
        showMinimap={showMinimap}
        isAnalyzing={isAnalyzing}
        onExportPdf={handleExportPdf}
      />
      <EditorPanel language={language} isDragging={isDragging}>
        <CodeEditor
          code={code}
          onChange={setCode}
          language={language}
          showMinimap={showMinimap}
          isDragging={isDragging}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        />
      </EditorPanel>
      <TypingStats {...typingStats} />
    </motion.div>
  );

  const dashboardPanel = (
    <motion.div
      className="flex h-full flex-col min-h-0 bg-black/10 backdrop-blur-sm"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div ref={exportRef} className="h-full flex flex-col">
        <AnalyzerDashboard
          analysis={analysis}
          insights={insights}
          isAnalyzing={isAnalyzing}
          hasAnalyzed={hasAnalyzed}
        />
      </div>
    </motion.div>
  );

  return (
    <div className="relative h-full w-full overflow-hidden">
      <AnimatedBackground />
      <SplitLayout
        left={editorPanel}
        right={dashboardPanel}
        direction={isMobile ? 'vertical' : 'horizontal'}
      />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#12121a',
            color: '#e2e8f0',
            border: '1px solid rgba(255,255,255,0.08)',
            fontSize: '13px',
          },
          success: { iconTheme: { primary: '#22d3ee', secondary: '#0a0a0f' } },
        }}
      />
    </div>
  );
}
