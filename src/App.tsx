import { Palette, Shuffle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ContrastMatrix } from './components/ContrastMatrix';
import { ExportDrawer } from './components/ExportDrawer';
import { HarmonySection } from './components/HarmonySection';
import { PreviewPanel } from './components/PreviewPanel';
import { ScaleStrip } from './components/ScaleStrip';
import {
  generateHarmony,
  generateScale,
  normalizeHex,
  randomPleasantHex,
  type HarmonyMode,
} from './utils/color';

const PRESETS = [
  { name: 'indigo', hex: '#4f46e5' },
  { name: 'emerald', hex: '#10b981' },
  { name: 'amber', hex: '#d97706' },
  { name: 'rose', hex: '#e11d48' },
  { name: 'cyan', hex: '#0891b2' },
];

export function App() {
  const [baseHex, setBaseHex] = useState('#4f46e5');
  const [hexInput, setHexInput] = useState('#4f46e5');
  const [tokenName, setTokenName] = useState('indigo');
  const [harmonyMode, setHarmonyMode] = useState<HarmonyMode>('analogous');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const scale = useMemo(() => generateScale(baseHex), [baseHex]);
  const harmony = useMemo(() => generateHarmony(baseHex, harmonyMode), [baseHex, harmonyMode]);

  const applyBaseHex = (nextHex: string) => {
    const normalized = normalizeHex(nextHex);
    if (!normalized) return;
    setBaseHex(normalized);
    setHexInput(normalized);
  };

  const handleShuffle = () => {
    const next = randomPleasantHex();
    setBaseHex(next);
    setHexInput(next);
    setTokenName('brand');
  };

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1400);
    } catch {
      // Clipboard may be unavailable in non-secure contexts.
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.code === 'Space' &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        handleShuffle();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="shell">
      <header className="hero">
        <div className="brand">
          <div className="brand-icon" style={{ backgroundColor: baseHex }}>
            <Palette size={20} color="#ffffff" />
          </div>
          <div>
            <h1>PaletteCraft</h1>
            <p className="muted">Design System Color Scale &amp; WCAG Contrast Studio</p>
          </div>
        </div>

        <div className="controls">
          <label className="control-group">
            <span>Token name</span>
            <input
              type="text"
              value={tokenName}
              onChange={(e) => setTokenName(e.target.value)}
              placeholder="brand"
            />
          </label>

          <label className="control-group">
            <span>Base hex</span>
            <div className="color-input">
              <input
                type="color"
                aria-label="Pick base color"
                value={baseHex}
                onChange={(e) => applyBaseHex(e.target.value)}
              />
              <input
                type="text"
                value={hexInput}
                onChange={(e) => {
                  setHexInput(e.target.value);
                  const valid = normalizeHex(e.target.value);
                  if (valid) setBaseHex(valid);
                }}
                maxLength={7}
              />
            </div>
          </label>

          <button type="button" className="primary-btn" onClick={handleShuffle}>
            <Shuffle size={15} />
            Shuffle (Space)
          </button>
        </div>
      </header>

      <div className="preset-bar" aria-label="Color presets">
        <span className="muted">Presets:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            className="preset-chip"
            onClick={() => {
              applyBaseHex(preset.hex);
              setTokenName(preset.name);
            }}
          >
            <span className="preset-dot" style={{ backgroundColor: preset.hex }} />
            {preset.name}
          </button>
        ))}
      </div>

      <ScaleStrip scale={scale} copiedHex={copiedHex} onCopy={handleCopy} />

      <div className="two-col">
        <HarmonySection
          mode={harmonyMode}
          onModeChange={setHarmonyMode}
          colors={harmony}
          onCopy={handleCopy}
          onSelectBase={applyBaseHex}
        />
        <ContrastMatrix scale={scale} />
      </div>

      <PreviewPanel scale={scale} tokenName={tokenName || 'brand'} />
      <ExportDrawer tokenName={tokenName || 'brand'} scale={scale} />
    </div>
  );
}

export default App;
