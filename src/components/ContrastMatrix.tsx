import { evaluateWcag, type ShadeStop } from '../utils/color';

interface ContrastMatrixProps {
  scale: ShadeStop[];
}

const KEY_STEPS = [50, 200, 500, 700, 900];

export function ContrastMatrix({ scale }: ContrastMatrixProps) {
  const selected = scale.filter((stop) => KEY_STEPS.includes(stop.step));

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>WCAG 2.1 Contrast Matrix</h2>
          <p className="muted">Foreground (rows) vs. Background (columns) compliance across key stops.</p>
        </div>
      </div>

      <div className="matrix-wrap">
        <table className="contrast-table">
          <thead>
            <tr>
              <th>FG \ BG</th>
              {selected.map((bg) => (
                <th key={bg.step}>{bg.step}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {selected.map((fg) => (
              <tr key={fg.step}>
                <th>{fg.step}</th>
                {selected.map((bg) => {
                  const rating = evaluateWcag(fg.hex, bg.hex);
                  return (
                    <td key={bg.step}>
                      <div
                        className="matrix-cell"
                        style={{ backgroundColor: bg.hex, color: fg.hex }}
                      >
                        <strong>{rating.ratio}:1</strong>
                        <span className={`grade grade-${rating.grade.toLowerCase().replace(' ', '-')}`}>
                          {rating.grade}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
