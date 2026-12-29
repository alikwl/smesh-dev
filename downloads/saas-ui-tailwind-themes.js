/**
 * Smesh.dev — 6 WCAG-Verified SaaS UI Color & Font Systems (Tailwind CSS)
 * Guide: https://smesh.dev/blog/saas-ui-color-type-systems/
 *
 * Usage in tailwind.config.js:
 *   const { saasThemes } = require('./saas-ui-tailwind-themes');
 *   module.exports = {
 *     theme: {
 *       extend: {
 *         colors: { ui: saasThemes.editorialFintech.colors },
 *         fontFamily: saasThemes.editorialFintech.fontFamily,
 *       },
 *     },
 *   };
 */

export const saasThemes = {
  editorialFintech: {
    mode: 'light',
    wcag: { inkOnCanvas: '16.66:1 (AAA)', mutedOnSurface: '7.58:1 (AAA)', button: '6.70:1 (AA)' },
    colors: {
      canvas: '#F8F7F4',
      surface: '#FFFFFF',
      border: '#E5E2DC',
      ink: '#0F172A',
      muted: '#475569',
      accent: '#1D4ED8',
      accentInk: '#FFFFFF',
      accentSoft: '#DBEAFE',
    },
    fontFamily: {
      display: ['"Instrument Serif"', 'Georgia', 'serif'],
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
    },
  },
  midnightAiConsole: {
    mode: 'dark',
    wcag: { inkOnCanvas: '17.74:1 (AAA)', mutedOnSurface: '6.92:1 (AA)', button: '9.07:1 (AAA)' },
    colors: {
      canvas: '#090D16',
      surface: '#111827',
      border: '#1F2937',
      ink: '#F1F5F9',
      muted: '#94A3B8',
      accent: '#38BDF8',
      accentInk: '#090D16',
      accentSoft: '#1E3A5F',
    },
    fontFamily: {
      display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
    },
  },
  warmOpsStudio: {
    mode: 'light',
    wcag: { inkOnCanvas: '15.30:1 (AAA)', mutedOnSurface: '7.51:1 (AAA)', button: '5.18:1 (AA)' },
    colors: {
      canvas: '#F5EFE6',
      surface: '#FFFDF9',
      border: '#E7DDD0',
      ink: '#1C1917',
      muted: '#57534E',
      accent: '#C2410C',
      accentInk: '#FFFFFF',
      accentSoft: '#FFEDD5',
    },
    fontFamily: {
      display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
    },
  },
  clinicalPrecision: {
    mode: 'light',
    wcag: { inkOnCanvas: '15.53:1 (AAA)', mutedOnSurface: '7.58:1 (AAA)', button: '5.47:1 (AA)' },
    colors: {
      canvas: '#F4F7FA',
      surface: '#FFFFFF',
      border: '#DCE4EE',
      ink: '#0B1F33',
      muted: '#475569',
      accent: '#0F766E',
      accentInk: '#FFFFFF',
      accentSoft: '#CCFBF1',
    },
    fontFamily: {
      display: ['"DM Sans"', 'system-ui', 'sans-serif'],
      sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      mono: ['"Fira Code"', 'ui-monospace', 'monospace'],
    },
  },
  carbonSignal: {
    mode: 'dark',
    wcag: { inkOnCanvas: '18.07:1 (AAA)', mutedOnSurface: '6.63:1 (AA)', button: '8.78:1 (AAA)' },
    colors: {
      canvas: '#111113',
      surface: '#1C1C20',
      border: '#2E2E34',
      ink: '#FAFAFA',
      muted: '#A1A1AA',
      accent: '#F59E0B',
      accentInk: '#111113',
      accentSoft: '#3B2F13',
    },
    fontFamily: {
      display: ['Syne', 'system-ui', 'sans-serif'],
      sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
    },
  },
  botanicalModern: {
    mode: 'light',
    wcag: { inkOnCanvas: '14.56:1 (AAA)', mutedOnSurface: '7.42:1 (AAA)', button: '7.75:1 (AAA)' },
    colors: {
      canvas: '#F3F6F2',
      surface: '#FFFFFF',
      border: '#D8E3D6',
      ink: '#14261C',
      muted: '#425B4B',
      accent: '#1B5E3A',
      accentInk: '#FFFFFF',
      accentSoft: '#DCFCE7',
    },
    fontFamily: {
      display: ['Fraunces', 'Georgia', 'serif'],
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
    },
  },
};
