import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ],
      },
      colors: {
        background: '#F5F5F7',
        foreground: '#1D1D1F',
        'card-background': '#FFFFFF',
        'primary-text': '#1D1D1F',
        'secondary-text': '#86868B',
        'accent-green': '#34C759',
        'icon-background': '#000000',
        divider: '#E5E5EA',
      },
      borderRadius: {
        'xl': '20px',
      }
    },
  },
  plugins: [],
};

export default config;
