import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import {
  formatCssVariables,
  formatDesignTokensJson,
  formatTailwindConfig,
  type ShadeStop,
} from '../utils/color';

interface ExportDrawerProps {
  tokenName: string;
  scale: ShadeStop[];
}

type ExportFormat = 'css' | 'tailwind' | 'json';

export function ExportDrawer({ tokenName, scale }: ExportDrawerProps) {
  const [format, setFormat] = useState<ExportFormat>('css');
  const [copied, setCopied] = useState(false);

  const output =
    format === 'css'
      ? formatCssVariables(tokenName, scale)
      : format === 'tailwind'
      ? formatTailwindConfig(tokenName, scale)
      : formatDesignTokensJson(tokenName, scale);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <section className="panel">
      <div className="panel-head wrap">
        <div>
          <h2>Export Design Tokens</h2>
          <p className="muted">Copy production-ready variables for CSS, Tailwind, or W3C Design Tokens.</p>
        </div>

        <div className="export-controls">
          <div className="pill-tabs" role="tablist" aria-label="Export formats">
            {(['css', 'tailwind', 'json'] as ExportFormat[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={format === tab}
                className={`pill-tab ${format === tab ? 'active' : ''}`}
                onClick={() => setFormat(tab)}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          <button type="button" className="primary-btn" onClick={handleCopy}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
        </div>
      </div>

      <pre className="code-block">
        <code>{output}</code>
      </pre>
    </section>
  );
}
