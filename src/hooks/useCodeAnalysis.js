import { useState, useCallback } from 'react';
import { runAnalysis } from '../services/analyzerService';

/**
 * Manages analysis state and triggers
 */
export function useCodeAnalysis() {
  const [analysis, setAnalysis] = useState(null);
  const [insights, setInsights] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const analyze = useCallback(async (code) => {
    setIsAnalyzing(true);
    try {
      const result = await runAnalysis(code);
      setAnalysis(result.analysis);
      setInsights(result.insights);
      setHasAnalyzed(true);
      return result;
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const reset = useCallback(() => {
    setAnalysis(null);
    setInsights([]);
    setHasAnalyzed(false);
  }, []);

  return {
    analysis,
    insights,
    isAnalyzing,
    hasAnalyzed,
    analyze,
    reset,
  };
}
