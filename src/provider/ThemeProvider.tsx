import { ChakraProvider, type SystemContext } from '@chakra-ui/react';
import { type PropsWithChildren, useLayoutEffect } from 'react';

import { type ColorMode } from '../theme';
import { DISABLE_TRANSITIONS_CLASS } from '../theme/globalCss';

interface ThemeProviderProps extends PropsWithChildren {
  /** The Chakra design system. */
  system: SystemContext;
  /** The resolved color mode. */
  forcedTheme?: ColorMode;
}

export function ThemeProvider({
  system,
  forcedTheme,
  children,
}: ThemeProviderProps) {
  useLayoutEffect(() => {
    const root = document.documentElement;

    // Disable transitions during the theme change, otherwise elements with
    // a color-related transition (buttons, inputs, etc.) visibly animate to
    // their new colors instead of flipping instantly.
    // This matches disableTransitionOnChange behavior in next-themes.
    //
    // The CSS rule for this class lives in globalCss rather than in an
    // injected <style> element, so that it works under a Content Security
    // Policy that does not allow 'unsafe-inline' styles.
    root.classList.add(DISABLE_TRANSITIONS_CLASS);

    root.classList.remove('light', 'dark');
    if (forcedTheme) {
      root.classList.add(forcedTheme);
      root.style.colorScheme = forcedTheme;
    } else {
      root.style.colorScheme = '';
    }

    // Force a style recalculation before restoring transitions.
    void window.getComputedStyle(document.body).opacity;

    const id = setTimeout(() => {
      root.classList.remove(DISABLE_TRANSITIONS_CLASS);
    }, 1);

    return () => {
      clearTimeout(id);
      root.classList.remove(DISABLE_TRANSITIONS_CLASS);
      root.classList.remove('light', 'dark');
      root.style.colorScheme = '';
    };
  }, [forcedTheme]);

  return <ChakraProvider value={system}>{children}</ChakraProvider>;
}
