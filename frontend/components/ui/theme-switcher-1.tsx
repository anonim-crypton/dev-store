"use client";

import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";
import { useLocale, useTheme } from "@/app/providers";
import { LocaleText } from "@/components/ui/locale-text";

const themes = {
  en: [
    { value: "light", label: "Light", accessibleLabel: "Light theme", icon: Sun },
    { value: "dark", label: "Dark", accessibleLabel: "Dark theme", icon: Moon },
  ],
  uz: [
    { value: "light", label: "Yorug‘", accessibleLabel: "Yorug‘ mavzu", icon: Sun },
    { value: "dark", label: "Qorong‘i", accessibleLabel: "Qorong‘i mavzu", icon: Moon },
  ],
  ru: [
    { value: "light", label: "Светлая", accessibleLabel: "Светлая тема", icon: Sun },
    { value: "dark", label: "Тёмная", accessibleLabel: "Тёмная тема", icon: Moon },
  ],
} as const;

export function ThemeSwitcher() {
  const { setTheme, theme } = useTheme();
  const { locale } = useLocale();
  const activeTheme = theme ?? "system";

  return (
    <div
      aria-label={
        locale === "en" ? "Color theme" : locale === "ru" ? "Цветовая тема" : "Rang mavzusi"
      }
      className="theme-switcher"
      role="group"
    >
      {themes[locale].map(({ value, label, accessibleLabel, icon: Icon }) => (
        <button
          aria-label={accessibleLabel}
          aria-pressed={activeTheme === value}
          className={cn(
            "theme-switcher-option",
            activeTheme === value && "is-active",
          )}
          key={value}
          onClick={() => setTheme(value)}
          title={accessibleLabel}
          type="button"
        >
          {activeTheme === value && (
            <motion.span
              className="theme-switcher-indicator"
              layoutId="theme-switcher-indicator"
              transition={{ type: "spring", stiffness: 500, damping: 36 }}
            />
          )}
          <Icon aria-hidden="true" className="theme-switcher-icon" size={15} />
          <span className="theme-switcher-label">
            <LocaleText locale={locale}>{label}</LocaleText>
          </span>
        </button>
      ))}
    </div>
  );
}
