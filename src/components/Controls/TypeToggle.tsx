import type { WaveformType } from '../../types';

interface TypeToggleProps {
  type: WaveformType;
  onChange: (type: WaveformType) => void;
}

export default function TypeToggle({ type, onChange }: TypeToggleProps) {
  return (
    <div className="control-group">
      <label className="control-label">Waveform Type</label>
      <div className="type-toggle">
        <button
          className={`toggle-btn ${type === 'linear' ? 'active' : ''}`}
          onClick={() => onChange('linear')}
        >
          Linear
        </button>
        <button
          className={`toggle-btn ${type === 'radial' ? 'active' : ''}`}
          onClick={() => onChange('radial')}
        >
          Radial
        </button>
      </div>
    </div>
  );
}
