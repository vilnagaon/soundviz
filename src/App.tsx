import { useState, useRef, useCallback } from 'react';
import AudioInput from './components/AudioInput/AudioInput';
import ControlPanel from './components/Controls/ControlPanel';
import WaveformCanvas, { type WaveformCanvasRef } from './components/Visualizer/WaveformCanvas';
import ExportButton from './components/Export/ExportButton';
import { useAudioProcessor } from './hooks/useAudioProcessor';
import { useWaveformData } from './hooks/useWaveformData';
import { useColorScale } from './hooks/useColorScale';
import { DEFAULT_CONFIG } from './types';
import type { WaveformConfig } from './types';
import './App.css';

export default function App() {
  const [config, setConfig] = useState<WaveformConfig>(DEFAULT_CONFIG);
  const canvasRef = useRef<WaveformCanvasRef>(null);
  const { amplitudes, isProcessing, error, fileName, processFile, processBlob } = useAudioProcessor();

  const waveformData = useWaveformData(amplitudes, config);
  const colorScale = useColorScale(config.colors);

  const handleConfigChange = useCallback((updates: Partial<WaveformConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleRecordingComplete = useCallback(
    (blob: Blob) => {
      processBlob(blob, 'Recording');
    },
    [processBlob]
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Soundviz</h1>
        <p className="app-subtitle">Transform audio into art</p>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <AudioInput
            onFileSelected={processFile}
            onRecordingComplete={handleRecordingComplete}
            isProcessing={isProcessing}
            fileName={fileName}
          />

          {error && <div className="error-message">{error}</div>}

          <ControlPanel config={config} onChange={handleConfigChange} />

          <ExportButton
            getSvgElement={() => canvasRef.current?.getSvgElement() ?? null}
            disabled={!amplitudes}
          />
        </aside>

        <main className="canvas-area">
          <WaveformCanvas
            ref={canvasRef}
            data={waveformData}
            config={config}
            colorScale={colorScale}
          />
          {!amplitudes && !isProcessing && (
            <div className="canvas-placeholder">
              <p>Upload or record audio to generate a waveform</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
