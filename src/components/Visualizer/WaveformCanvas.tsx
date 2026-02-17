import { useRef, forwardRef, useImperativeHandle } from 'react';
import LinearWaveform from './LinearWaveform';
import RadialWaveform from './RadialWaveform';
import type { WaveformConfig } from '../../types';

interface WaveformCanvasProps {
  data: number[];
  config: WaveformConfig;
  colorScale: (amplitude: number) => string;
}

export interface WaveformCanvasRef {
  getSvgElement: () => SVGSVGElement | null;
}

/**
 * Main SVG render area containing the waveform visualization.
 */
const WaveformCanvas = forwardRef<WaveformCanvasRef, WaveformCanvasProps>(
  ({ data, config, colorScale }, ref) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useImperativeHandle(ref, () => ({
      getSvgElement: () => svgRef.current,
    }));

    const { canvasWidth, canvasHeight, backgroundColor, title, titleColor, titleSize, titleFont, titlePosition } = config;

    // Title positioning (ported from legacy renderTitle)
    const renderTitle = () => {
      if (!title) return null;

      let y: number;
      const padding = Math.round(canvasHeight * 0.03) + titleSize;

      switch (titlePosition) {
        case 'top':
          y = padding + titleSize;
          break;
        case 'center':
          y = canvasHeight / 2 + titleSize / 2.71;
          break;
        case 'bottom':
        default:
          y = canvasHeight - padding;
          break;
      }

      return (
        <text
          x={canvasWidth / 2}
          y={y}
          textAnchor="middle"
          fontFamily={titleFont}
          fontSize={titleSize}
          fill={titleColor}
        >
          {title}
        </text>
      );
    };

    return (
      <div className="waveform-canvas-wrapper">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
          preserveAspectRatio="xMidYMid meet"
          className="waveform-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="100%" height="100%" fill={backgroundColor} />
          {data.length > 0 && config.type === 'linear' && (
            <LinearWaveform data={data} config={config} colorScale={colorScale} />
          )}
          {data.length > 0 && config.type === 'radial' && (
            <RadialWaveform data={data} config={config} colorScale={colorScale} />
          )}
          {renderTitle()}
        </svg>
      </div>
    );
  }
);

WaveformCanvas.displayName = 'WaveformCanvas';

export default WaveformCanvas;
