import { analyzeCode } from '../utils/complexityAnalyzer';
import { generateInsights } from '../utils/insightsGenerator';

/**
 * @typedef {object} AnalysisResult
 * @property {string} timeComplexity
 * @property {string} spaceComplexity
 * @property {number} cyclomatic
 * @property {number} nestedLoopDepth
 * @property {number} loops
 * @property {number} functions
 * @property {number} conditions
 * @property {number} loc
 * @property {number} totalLines
 * @property {number} readability
 * @property {number} maintainability
 * @property {number} commentRatio
 * @property {number} avgLineLength
 * @property {boolean} hasRecursion
 * @property {object} chartData
 */

/**
 * Run full analysis pipeline with simulated processing delay
 * @param {string} code
 * @param {number} [delayMs=600]
 * @returns {Promise<{ analysis: AnalysisResult, insights: ReturnType<typeof generateInsights> }>}
 */
export function runAnalysis(code, delayMs = 600) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const analysis = analyzeCode(code);
      const insights = generateInsights(analysis);
      resolve({ analysis, insights });
    }, delayMs);
  });
}
