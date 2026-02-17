import * as d3 from 'd3';

/**
 * Creates a D3 color scale that maps amplitude values (0-1) to colors.
 * Based on legacy color system: evenly-spaced color stops mapped to amplitude range.
 */
export function createColorScale(
  colors: string[],
  minAmp: number = 0,
  maxAmp: number = 1
): (amplitude: number) => string {
  if (colors.length === 0) {
    return () => '#000000';
  }

  if (colors.length === 1) {
    return () => colors[0];
  }

  // Create evenly-spaced domain stops between min and max amplitude
  const domain = colors.map(
    (_, i) => minAmp + (i / (colors.length - 1)) * (maxAmp - minAmp)
  );

  const scale = d3
    .scaleLinear<string>()
    .domain(domain)
    .range(colors)
    .interpolate(d3.interpolateRgb)
    .clamp(true);

  return (amplitude: number) => scale(amplitude);
}
