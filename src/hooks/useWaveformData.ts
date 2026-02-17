import { useMemo } from 'react';
import { downsampleAmplitudes } from '../utils/audioProcessor';
import type { WaveformConfig } from '../types';

/**
 * Computes the downsampled bar data from raw amplitudes based on the current config.
 * For linear: bar count based on canvas width, bar width, spacing, and padding.
 * For radial: bar count based on (77 - barWidth) * 12 (legacy formula).
 */
export function useWaveformData(
  amplitudes: Float32Array | null,
  config: WaveformConfig
) {
  return useMemo(() => {
    if (!amplitudes || amplitudes.length === 0) return [];

    let barCount: number;

    if (config.type === 'radial') {
      // Legacy formula: radialCount = (77 - barWidth) * 12
      const clampedBarWidth = Math.min(config.barWidth, 76);
      barCount = (77 - clampedBarWidth) * 12;
    } else {
      // Linear: resolution-based calculation from legacy
      const effectiveWidth = config.canvasWidth - config.padding * 2;
      barCount = Math.floor(effectiveWidth / (config.barWidth + config.barSpacing));
    }

    barCount = Math.max(1, Math.min(barCount, amplitudes.length));

    return downsampleAmplitudes(amplitudes, barCount);
  }, [amplitudes, config.type, config.barWidth, config.barSpacing, config.padding, config.canvasWidth, config.canvasHeight]);
}
