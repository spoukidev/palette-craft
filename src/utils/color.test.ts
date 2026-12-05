import { describe, expect, it } from 'vitest';
import {
  contrastRatio,
  evaluateWcag,
  formatCssVariables,
  generateHarmony,
  generateScale,
  hexToRgb,
  normalizeHex,
  rgbToHex,
} from './color';

describe('color math and WCAG utilities', () => {
  it('normalizes 3-digit and 6-digit hex strings', () => {
    expect(normalizeHex('#ABC')).toBe('#aabbcc');
    expect(normalizeHex('3B82F6')).toBe('#3b82f6');
    expect(normalizeHex('invalid')).toBeNull();
  });

  it('round-trips hex and RGB conversions', () => {
    expect(hexToRgb('#3b82f6')).toEqual({ r: 59, g: 130, b: 246 });
    expect(rgbToHex({ r: 59, g: 130, b: 246 })).toBe('#3b82f6');
  });

  it('computes exact WCAG contrast ratios for black/white extremes', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBe(21);
    expect(contrastRatio('#ffffff', '#ffffff')).toBe(1);
    const rating = evaluateWcag('#000000', '#ffffff');
    expect(rating.grade).toBe('AAA');
    expect(rating.aaNormal).toBe(true);
  });

  it('generates 11-stop scales from 50 through 950', () => {
    const scale = generateScale('#6366f1');
    expect(scale).toHaveLength(11);
    expect(scale[0].step).toBe(50);
    expect(scale[scale.length - 1].step).toBe(950);
    expect(scale[0].hsl.l).toBeGreaterThan(scale[scale.length - 1].hsl.l);
  });

  it('generates expected counts for color harmonies', () => {
    expect(generateHarmony('#6366f1', 'complementary')).toHaveLength(2);
    expect(generateHarmony('#6366f1', 'analogous')).toHaveLength(3);
    expect(generateHarmony('#6366f1', 'triadic')).toHaveLength(3);
    expect(generateHarmony('#6366f1', 'tetradic')).toHaveLength(4);
  });

  it('formats CSS custom properties cleanly', () => {
    const scale = generateScale('#10b981');
    const css = formatCssVariables('Emerald Brand', scale);
    expect(css).toContain('--color-emerald-brand-500:');
  });
});
