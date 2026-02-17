import type { WaveformConfig } from '../../types';

interface LinearWaveformProps {
  data: number[];
  config: WaveformConfig;
  colorScale: (amplitude: number) => string;
}

/**
 * Renders linear (horizontal bar) waveform as SVG rects.
 * Ported from legacy getLinear() in lib/svg.js.
 */
export default function LinearWaveform({ data, config, colorScale }: LinearWaveformProps) {
  if (data.length === 0) return null;

  const { barWidth, barSpacing, borderRadius, canvasWidth, canvasHeight } = config;

  // Find max amplitude for height scaling
  const maxAmp = Math.max(...data, 0.001);

  // Height modifier from legacy: scale bars relative to canvas height
  // Legacy used raw FFT values; we use normalized 0-1, so adapt the formula
  const maxBarHeight = canvasHeight * 0.85;
  const heightModifier = maxBarHeight / maxAmp;

  // Center the bars horizontally
  const totalBarsWidth = data.length * (barWidth + barSpacing) - barSpacing;
  const offsetX = (canvasWidth - totalBarsWidth) / 2;

  return (
    <g>
      {data.map((amp, i) => {
        const barHeight = Math.max(amp * heightModifier, 1);
        const x = offsetX + i * (barWidth + barSpacing);
        const y = (canvasHeight / 2) - (barHeight / 2);

        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barWidth}
            height={barHeight}
            rx={borderRadius}
            ry={borderRadius}
            fill={colorScale(amp)}
          />
        );
      })}
    </g>
  );
}
