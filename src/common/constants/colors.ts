import {lightTheme, Theme} from '../themes';

// Default export for backward compatibility (light theme)
export const colors = lightTheme;

// Helper function to get theme colors
export const getThemeColors = (theme: Theme) => theme;

// Re-export theme types for convenience
export type {Theme} from '../themes';
