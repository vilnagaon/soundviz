import { useMemo } from 'react';
import { createColorScale } from '../utils/colorInterpolator';

/**
 * Returns a memoized color scale function that maps amplitude (0-1) to a color string.
 */
export function useColorScale(colors: string[]) {
  return useMemo(() => createColorScale(colors), [colors]);
}
