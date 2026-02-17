import type { WaveformConfig, TitlePosition } from '../../types';

interface TitleControlsProps {
  config: WaveformConfig;
  onChange: (updates: Partial<WaveformConfig>) => void;
}

const FONT_OPTIONS = [
  'Arial',
  'Helvetica',
  'Georgia',
  'Times New Roman',
  'Courier New',
  'Verdana',
  'Trebuchet MS',
  'Impact',
  'Comic Sans MS',
];

export default function TitleControls({ config, onChange }: TitleControlsProps) {
  return (
    <div className="control-section">
      <h3 className="section-title">Title</h3>

      <div className="control-group">
        <label className="control-label">Text</label>
        <input
          type="text"
          value={config.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Enter title..."
          className="control-text-input"
        />
      </div>

      {config.title && (
        <>
          <div className="control-group">
            <label className="control-label">Font</label>
            <select
              value={config.titleFont}
              onChange={(e) => onChange({ titleFont: e.target.value })}
              className="control-select"
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font} value={font} style={{ fontFamily: font }}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label className="control-label">
              Size <span className="control-value">{config.titleSize}px</span>
            </label>
            <input
              type="range"
              min={8}
              max={120}
              value={config.titleSize}
              onChange={(e) => onChange({ titleSize: Number(e.target.value) })}
              className="control-slider"
            />
          </div>

          <div className="control-group">
            <label className="control-label">Color</label>
            <div className="color-input-row">
              <input
                type="color"
                value={config.titleColor}
                onChange={(e) => onChange({ titleColor: e.target.value })}
                className="color-picker"
              />
              <input
                type="text"
                value={config.titleColor}
                onChange={(e) => onChange({ titleColor: e.target.value })}
                className="color-text-input"
              />
            </div>
          </div>

          <div className="control-group">
            <label className="control-label">Position</label>
            <div className="type-toggle">
              {(['top', 'center', 'bottom'] as TitlePosition[]).map((pos) => (
                <button
                  key={pos}
                  className={`toggle-btn ${config.titlePosition === pos ? 'active' : ''}`}
                  onClick={() => onChange({ titlePosition: pos })}
                >
                  {pos.charAt(0).toUpperCase() + pos.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
