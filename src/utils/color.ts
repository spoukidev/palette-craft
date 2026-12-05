export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface ShadeStop {
  step: number;
  hex: string;
  hsl: HSL;
  contrastWhite: number;
  contrastBlack: number;
}

export type HarmonyMode =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'split-complementary'
  | 'tetradic';

export interface WcagRating {
  ratio: number;
  aaNormal: boolean;
  aaLarge: boolean;
  aaaNormal: boolean;
  aaaLarge: boolean;
  grade: 'AAA' | 'AA' | 'AA Large' | 'Fail';
}

const SHADE_STEPS: { step: number; lightness: number; satFactor: number }[] = [
  { step: 50, lightness: 97, satFactor: 0.72 },
  { step: 100, lightness: 93, satFactor: 0.8 },
  { step: 200, lightness: 86, satFactor: 0.88 },
  { step: 300, lightness: 76, satFactor: 0.94 },
  { step: 400, lightness: 64, satFactor: 0.98 },
  { step: 500, lightness: 52, satFactor: 1.0 },
  { step: 600, lightness: 43, satFactor: 1.0 },
  { step: 700, lightness: 34, satFactor: 0.96 },
  { step: 800, lightness: 25, satFactor: 0.9 },
  { step: 900, lightness: 17, satFactor: 0.85 },
  { step: 950, lightness: 10, satFactor: 0.8 },
];

export function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toLowerCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  return null;
}

export function hexToRgb(hex: string): RGB {
  const normalized = normalizeHex(hex) ?? '#3b82f6';
  const num = parseInt(normalized.slice(1), 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const toByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [toByte(r), toByte(g), toByte(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
  );
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) * 60;
        break;
      case gn:
        h = ((bn - rn) / delta + 2) * 60;
        break;
      case bn:
        h = ((rn - gn) / delta + 4) * 60;
        break;
    }
  }

  return {
    h: Math.round(h) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const light = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;

  let rp = 0;
  let gp = 0;
  let bp = 0;

  if (hue < 60) {
    [rp, gp, bp] = [c, x, 0];
  } else if (hue < 120) {
    [rp, gp, bp] = [x, c, 0];
  } else if (hue < 180) {
    [rp, gp, bp] = [0, c, x];
  } else if (hue < 240) {
    [rp, gp, bp] = [0, x, c];
  } else if (hue < 300) {
    [rp, gp, bp] = [x, 0, c];
  } else {
    [rp, gp, bp] = [c, 0, x];
  }

  return {
    r: Math.round((rp + m) * 255),
    g: Math.round((gp + m) * 255),
    b: Math.round((bp + m) * 255),
  };
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const linearize = (channel: number) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function evaluateWcag(fgHex: string, bgHex: string): WcagRating {
  const ratio = contrastRatio(fgHex, bgHex);
  const aaNormal = ratio >= 4.5;
  const aaLarge = ratio >= 3.0;
  const aaaNormal = ratio >= 7.0;
  const aaaLarge = ratio >= 4.5;

  let grade: WcagRating['grade'] = 'Fail';
  if (aaaNormal) grade = 'AAA';
  else if (aaNormal) grade = 'AA';
  else if (aaLarge) grade = 'AA Large';

  return { ratio, aaNormal, aaLarge, aaaNormal, aaaLarge, grade };
}

export function generateScale(baseHex: string): ShadeStop[] {
  const hsl = rgbToHsl(hexToRgb(baseHex));

  return SHADE_STEPS.map(({ step, lightness, satFactor }) => {
    const stopHsl: HSL = {
      h: hsl.h,
      s: Math.round(Math.min(100, hsl.s * satFactor)),
      l: lightness,
    };
    const hex = hslToHex(stopHsl);
    return {
      step,
      hex,
      hsl: stopHsl,
      contrastWhite: contrastRatio(hex, '#ffffff'),
      contrastBlack: contrastRatio(hex, '#000000'),
    };
  });
}

export function generateHarmony(baseHex: string, mode: HarmonyMode): string[] {
  const base = rgbToHsl(hexToRgb(baseHex));
  const shift = (deg: number) => hslToHex({ ...base, h: (base.h + deg + 360) % 360 });

  switch (mode) {
    case 'complementary':
      return [hslToHex(base), shift(180)];
    case 'analogous':
      return [shift(-30), hslToHex(base), shift(30)];
    case 'triadic':
      return [hslToHex(base), shift(120), shift(240)];
    case 'split-complementary':
      return [hslToHex(base), shift(150), shift(210)];
    case 'tetradic':
      return [hslToHex(base), shift(90), shift(180), shift(270)];
  }
}

export function formatCssVariables(name: string, scale: ShadeStop[]): string {
  const safeName = name.toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'brand';
  const lines = scale.map((s) => `  --color-${safeName}-${s.step}: ${s.hex};`);
  return `:root {\n${lines.join('\n')}\n}`;
}

export function formatTailwindConfig(name: string, scale: ShadeStop[]): string {
  const safeName = name.toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'brand';
  const entries = scale.map((s) => `    ${s.step}: '${s.hex}',`).join('\n');
  return `// tailwind.config.js\nexport default {\n  theme: {\n    extend: {\n      colors: {\n        '${safeName}': {\n${entries}\n        },\n      },\n    },\n  },\n};`;
}

export function formatDesignTokensJson(name: string, scale: ShadeStop[]): string {
  const safeName = name.toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'brand';
  const tokens: Record<string, { $value: string; $type: string }> = {};
  for (const s of scale) {
    tokens[String(s.step)] = { $value: s.hex, $type: 'color' };
  }
  return JSON.stringify({ color: { [safeName]: tokens } }, null, 2);
}

export function randomPleasantHex(): string {
  const h = Math.floor(Math.random() * 360);
  const s = 58 + Math.floor(Math.random() * 30);
  const l = 45 + Math.floor(Math.random() * 14);
  return hslToHex({ h, s, l });
}
