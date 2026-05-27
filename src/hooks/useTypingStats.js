import { useState, useEffect, useRef, useMemo } from 'react';

/**
 * Live typing statistics from editor content
 * @param {string} code
 */
export function useTypingStats(code) {
  const [charsTyped, setCharsTyped] = useState(0);
  const prevLen = useRef(code?.length ?? 0);
  const startTime = useRef(Date.now());

  useEffect(() => {
    const len = code?.length ?? 0;
    const delta = len - prevLen.current;
    if (delta > 0) setCharsTyped((c) => c + delta);
    prevLen.current = len;
  }, [code]);

  const stats = useMemo(() => {
    const lines = code ? code.split('\n') : [];
    const lineCount = lines.length;
    const charCount = code?.length ?? 0;
    const wordCount = code?.trim()
      ? code.trim().split(/\s+/).filter(Boolean).length
      : 0;
    const elapsedMin = (Date.now() - startTime.current) / 60000;
    const wpm = elapsedMin > 0 ? Math.round(charCount / 5 / elapsedMin) : 0;

    return { lineCount, charCount, wordCount, charsTyped, wpm };
  }, [code, charsTyped]);

  const resetStats = () => {
    setCharsTyped(0);
    prevLen.current = 0;
    startTime.current = Date.now();
  };

  return { ...stats, resetStats };
}
