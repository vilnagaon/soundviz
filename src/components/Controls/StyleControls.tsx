import type { WaveformConfig } from '../../types';

interface StyleControlsProps {
  config: WaveformConfig;
  onChange: (updates: Partial<WaveformConfig>) => void;
}

export default function StyleControls({ config, onChange }: StyleControlsProps) {
  return (
    <div className="control-section">
      <h3 className="section-title">Style</h3>

      <div className="control-group">
        <label className="control-label">
          Bar Width <span className="control-value">{config.barWidth}px</span>
        </label>
        <input
          type="range"
          min={1}
          max={50}
          value={config.barWidth}
          onChange={(e) => onChange({ barWidth: Number(e.target.value) })}
          className="control-slider"
        />
      </div>

      <div className="control-group">
        <label className="control-label">
          Bar Spacing <span className="control-value">{config.barSpacing}px</span>
        </label>
        <input
          type="range"
          min={0}
          max={20}
          value={config.barSpacing}
          onChange={(e) => onChange({ barSpacing: Number(e.target.value) })}
          className="control-slider"
        />
      </div>

      <div className="control-group">
        <label className="control-label">
          Border Radius <span className="control-value">{config.borderRadius}px</span>
        </label>
        <input
          type="range"
          min={0}
          max={25}
          value={config.borderRadius}
          onChange={(e) => onChange({ borderRadius: Number(e.target.value) })}
          className="control-slider"
        />
      </div>

      <div className="control-group">
        <label className="control-label">
          Padding <span className="control-value">{config.padding}px</span>
        </label>
        <input
          type="range"
          min={0}
          max={200}
          value={config.padding}
          onChange={(e) => onChange({ padding: Number(e.target.value) })}
          className="control-slider"
        />
      </div>

      {config.type === 'radial' && (
        <>
          <div className="control-group">
            <label className="control-label">
              Inner Radius <span className="control-value">{config.innerRadius}px</span>
            </label>
            <input
              type="range"
              min={20}
              max={400}
              value={config.innerRadius}
              onChange={(e) => onChange({ innerRadius: Number(e.target.value) })}
              className="control-slider"
            />
          </div>

          <div className="control-group">
            <label className="control-label">
              Rotation <span className="control-value">{config.rotation}°</span>
            </label>
            <input
              type="range"
              min={0}
              max={360}
              value={config.rotation}
              onChange={(e) => onChange({ rotation: Number(e.target.value) })}
              className="control-slider"
            />
          </div>
        </>
      )}
    </div>
  );
}
