/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Background System
        'primary-bg': '#F8F9FA',
        'card-bg': '#FFFFFF',
        'section-bg': '#F1F3F5',

        // Neutral Grays (Structure System)
        'border-color': '#E5E7EB',
        'row-hover': '#F3F4F6',
        'input-border': '#D1D5DB',
        'disabled-bg': '#F3F4F6',

        // Text System
        'primary-text': '#111827',
        'secondary-text': '#374151',
        'muted-text': '#6B7280',
        'disabled-text': '#9CA3AF',

        // Primary Brand Accent (Corporate Blue)
        'primary-blue': '#2563EB',
        'primary-blue-hover': '#1D4ED8',
        'primary-blue-bg': '#EFF6FF',

        // Status Colors
        'success': '#16A34A',
        'success-bg': '#DCFCE7',
        'warning': '#D97706',
        'warning-bg': '#FEF3C7',
        'critical': '#DC2626',
        'critical-bg': '#FEE2E2',
        'on-trip': '#2563EB',

        // Chart Colors
        'chart-blue': '#2563EB',
        'chart-green': '#16A34A',
        'chart-orange': '#D97706',
        'chart-red': '#DC2626',
        'chart-gray': '#6B7280',

        // Legacy colors (keeping for compatibility)
        'deep-navy': '#1a202c',
        'corporate-blue': '#2563EB',
        'accent-green': '#16A34A',
        'danger': '#DC2626',
        'slate-50': '#f8fafc',
        'slate-100': '#f1f5f9',
        'slate-200': '#e2e8f0',
        'slate-300': '#cbd5e1',
        'slate-400': '#94a3b8',
        'slate-500': '#64748b',
        'slate-600': '#475569',
        'slate-700': '#334155',
        'slate-800': '#1e293b',
        'slate-900': '#0f172a',
      },
      borderRadius: {
        '20': '20px',
      },
      boxShadow: {
        'soft': '0 1px 2px rgba(0,0,0,0.05)',
        'card': '0 4px 6px rgba(0,0,0,0.04)',
        'enterprise': '0 1px 2px rgba(0,0,0,0.05)',
      },
      backdropBlur: {
        'glass': 'blur(16px)',
      },
      fontFamily: {
        'inter': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
