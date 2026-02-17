import { useState } from 'react';
import { exportSVG, exportPNG, exportPDF } from '../../utils/exportUtils';

interface ExportButtonProps {
  getSvgElement: () => SVGSVGElement | null;
  disabled: boolean;
}

type ExportFormat = 'svg' | 'png' | 'pdf';

export default function ExportButton({ getSvgElement, disabled }: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleExport = async (format: ExportFormat) => {
    const svg = getSvgElement();
    if (!svg) return;

    setIsExporting(true);
    setShowDropdown(false);

    try {
      switch (format) {
        case 'svg':
          exportSVG(svg);
          break;
        case 'png':
          await exportPNG(svg);
          break;
        case 'pdf':
          await exportPDF(svg);
          break;
      }
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="export-container">
      <button
        className="export-btn"
        disabled={disabled || isExporting}
        onClick={() => setShowDropdown(!showDropdown)}
      >
        {isExporting ? 'Exporting...' : 'Export'}
      </button>
      {showDropdown && (
        <div className="export-dropdown">
          <button onClick={() => handleExport('svg')}>Download SVG</button>
          <button onClick={() => handleExport('png')}>Download PNG</button>
          <button onClick={() => handleExport('pdf')}>Download PDF</button>
        </div>
      )}
    </div>
  );
}
