import { useEffect } from 'react';

/**
 * Register global keyboard shortcuts
 * @param {{ onAnalyze?: () => void, onClear?: () => void }} handlers
 */
export function useKeyboardShortcuts({ onAnalyze, onClear }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;

      if (e.key === 'Enter') {
        e.preventDefault();
        onAnalyze?.();
      }
      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        onClear?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onAnalyze, onClear]);
}
