import { useState } from 'react';
import { COLOR_PRESETS } from '../../types';

interface ColorControlsProps {
  colors: string[];
  backgroundColor: string;
  onChange: (updates: { colors?: string[]; backgroundColor?: string }) => void;
}

export default function ColorControls({ colors, backgroundColor, onChange }: ColorControlsProps) {
  const [customColorInput, setCustomColorInput] = useState('');

  const addColor = () => {
    if (colors.length >= 5) return;
    const newColor = customColorInput || '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    onChange({ colors: [...colors, newColor] });
    setCustomColorInput('');
  };

  const removeColor = (index: number) => {
    if (colors.length <= 1) return;
    onChange({ colors: colors.filter((_, i) => i !== index) });
  };

  const updateColor = (index: number, color: string) => {
    const updated = [...colors];
    updated[index] = color;
    onChange({ colors: updated });
  };

  return (
    <div className="control-section">
      <h3 className="section-title">Colors</h3>

      <div className="control-group">
        <label className="control-label">Background</label>
        <div className="color-input-row">
          <input
            type="color"
            value={backgroundColor}
            onChange={(e) => onChange({ backgroundColor: e.target.value })}
            className="color-picker"
          />
          <input
            type="text"
            value={backgroundColor}
            onChange={(e) => onChange({ backgroundColor: e.target.value })}
            className="color-text-input"
          />
        </div>
      </div>

      <div className="control-group">
        <label className="control-label">Color Scheme</label>
        <div className="color-swatches">
          {colors.map((color, i) => (
            <div key={i} className="swatch-item">
              <input
                type="color"
                value={color}
                onChange={(e) => updateColor(i, e.target.value)}
                className="color-picker"
              />
              {colors.length > 1 && (
                <button
                  className="swatch-remove"
                  onClick={() => removeColor(i)}
                  title="Remove color"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          {colors.length < 5 && (
            <button className="swatch-add" onClick={addColor} title="Add color">
              +
            </button>
          )}
        </div>
      </div>

      <div className="control-group">
        <label className="control-label">Presets</label>
        <div className="preset-grid">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              className="preset-btn"
              onClick={() => onChange({ colors: [...preset.colors] })}
              title={preset.name}
            >
              <div className="preset-preview">
                {preset.colors.map((c, i) => (
                  <span
                    key={i}
                    className="preset-color"
                    style={{ backgroundColor: c, width: `${100 / preset.colors.length}%` }}
                  />
                ))}
              </div>
              <span className="preset-name">{preset.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
