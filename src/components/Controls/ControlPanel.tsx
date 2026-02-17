import TypeToggle from './TypeToggle';
import StyleControls from './StyleControls';
import ColorControls from './ColorControls';
import TitleControls from './TitleControls';
import type { WaveformConfig } from '../../types';

interface ControlPanelProps {
  config: WaveformConfig;
  onChange: (updates: Partial<WaveformConfig>) => void;
}

export default function ControlPanel({ config, onChange }: ControlPanelProps) {
  return (
    <div className="control-panel">
      <TypeToggle type={config.type} onChange={(type) => onChange({ type })} />
      <StyleControls config={config} onChange={onChange} />
      <ColorControls
        colors={config.colors}
        backgroundColor={config.backgroundColor}
        onChange={onChange}
      />
      <TitleControls config={config} onChange={onChange} />
    </div>
  );
}
