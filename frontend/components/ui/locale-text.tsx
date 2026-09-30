"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import type { Locale } from "@/app/providers";

export function LocaleText({
  children,
  locale,
  className,
}: {
  children: ReactNode;
  locale: Locale;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.span
        animate={{ opacity: 1, y: 0 }}
        className={className}
        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -2 }}
        initial={reduceMotion ? false : { opacity: 0, y: 3 }}
        key={locale}
        transition={{ duration: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}
