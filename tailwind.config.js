/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        lg: '2rem',
      },
    },
    extend: {
      colors: {
        // 暗色"夜读"主题:深蓝灰背景层
        night: {
          950: '#0B0F14',
          900: '#0F1419', // 主背景
          850: '#141A21',
          800: '#1A1F26', // 卡片背景
          750: '#1F2630',
          700: '#232931', // 悬停
          600: '#2D3540', // 边框
          500: '#3D4756',
        },
        // 暖白文字层
        ink: {
          50: '#FAFAFA',
          100: '#E6E6E6', // 主文字
          200: '#D1D5DB',
          300: '#B0B7C3',
          400: '#9CA3AF', // 次要文字
          500: '#6B7280',
        },
        // 覆盖默认 amber,暖琥珀强调色(如案头台灯)
        amber: {
          300: '#FFD166',
          400: '#F0B429', // 主强调色
          500: '#E09E15',
          600: '#C4830E',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
        serif: ['"Noto Serif SC"', '"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '720px',
        content: '1100px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
