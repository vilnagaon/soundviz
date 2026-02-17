import { useMemo } from 'react';
import * as d3 from 'd3';
import type { WaveformConfig } from '../../types';

interface RadialWaveformProps {
  data: number[];
  config: WaveformConfig;
  colorScale: (amplitude: number) => string;
}

/**
 * Renders radial (circular) waveform as SVG arc paths.
 * Ported from legacy getRadial() in lib/svg.js.
 */
export default function RadialWaveform({ data, config, colorScale }: RadialWaveformProps) {
  const paths = useMemo(() => {
    if (data.length === 0) return [];

    const { innerRadius, canvasWidth, canvasHeight, barSpacing, barWidth, rotation } = config;
    const maxAmp = Math.max(...data, 0.001);

    const minimumDimension = Math.min(canvasWidth, canvasHeight);
    const thickness = (minimumDimension / 2) - innerRadius - (minimumDimension * 0.05);

    const sliceCount = data.length;

    // Rotate the data array based on rotation parameter (like legacy)
    const rotationOffset = Math.ceil((rotation / 360) * sliceCount);
    const rotatedData = [...data.slice(rotationOffset), ...data.slice(0, rotationOffset)];

    // Compute pad angle from legacy formula
    const padAngle = (barSpacing / 75) * 0.25 * barWidth * 0.05 * (Math.PI / 180);

    const arcGenerator = d3.arc<number>()
      .innerRadius(innerRadius)
      .outerRadius((d) => (d / maxAmp) * thickness + innerRadius)
      .startAngle((_, i) => (360 / sliceCount) * i * (Math.PI / 180))
      .endAngle((_, i) => (360 / sliceCount) * (i + 1) * (Math.PI / 180))
      .padAngle(padAngle)
      .cornerRadius(config.borderRadius);

    return rotatedData.map((amp, i) => ({
      d: arcGenerator(amp, i) || '',
      fill: colorScale(amp),
    }));
  }, [data, config, colorScale]);

  if (data.length === 0) return null;

  const cx = config.canvasWidth / 2;
  const cy = config.canvasHeight / 2;

  return (
    <g transform={`translate(${cx},${cy})`}>
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill} />
      ))}
    </g>
  );
}
