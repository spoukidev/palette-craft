# PaletteCraft

A clean **Design System Color Scale & WCAG 2.1 Contrast Studio** built with React 19, TypeScript, and Vite.

## Features

- **11-Stop Tonal Scale Generator (`50`–`950`)**: Automatically computes balanced light-to-dark shades from any base hex color.
- **Color Harmony Explorer**: Switch between Complementary, Analogous, Triadic, Split-Complementary, and Tetradic palettes and pivot any swatch to become the new base.
- **Real-Time WCAG 2.1 Contrast Matrix**: Computes exact luminance contrast ratios (`AA Large`, `AA`, `AAA`, `Fail`) across key foreground/background combinations.
- **Live Light & Dark UI Preview**: Inspect how generated color tokens look on real badges, surfaces, and buttons before exporting.
- **One-Click Token Export**: Copy ready-to-use **CSS Custom Properties**, **Tailwind CSS config**, or **W3C Design Tokens JSON**.
- **Spacebar Shuffle**: Press `Space` anytime to explore fresh color directions.

## Tech Stack

- **React 19** + **TypeScript (strict mode)**
- **Vite 6**
- **Vitest** unit test suite covering hex/RGB/HSL math, WCAG luminance, harmonies, and formatters
- **GitHub Actions CI** for automated typecheck, test, and build verification

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Type-check and build production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript compiler checks |
| `npm test` | Run unit tests via Vitest |

## License

MIT — see [LICENSE](./LICENSE).
