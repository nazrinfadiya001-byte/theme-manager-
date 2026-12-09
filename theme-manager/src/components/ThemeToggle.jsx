import { Moon, Sun } from "lucide-react";
import { usePreferences } from "../context/PreferencesContext";

export default function ThemeToggle() {
  const { preferences, setTheme } = usePreferences();
  const isDark = preferences.theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)] transition hover:opacity-80"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
      <span>{isDark ? "Dark mode" : "Light mode"}</span>
    </button>
  );
}