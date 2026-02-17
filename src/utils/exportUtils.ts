import { jsPDF } from 'jspdf';

/**
 * Export the waveform SVG element as various file formats.
 */

export function exportSVG(svgElement: SVGSVGElement, filename: string = 'soundviz') {
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgElement);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, `${filename}.svg`);
}

export async function exportPNG(
  svgElement: SVGSVGElement,
  filename: string = 'soundviz',
  scale: number = 2
): Promise<void> {
  const canvas = await svgToCanvas(svgElement, scale);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Canvas toBlob failed'))),
      'image/png'
    );
  });
  downloadBlob(blob, `${filename}.png`);
}

export async function exportPDF(
  svgElement: SVGSVGElement,
  filename: string = 'soundviz'
): Promise<void> {
  const width = svgElement.viewBox.baseVal.width || svgElement.clientWidth;
  const height = svgElement.viewBox.baseVal.height || svgElement.clientHeight;

  const canvas = await svgToCanvas(svgElement, 2);

  const orientation = width > height ? 'landscape' : 'portrait';
  const pdf = new jsPDF({
    orientation,
    unit: 'px',
    format: [width, height],
  });

  const imgData = canvas.toDataURL('image/png');
  pdf.addImage(imgData, 'PNG', 0, 0, width, height);
  pdf.save(`${filename}.pdf`);
}

async function svgToCanvas(
  svgElement: SVGSVGElement,
  scale: number
): Promise<HTMLCanvasElement> {
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgElement);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const width = svgElement.viewBox.baseVal.width || svgElement.clientWidth;
  const height = svgElement.viewBox.baseVal.height || svgElement.clientHeight;

  try {
    const img = await loadImage(url);
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;

    const ctx = canvas.getContext('2d')!;
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, width, height);

    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
