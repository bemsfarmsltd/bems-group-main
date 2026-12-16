"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function ThemeSwitchInline({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? "light" : "dark"} appearance`}
        className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-brand transition-colors cursor-pointer"
      >
        <span
          aria-hidden="true"
          className={`w-2 h-2 rounded-full ${isDark ? "bg-brand" : "bg-ink-muted/60"}`}
        />
        <span>{isDark ? "Theme: Dark" : "Theme: Light"}</span>
      </button>
    );
  }

  return (
    <div className="flex items-center justify-between pt-5 mt-5 border-t border-hairline">
      <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
        Appearance
      </span>
      <div
        role="group"
        aria-label="Theme appearance"
        className="inline-flex items-center p-1 rounded-[10px] bg-surface border border-hairline text-xs font-semibold"
      >
        <button
          type="button"
          onClick={() => isDark && toggleTheme()}
          aria-pressed={!isDark}
          className={`px-3 py-1.5 rounded-[7px] transition-colors cursor-pointer ${
            !isDark
              ? "bg-elevated text-ink shadow-2xs border border-hairline"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          Light
        </button>
        <button
          type="button"
          onClick={() => !isDark && toggleTheme()}
          aria-pressed={isDark}
          className={`px-3 py-1.5 rounded-[7px] transition-colors cursor-pointer ${
            isDark
              ? "bg-elevated text-brand shadow-2xs border border-hairline"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          Dark
        </button>
      </div>
    </div>
  );
}
