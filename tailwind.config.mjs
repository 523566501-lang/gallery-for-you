/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // 科技蓝调主题色板
        tech: {
          900: '#0a0f1a',      // 深邃背景
          800: '#0f172a',      // 主背景色
          700: '#1e293b',      // 卡片背景
          600: '#334155',      // 边框/分隔
          500: '#3b82f6',      // 主蓝色
          400: '#60a5fa',      // 亮蓝色
          300: '#93c5fd',      // 浅蓝色
          accent: '#06b6d4',   // 青蓝强调色
          glow: '#00d4ff',     // 发光效果
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #3b82f6, 0 0 10px #3b82f6' },
          '100%': { boxShadow: '0 0 20px #06b6d4, 0 0 30px #06b6d4' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'tech-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0f172a 100%)',
        'glow-line': 'linear-gradient(90deg, transparent 0%, #3b82f6 50%, transparent 100%)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
