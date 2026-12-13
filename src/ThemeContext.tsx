import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

type Theme = 'modern' | 'terminal';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'modern',
  toggleTheme: () => {},
});

const getThemeFromPath = (pathname: string): Theme =>
  pathname === '/terminal' || pathname === '/cli' ? 'terminal' : 'modern';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return getThemeFromPath(window.location.pathname);
    }
    return 'modern';
  });

  useEffect(() => {
    const handlePopState = () => {
      setTheme(getThemeFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'modern' ? 'terminal' : 'modern'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
