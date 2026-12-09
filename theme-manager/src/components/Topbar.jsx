import { Bell, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { usePreferences } from "../context/PreferencesContext";

export default function Topbar() {
  const { preferences } = usePreferences();

  const initials = preferences.displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 lg:px-8">
      <div>
        <p className="text-sm text-[var(--muted)]">Workspace</p>
        <p className="font-semibold text-[var(--text)]">Personal dashboard</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 sm:flex">
          <Search size={16} className="text-[var(--muted)]" />
          <input
            className="w-32 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
            placeholder="Search..."
            aria-label="Search"
          />
        </div>

        <ThemeToggle />

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] text-[var(--muted)] hover:bg-[var(--hover)]"
          aria-label="Notifications"
          onClick={() => alert("You are all caught up!")}
        >
          <Bell size={18} />
        </button>

        <div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
          {initials}
        </div>
      </div>
    </header>
  );
}