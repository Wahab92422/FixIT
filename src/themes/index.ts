import type {LightTheme} from './light-theme';
import type {DarkTheme} from './dark-theme';

export {lightTheme} from './light-theme';
export {darkTheme} from './dark-theme';
export type {LightTheme} from './light-theme';
export type {DarkTheme} from './dark-theme';

export type Theme = LightTheme | DarkTheme;

export type ThemeMode = 'light' | 'dark';

