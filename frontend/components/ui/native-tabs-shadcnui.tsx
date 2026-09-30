"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface NativeTabsProps {
  items: TabItem[];
  className?: string;
}

export function NativeTabs({ items, className }: NativeTabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  return (
    <div className={cn("space-y-6", className)}>
      {/* Tab headers */}
      <div className="flex items-center gap-2 p-1 bg-[#12131a] border border-slate-800 rounded-2xl w-fit">
        {items.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer",
              activeId === tab.id
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "text-slate-400 hover:text-white"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div>
        {items.find((tab) => tab.id === activeId)?.content}
      </div>
    </div>
  );
}
