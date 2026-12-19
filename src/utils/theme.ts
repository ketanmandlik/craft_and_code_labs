export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'studio-theme';

const THEME_META_COLOR: Record<Theme, string> = {
  light: '#F8FAFC',
  dark: '#09090f',
};

/**
 * Reads the persisted theme from localStorage, defaulting to 'light' for first-time
 * visitors regardless of operating system color-scheme preference.
 */
export function getStoredTheme(): Theme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/**
 * Applies the selected theme to the document root and updates browser theme-color metadata.
 */
export function applyTheme(theme: Theme, persist = true): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_META_COLOR[theme]);
  }
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* Storage is optional. */
    }
  }
}
