import { LANGUAGES } from '../data/languages';

/**
 * Read uploaded file as text
 * @param {File} file
 * @returns {Promise<string>}
 */
export function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsText(file);
  });
}

/**
 * Guess language from file extension
 * @param {string} filename
 * @returns {string|null}
 */
export function detectLanguageFromFilename(filename) {
  const ext = filename.slice(filename.lastIndexOf('.')).toLowerCase();
  const lang = LANGUAGES.find((l) => l.ext === ext);
  return lang?.id ?? null;
}

/**
 * Trigger browser download of text content
 * @param {string} content
 * @param {string} filename
 */
export function downloadTextFile(content, filename) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Copy text to clipboard
 * @param {string} text
 * @returns {Promise<boolean>}
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
