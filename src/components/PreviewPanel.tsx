import { CheckCircle2, Sparkles } from 'lucide-react';
import type { ShadeStop } from '../utils/color';

interface PreviewPanelProps {
  scale: ShadeStop[];
  tokenName: string;
}

export function PreviewPanel({ scale, tokenName }: PreviewPanelProps) {
  const byStep = (step: number) => scale.find((s) => s.step === step)?.hex ?? '#3b82f6';

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Live Component Preview</h2>
          <p className="muted">Verify how your generated tokens feel across real UI controls.</p>
        </div>
      </div>

      <div className="preview-grid">
        <div
          className="preview-surface"
          style={{
            backgroundColor: byStep(50),
            borderColor: byStep(200),
            color: byStep(950),
          }}
        >
          <span
            className="preview-badge"
            style={{ backgroundColor: byStep(100), color: byStep(800) }}
          >
            <Sparkles size={13} />
            Light Surface · {tokenName}
          </span>
          <h3>Ship accessible interfaces faster</h3>
          <p style={{ color: byStep(700) }}>
            Harmonized shades maintain readability across badges, borders, and primary actions.
          </p>
          <div className="preview-actions">
            <button
              type="button"
              className="preview-btn"
              style={{ backgroundColor: byStep(600), color: '#ffffff' }}
            >
              Primary Action
            </button>
            <button
              type="button"
              className="preview-btn"
              style={{
                backgroundColor: 'transparent',
                color: byStep(700),
                borderColor: byStep(300),
              }}
            >
              Secondary
            </button>
          </div>
        </div>

        <div
          className="preview-surface"
          style={{
            backgroundColor: byStep(950),
            borderColor: byStep(800),
            color: byStep(50),
          }}
        >
          <span
            className="preview-badge"
            style={{ backgroundColor: byStep(900), color: byStep(200) }}
          >
            <CheckCircle2 size={13} />
            Dark Surface · {tokenName}
          </span>
          <h3>Consistent dark-mode depth</h3>
          <p style={{ color: byStep(300) }}>
            Deep 900/950 anchors pair cleanly with 400/500 accents for effortless visual hierarchy.
          </p>
          <div className="preview-actions">
            <button
              type="button"
              className="preview-btn"
              style={{ backgroundColor: byStep(500), color: '#ffffff' }}
            >
              Deploy Tokens
            </button>
            <button
              type="button"
              className="preview-btn"
              style={{
                backgroundColor: byStep(900),
                color: byStep(200),
                borderColor: byStep(700),
              }}
            >
              Inspect JSON
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
