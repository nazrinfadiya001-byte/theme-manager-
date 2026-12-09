import { Moon, RotateCcw, Sun, UserRound } from "lucide-react";
import { useState } from "react";
import { usePreferences } from "../context/PreferencesContext";

export default function Settings() {
  const { preferences, setTheme, updateDisplayName, resetPreferences } =
    usePreferences();

  const [name, setName] = useState(preferences.displayName);
  const [saved, setSaved] = useState(false);

  const saveName = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) return;

    updateDisplayName(trimmedName);
    setName(trimmedName);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Reset your theme and display name to the default preferences?"
    );

    if (confirmed) {
      resetPreferences();
      setName("Alex Morgan");
      setSaved(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Customize how your application looks and behaves.
        </p>
      </div>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
        <div className="mb-5">
          <h2 className="font-bold">Appearance</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Choose your preferred application theme.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`rounded-2xl border p-4 text-left transition ${
              preferences.theme === "light"
                ? "border-indigo-500 ring-2 ring-indigo-500/20"
                : "border-[var(--border)] hover:bg-[var(--hover)]"
            }`}
            aria-pressed={preferences.theme === "light"}
          >
            <Sun size={22} className="mb-4 text-amber-500" />
            <p className="font-semibold">Light mode</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Bright and clean appearance
            </p>
          </button>

          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`rounded-2xl border p-4 text-left transition ${
              preferences.theme === "dark"
                ? "border-indigo-500 ring-2 ring-indigo-500/20"
                : "border-[var(--border)] hover:bg-[var(--hover)]"
            }`}
            aria-pressed={preferences.theme === "dark"}
          >
            <Moon size={22} className="mb-4 text-indigo-500" />
            <p className="font-semibold">Dark mode</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Comfortable in low-light environments
            </p>
          </button>
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
        <div className="mb-5 flex items-center gap-3">
          <UserRound size={20} className="text-indigo-600" />
          <div>
            <h2 className="font-bold">Display name</h2>
            <p className="text-sm text-[var(--muted)]">
              Your name appears throughout the application.
            </p>
          </div>
        </div>

        <form onSubmit={saveName} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-indigo-500"
            placeholder="Enter your display name"
            required
            maxLength={60}
          />
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Save name
          </button>
        </form>

        {saved && (
          <p className="mt-3 text-sm font-medium text-emerald-600">
            Display name updated successfully.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-4 rounded-3xl border border-rose-200 bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-bold">Reset preferences</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Restore the default theme and display name.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
        >
          <RotateCcw size={16} /> Reset to default
        </button>
      </section>
    </div>
  );
}