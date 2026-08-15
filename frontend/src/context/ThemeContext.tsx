import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  ThemeProvider,
  CssBaseline,
} from "@mui/material";

import {
  lightTheme,
  darkTheme,
} from "../theme/theme";

const THEME_STORAGE_KEY = "keystone-theme-mode";

interface ThemeContextType {
  darkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

function getInitialDarkMode() {
  if (typeof window === "undefined") {
    return false;
  }

  const stored = localStorage.getItem(THEME_STORAGE_KEY);

  if (stored === "dark") {
    return true;
  }

  if (stored === "light") {
    return false;
  }

  return false;
}

export function ThemeContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  useEffect(() => {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const theme = useMemo(
    () => (darkMode ? darkTheme : lightTheme),
    [darkMode]
  );

  return (
    <ThemeContext.Provider
      value={{ darkMode, toggleTheme }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useThemeContext must be used inside ThemeContextProvider"
    );
  }

  return context;
}
