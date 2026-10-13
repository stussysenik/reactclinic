import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [presetWind3()],
  theme: {
    colors: {
      paper: '#FAFAF7',
      card: '#FFFFFF',
      ink: '#1B1E23',
      muted: '#5D6672',
      faint: '#8A93A0',
      line: '#E5E2DB',
      lineDark: '#D8D4CA',
      brand: {
        50: '#EEF7F4',
        100: '#D7ECE6',
        600: '#0F766E',
        700: '#0D645E',
        800: '#0A4F4B',
      },
      gap: '#C2410C',
      gapbg: '#FEF3EC',
      learnyellow: '#92400E',
      learnyellowbg: '#FEF6E7',
      okgreen: '#15803D',
      okgreenbg: '#EDF7F0',
      unseenbg: '#F1F0EC',
    },
    fontFamily: {
      sans: 'ui-sans-serif, -apple-system, "Segoe UI", Inter, Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace',
    },
  },
  shortcuts: {
    card: 'bg-card border border-line rounded-8px',
    btn: 'inline-flex items-center justify-center gap-2 rounded-6px text-14px font-600 px-4 py-2 cursor-pointer border transition-colors select-none',
    'btn-primary': 'btn bg-ink text-white border-ink hover:bg-black',
    'btn-brand': 'btn bg-brand-700 text-white border-brand-700 hover:bg-brand-800',
    'btn-ghost': 'btn bg-card text-ink border-line hover:border-lineDark hover:bg-paper',
    input:
      'w-full bg-card border border-line rounded-6px px-3 py-2 text-14px text-ink placeholder:text-faint outline-none focus:border-brand-600',
    label: 'block text-12px font-600 uppercase tracking-0.06em text-muted mb-1',
    mono: 'font-mono text-13px leading-6',
  },
})
