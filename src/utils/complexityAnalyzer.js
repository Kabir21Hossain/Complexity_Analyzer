/**
 * Frontend code complexity analysis engine.
 * Uses regex and lightweight parsing — no AST dependency.
 */

const LOOP_PATTERNS = [
  /\bfor\s*\(/gi,
  /\bwhile\s*\(/gi,
  /\bdo\s*\{/gi,
  /\bfor\s+\w+\s+in\b/gi,
  /\bfor\s+\w+\s*:\s*/gi, // Python
  /\bforeach\b/gi,
];

const FUNCTION_PATTERNS = [
  /\bfunction\s+\w+/gi,
  /\bfunction\s*\(/gi,
  /(?:const|let|var)\s+\w+\s*=\s*(?:async\s*)?\([^)]*\)\s*=>/gi,
  /(?:const|let|var)\s+\w+\s*=\s*(?:async\s*)?function/gi,
  /\bdef\s+\w+\s*\(/gi,
  /\bpublic\s+(?:static\s+)?(?:void|int|boolean|String|\w+)\s+\w+\s*\(/gi,
  /\bprivate\s+(?:static\s+)?(?:void|int|boolean|String|\w+)\s+\w+\s*\(/gi,
  /\b\w+\s*\([^)]*\)\s*\{/g, // C-style — conservative
];

const CONDITION_PATTERNS = [
  /\bif\s*\(/gi,
  /\belse\s+if\s*\(/gi,
  /\bswitch\s*\(/gi,
  /\bcase\s+/gi,
  /\?\s*[^:]+\s*:/g, // ternary
  /\belif\s+/gi,
  /\bexcept\b/gi,
  /\bcatch\s*\(/gi,
];

const RECURSION_HINT = /\b(\w+)\s*\([^)]*\)[\s\S]*?\b\1\s*\(/;

const ARRAY_ALLOC = [
  /\bnew\s+Array/gi,
  /\[\s*\]/g,
  /\bvector\s*</gi,
  /\blist\s*\(/gi,
  /\bdict\s*\(/gi,
  /\bpush\s*\(/gi,
];

/** Count regex matches */
function countMatches(code, patterns) {
  let total = 0;
  for (const p of patterns) {
    const re = new RegExp(p.source, p.flags);
    const m = code.match(re);
    if (m) total += m.length;
  }
  return total;
}

/** Estimate max nested loop depth by brace/paren scanning */
function getNestedLoopDepth(code) {
  const lines = code.split('\n');
  let depth = 0;
  let maxDepth = 0;
  let inLoop = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const isLoop = LOOP_PATTERNS.some((p) => {
      const re = new RegExp(p.source, p.flags);
      return re.test(trimmed);
    });

    if (isLoop) {
      depth += 1;
      maxDepth = Math.max(maxDepth, depth);
      inLoop = true;
    }

    const openBraces = (trimmed.match(/\{/g) || []).length;
    const closeBraces = (trimmed.match(/\}/g) || []).length;

    if (inLoop && closeBraces > openBraces) {
      depth = Math.max(0, depth - closeBraces + openBraces);
      if (depth === 0) inLoop = false;
    }
  }

  // Fallback: count consecutive loop keywords on nearby lines
  const loopBlocks = code.match(
    /(?:for|while)[\s\S]{0,200}?(?:for|while)[\s\S]{0,200}?(?:for|while)?/gi
  );
  if (loopBlocks) {
    for (const block of loopBlocks) {
      let d = 0;
      for (const p of LOOP_PATTERNS) {
        const re = new RegExp(p.source, p.flags);
        const m = block.match(re);
        if (m) d += m.length;
      }
      maxDepth = Math.max(maxDepth, d);
    }
  }

  return Math.max(maxDepth, countMatches(code, LOOP_PATTERNS) > 0 ? 1 : 0);
}

/** Cyclomatic complexity approximation: 1 + decision points */
function estimateCyclomatic(code) {
  const decisions = countMatches(code, CONDITION_PATTERNS);
  const loops = countMatches(code, LOOP_PATTERNS);
  const boolOps = (code.match(/&&|\|\|/g) || []).length;
  return 1 + decisions + loops + boolOps;
}

/** Map loop depth to Big-O time estimate */
function estimateTimeComplexity(loopDepth, hasRecursion, code) {
  if (hasRecursion && /fib|factorial|pow|tree|graph/i.test(code)) {
    if (/memo|cache|dp\[|dynamic/i.test(code)) return 'O(n)';
    return 'O(2^n)';
  }
  if (loopDepth >= 3) return 'O(n³)';
  if (loopDepth === 2) return 'O(n²)';
  if (loopDepth === 1) return 'O(n)';
  if (/\b(sort|search|binarySearch|merge|quick|heap)\b/i.test(code)) return 'O(n log n)';
  return 'O(1)';
}

/** Space complexity heuristic */
function estimateSpaceComplexity(code, loopDepth) {
  const allocations = countMatches(code, ARRAY_ALLOC);
  const hasMatrix = /vector\s*<\s*vector|int\s*\[\]\[\]|dp\s*\[/i.test(code);
  const hasRecursion = RECURSION_HINT.test(code);

  if (hasMatrix || loopDepth >= 2) return 'O(n²)';
  if (allocations >= 2 || hasRecursion) return 'O(n)';
  if (allocations >= 1) return 'O(n)';
  return 'O(1)';
}

/** Lines of code (non-empty, non-comment) */
function countLOC(code) {
  const lines = code.split('\n');
  let loc = 0;
  for (let line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (/^\/\/|^#|^\*|^\/\*/.test(trimmed)) continue;
    loc += 1;
  }
  return loc;
}

/** Readability score 0–100 */
function scoreReadability(code, loc, avgLineLen, commentRatio) {
  let score = 85;
  if (avgLineLen > 100) score -= 20;
  else if (avgLineLen > 80) score -= 12;
  else if (avgLineLen > 60) score -= 6;

  if (commentRatio < 0.05 && loc > 30) score -= 10;
  if (commentRatio > 0.15) score += 5;

  const longLines = code.split('\n').filter((l) => l.length > 120).length;
  score -= longLines * 3;

  const nesting = getNestedLoopDepth(code);
  if (nesting >= 3) score -= 15;
  else if (nesting === 2) score -= 5;

  return Math.max(0, Math.min(100, Math.round(score)));
}

/** Maintainability score 0–100 */
function scoreMaintainability(cyclomatic, functions, loc, loopDepth) {
  let score = 90;
  if (cyclomatic > 20) score -= 25;
  else if (cyclomatic > 10) score -= 15;
  else if (cyclomatic > 5) score -= 8;

  if (loc > 200 && functions < 3) score -= 15;
  if (loopDepth >= 3) score -= 12;
  if (functions === 0 && loc > 20) score -= 10;
  if (functions >= 3 && loc < 150) score += 5;

  return Math.max(0, Math.min(100, Math.round(score)));
}

/** Trend: compare metric to thresholds */
export function getTrend(value, type) {
  if (type === 'score') {
    if (value >= 75) return 'up';
    if (value >= 50) return 'neutral';
    return 'down';
  }
  if (type === 'cyclomatic') {
    if (value <= 5) return 'up';
    if (value <= 10) return 'neutral';
    return 'down';
  }
  if (type === 'loops') {
    if (value <= 3) return 'up';
    if (value <= 6) return 'neutral';
    return 'down';
  }
  return 'neutral';
}

/**
 * Main analysis entry point
 * @param {string} code
 * @returns {import('../services/analyzerService').AnalysisResult}
 */
export function analyzeCode(code) {
  const trimmed = code?.trim() || '';
  if (!trimmed) {
    return getEmptyAnalysis();
  }

  const lines = code.split('\n');
  const loc = countLOC(code);
  const totalLines = lines.length;
  const loops = countMatches(code, LOOP_PATTERNS);
  const functions = countMatches(code, FUNCTION_PATTERNS);
  const conditions = countMatches(code, CONDITION_PATTERNS);
  const loopDepth = getNestedLoopDepth(code);
  const cyclomatic = estimateCyclomatic(code);
  const hasRecursion = RECURSION_HINT.test(code);

  const commentLines = lines.filter((l) => /^\s*(\/\/|#|\*|\/\*)/.test(l)).length;
  const commentRatio = totalLines > 0 ? commentLines / totalLines : 0;
  const nonEmpty = lines.filter((l) => l.trim()).length;
  const avgLineLen =
    nonEmpty > 0 ? lines.reduce((s, l) => s + l.length, 0) / nonEmpty : 0;

  const timeComplexity = estimateTimeComplexity(loopDepth, hasRecursion, code);
  const spaceComplexity = estimateSpaceComplexity(code, loopDepth);
  const readability = scoreReadability(code, loc, avgLineLen, commentRatio);
  const maintainability = scoreMaintainability(cyclomatic, functions, loc, loopDepth);

  return {
    timeComplexity,
    spaceComplexity,
    cyclomatic,
    nestedLoopDepth: loopDepth,
    loops,
    functions,
    conditions,
    loc,
    totalLines,
    readability,
    maintainability,
    commentRatio: Math.round(commentRatio * 100),
    avgLineLength: Math.round(avgLineLen),
    hasRecursion,
    chartData: buildChartData({
      loops,
      functions,
      conditions,
      cyclomatic,
      readability,
      maintainability,
      loc,
      loopDepth,
    }),
  };
}

function buildChartData(metrics) {
  const { loops, functions, conditions, cyclomatic, readability, maintainability, loc, loopDepth } =
    metrics;

  return {
    bar: [
      { name: 'Loops', value: loops, fill: '#22d3ee' },
      { name: 'Functions', value: functions, fill: '#a78bfa' },
      { name: 'Conditions', value: conditions, fill: '#818cf8' },
      { name: 'LOC', value: Math.min(loc, 50), fill: '#34d399' },
      { name: 'Nesting', value: loopDepth * 5, fill: '#fbbf24' },
    ],
    radar: [
      { metric: 'Readability', value: readability, fullMark: 100 },
      { metric: 'Maintainability', value: maintainability, fullMark: 100 },
      { metric: 'Structure', value: Math.min(100, functions * 15 + 20), fullMark: 100 },
      { metric: 'Simplicity', value: Math.max(0, 100 - cyclomatic * 4), fullMark: 100 },
      { metric: 'Modularity', value: Math.min(100, functions * 20), fullMark: 100 },
    ],
    pie: [
      { name: 'Loops', value: loops || 1 },
      { name: 'Functions', value: functions || 1 },
      { name: 'Conditions', value: conditions || 1 },
      { name: 'Other', value: Math.max(1, loc - loops - functions - conditions) },
    ],
    line: [
      { index: 1, complexity: cyclomatic },
      { index: 2, complexity: Math.round(cyclomatic * 0.9) },
      { index: 3, complexity: loopDepth * 3 + loops },
      { index: 4, complexity: readability },
      { index: 5, complexity: maintainability },
    ],
    distribution: [
      { category: 'Control Flow', score: Math.min(100, conditions * 8) },
      { category: 'Iteration', score: Math.min(100, loops * 12) },
      { category: 'Abstraction', score: Math.min(100, functions * 15) },
      { category: 'Density', score: Math.min(100, loc / 2) },
    ],
  };
}

function getEmptyAnalysis() {
  return {
    timeComplexity: '—',
    spaceComplexity: '—',
    cyclomatic: 0,
    nestedLoopDepth: 0,
    loops: 0,
    functions: 0,
    conditions: 0,
    loc: 0,
    totalLines: 0,
    readability: 0,
    maintainability: 0,
    commentRatio: 0,
    avgLineLength: 0,
    hasRecursion: false,
    chartData: {
      bar: [],
      radar: [],
      pie: [],
      line: [],
      distribution: [],
    },
  };
}
