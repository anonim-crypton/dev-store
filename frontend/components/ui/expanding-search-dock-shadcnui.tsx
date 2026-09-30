"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useState, type FormEvent } from "react";

type ExpandingSearchDockProps = {
  onSearch?: (query: string) => void;
  placeholder?: string;
  isDark?: boolean;
};

export function ExpandingSearchDock({
  onSearch,
  placeholder = "Search tools, packages, templates...",
  isDark = true,
}: ExpandingSearchDockProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState("");

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCollapse = () => {
    setIsExpanded(false);
    setQuery("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onSearch && query) {
      onSearch(query);
    }
  };

  return (
    <div className="relative w-full">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="icon"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={handleExpand}
            type="button"
            aria-label="Open search"
            style={{ borderRadius: "60px" }}
            className={`flex h-11 w-11 items-center justify-center border transition-colors cursor-pointer ${
              isDark
                ? "border-slate-800 bg-[#12131a] text-slate-300 hover:bg-slate-800/80"
                : "border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Search className="h-5 w-5" />
          </motion.button>
        ) : (
          <motion.form
            key="input"
            initial={{ width: 44, opacity: 0 }}
            animate={{ width: "min(320px, calc(100vw - 2rem))", opacity: 1 }}
            exit={{ width: 44, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            onSubmit={handleSubmit}
            className="relative"
          >
            <motion.div
              initial={{ backdropFilter: "blur(0px)" }}
              animate={{ backdropFilter: "blur(12px)" }}
              className={`relative flex h-12 items-center gap-2 overflow-hidden rounded-full border shadow-lg focus-within:ring-2 focus-within:ring-slate-500/30 ${
                isDark
                  ? "border-slate-800 bg-[#12131a]/90 text-slate-200"
                  : "border-slate-300 bg-white/90 text-slate-900"
              }`}
            >
              <div className="ml-4 shrink-0">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                autoFocus
                aria-label={placeholder}
                className="search-dock-input h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-500"
              />
         
              <motion.button
                type="button"
                onClick={handleCollapse}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close search"
                className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-slate-800/40 text-slate-400 hover:text-white cursor-pointer border29px"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
