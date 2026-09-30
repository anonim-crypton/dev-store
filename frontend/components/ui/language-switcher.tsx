"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocale, type Locale } from "@/app/providers";
import { LocaleText } from "@/components/ui/locale-text";

const languageOptions: {
  value: Locale;
  label: string;
  shortLabel: string;
}[] = [
  { value: "uz", label: "O‘zbek", shortLabel: "UZ" },
  { value: "ru", label: "Русский", shortLabel: "RU" },
  { value: "en", label: "English", shortLabel: "EN" },
];

const switcherLabels: Record<Locale, string> = {
  en: "Change language",
  uz: "Tilni o‘zgartirish",
  ru: "Сменить язык",
};

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedLanguage = languageOptions.find(
    (option) => option.value === locale,
  ) ?? languageOptions[0];

  useEffect(() => {
    if (!isOpen) return;

    const selectedIndex = languageOptions.findIndex(
      (option) => option.value === locale,
    );
    optionRefs.current[selectedIndex]?.focus();

    function closeOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, locale]);

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = languageOptions.findIndex(
      (option) => option.value === locale,
    );
    let nextIndex: number | undefined;

    if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % languageOptions.length;
    } else if (event.key === "ArrowUp") {
      nextIndex =
        (currentIndex - 1 + languageOptions.length) % languageOptions.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = languageOptions.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      optionRefs.current[nextIndex]?.focus();
    }
  }

  function chooseLanguage(value: Locale) {
    setLocale(value);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="language-switcher" ref={containerRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={switcherLabels[locale]}
        className="language-switcher-trigger"
        onClick={() => setIsOpen((open) => !open)}
        ref={triggerRef}
        title={switcherLabels[locale]}
        type="button"
      >
        <span aria-hidden="true" className="language-switcher-short">
          <LocaleText locale={locale}>
            {selectedLanguage.shortLabel}
          </LocaleText>
        </span>
        <ChevronDown aria-hidden="true" size={14} />
      </button>
      {isOpen && (
        <div
          aria-label={switcherLabels[locale]}
          className="language-switcher-menu"
          onKeyDown={handleMenuKeyDown}
          role="menu"
        >
          {languageOptions.map((option, index) => (
            <button
              aria-checked={locale === option.value}
              className={`language-option${locale === option.value ? " is-selected" : ""}`}
              key={option.value}
              onClick={() => chooseLanguage(option.value)}
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              role="menuitemradio"
              tabIndex={locale === option.value ? 0 : -1}
              type="button"
            >
              <span>{option.label}</span>
              {locale === option.value && (
                <Check aria-hidden="true" className="language-option-check" size={17} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
