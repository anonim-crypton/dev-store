"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemePreference = "system" | "light" | "dark";
export type Locale = "en" | "uz" | "ru";

type ThemeContextValue = {
  theme: ThemePreference;
  setTheme: (theme: ThemePreference) => void;
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const LocaleContext = createContext<LocaleContextValue | null>(null);
const THEME_STORAGE_KEY = "devstore-theme";
const LOCALE_STORAGE_KEY = "devstore-locale";
const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";
const subscribers = new Set<() => void>();
const localeSubscribers = new Set<() => void>();
const getServerThemeSnapshot = (): ThemePreference => "dark";
const getServerLocaleSnapshot = (): Locale => "uz";

function isThemePreference(value: string | null): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "uz" || value === "ru";
}

function getThemeSnapshot(): ThemePreference {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(storedTheme) ? storedTheme : "dark";
  } catch {
    return "dark";
  }
}

function subscribeToTheme(subscriber: () => void) {
  subscribers.add(subscriber);
  if (subscribers.size === 1) {
    window.addEventListener("storage", handleStorageChange);
  }

  return () => {
    subscribers.delete(subscriber);
    if (subscribers.size === 0) {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

function handleStorageChange(event: StorageEvent) {
  if (event.key === THEME_STORAGE_KEY) {
    subscribers.forEach((subscriber) => subscriber());
  }
}

function getLocaleSnapshot(): Locale {
  try {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(storedLocale) ? storedLocale : "uz";
  } catch {
    return "uz";
  }
}

function handleLocaleStorageChange(event: StorageEvent) {
  if (event.key === LOCALE_STORAGE_KEY) {
    localeSubscribers.forEach((subscriber) => subscriber());
  }
}

function subscribeToLocale(subscriber: () => void) {
  localeSubscribers.add(subscriber);
  if (localeSubscribers.size === 1) {
    window.addEventListener("storage", handleLocaleStorageChange);
  }

  return () => {
    localeSubscribers.delete(subscriber);
    if (localeSubscribers.size === 0) {
      window.removeEventListener("storage", handleLocaleStorageChange);
    }
  };
}

function saveLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Language changes still apply when browser storage is unavailable.
  }
  document.documentElement.lang = locale;
  localeSubscribers.forEach((subscriber) => subscriber());
}

function saveTheme(theme: ThemePreference) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Theme changes still apply when browser storage is unavailable.
  }
  subscribers.forEach((subscriber) => subscriber());
  applyTheme(theme, window.matchMedia(SYSTEM_THEME_QUERY).matches);
}

function applyTheme(theme: ThemePreference, systemIsDark: boolean) {
  const resolvedTheme = theme === "system" ? (systemIsDark ? "dark" : "light") : theme;
  const root = document.documentElement;

  root.classList.toggle("dark", resolvedTheme === "dark");
  root.classList.toggle("light", resolvedTheme === "light");
  root.style.colorScheme = resolvedTheme;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const setTheme = useCallback(
    (nextTheme: ThemePreference) => saveTheme(nextTheme),
    [],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(SYSTEM_THEME_QUERY);
    applyTheme(theme, mediaQuery.matches);

    function updateSystemTheme() {
      if (theme === "system") {
        applyTheme("system", mediaQuery.matches);
      }
    }

    mediaQuery.addEventListener("change", updateSystemTheme);
    return () => mediaQuery.removeEventListener("change", updateSystemTheme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={useMemo(() => ({ theme, setTheme }), [theme, setTheme])}>
      {children}
    </ThemeContext.Provider>
  );
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );
  const setLocale = useCallback((nextLocale: Locale) => saveLocale(nextLocale), []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
}
