import { Check, Copy } from 'lucide-react';
import type { ShadeStop } from '../utils/color';

interface ScaleStripProps {
  scale: ShadeStop[];
  copiedHex: string | null;
  onCopy: (hex: string) => void;
}

export function ScaleStrip({ scale, copiedHex, onCopy }: ScaleStripProps) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Tonal Scale (50–950)</h2>
          <p className="muted">Click any swatch to copy its hex token.</p>
        </div>
      </div>

      <div className="scale-grid">
        {scale.map((stop) => {
          const textColor = stop.contrastWhite >= stop.contrastBlack ? '#ffffff' : '#0f172a';
          const isCopied = copiedHex === stop.hex;

          return (
            <button
              key={stop.step}
              type="button"
              className="swatch-card"
              style={{ backgroundColor: stop.hex, color: textColor }}
              onClick={() => onCopy(stop.hex)}
              title={`Copy ${stop.hex}`}
            >
              <div className="swatch-top">
                <span className="swatch-step">{stop.step}</span>
                {isCopied ? <Check size={14} /> : <Copy size={14} className="copy-icon" />}
              </div>
              <div className="swatch-bottom">
                <span className="swatch-hex">{stop.hex.toUpperCase()}</span>
                <span className="swatch-contrast">
                  {Math.max(stop.contrastWhite, stop.contrastBlack)}:1
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
