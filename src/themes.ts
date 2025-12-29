import type { DefaultTheme } from "styled-components";

export const Themes: Record<'light' | 'dark', DefaultTheme> = {
  light: {
    bgDefault: '#ffffff',
    textColor: '#1a1a1a',
    submitColor: '#1976d2',
    svgColor: '#1976d2',
    defaultShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
  dark: {
    bgDefault: '#121212',
    textColor: '#e0e0e0',
    submitColor: '#90caf9',
    svgColor: '#90caf9',
    defaultShadow: '0 4px 12px rgba(0, 0, 0, 0.6)',
  },
};
