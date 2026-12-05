import { Copy } from 'lucide-react';
import { contrastRatio, type HarmonyMode } from '../utils/color';

interface HarmonySectionProps {
  mode: HarmonyMode;
  onModeChange: (mode: HarmonyMode) => void;
  colors: string[];
  onCopy: (hex: string) => void;
  onSelectBase: (hex: string) => void;
}

const HARMONY_MODES: { id: HarmonyMode; label: string }[] = [
  { id: 'complementary', label: 'Complementary' },
  { id: 'analogous', label: 'Analogous' },
  { id: 'triadic', label: 'Triadic' },
  { id: 'split-complementary', label: 'Split Comp.' },
  { id: 'tetradic', label: 'Tetradic' },
];

export function HarmonySection({
  mode,
  onModeChange,
  colors,
  onCopy,
  onSelectBase,
}: HarmonySectionProps) {
  return (
    <section className="panel">
      <div className="panel-head wrap">
        <div>
          <h2>Color Harmonies</h2>
          <p className="muted">Explore balanced hue relationships or pivot your base color.</p>
        </div>

        <div className="pill-tabs" role="tablist" aria-label="Color harmony modes">
          {HARMONY_MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={`pill-tab ${mode === item.id ? 'active' : ''}`}
              onClick={() => onModeChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="harmony-grid">
        {colors.map((hex, index) => {
          const textColor = contrastRatio(hex, '#ffffff') >= 4.5 ? '#ffffff' : '#0f172a';
          return (
            <div key={`${hex}-${index}`} className="harmony-card" style={{ backgroundColor: hex, color: textColor }}>
              <div className="harmony-hex">{hex.toUpperCase()}</div>
              <div className="harmony-actions">
                <button
                  type="button"
                  className="chip-btn"
                  style={{ color: textColor, borderColor: `${textColor}55` }}
                  onClick={() => onCopy(hex)}
                >
                  <Copy size={13} />
                  Copy
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  style={{ color: textColor, borderColor: `${textColor}55` }}
                  onClick={() => onSelectBase(hex)}
                >
                  Use as base
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
