import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Export dashboard section as PDF
 * @param {HTMLElement} element
 * @param {string} filename
 */
export async function exportAnalysisPdf(element, filename = 'complexity-analysis.pdf') {
  if (!element) return false;

  const canvas = await html2canvas(element, {
    backgroundColor: '#0a0a0f',
    scale: 2,
    logging: false,
    useCORS: true,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
    unit: 'px',
    format: [canvas.width, canvas.height],
  });

  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  pdf.save(filename);
  return true;
}
