import React from 'react';
import ReactDOM from 'react-dom/client';
import { FluentProvider } from '@fluentui/react-components';
import App from './App';
import { getThemePref, setThemePref } from './storage';
import { binpoinDarkTheme, binpoinLightTheme } from './theme';
import './global.css';

function Root() {
  const [themeMode, setThemeMode] = React.useState<'light' | 'dark'>(() => getThemePref());

  const toggleTheme = React.useCallback(() => {
    setThemeMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      setThemePref(next);
      return next;
    });
  }, []);

  return (
    <FluentProvider theme={themeMode === 'dark' ? binpoinDarkTheme : binpoinLightTheme}>
      <App themeMode={themeMode} onToggleTheme={toggleTheme} />
    </FluentProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
