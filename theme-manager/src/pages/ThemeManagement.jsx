import { Check, Palette } from "lucide-react";
import { THEMES, usePreferences } from "../context/PreferencesContext";

export default function ThemeManagement() {
  const { preferences, setTheme } = usePreferences();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Palette size={24} />
        </div>

        <h1 className="text-2xl font-bold">Theme Management</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Choose a theme. Your selection updates the entire application.
        </p>
      </div>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
        <div className="mb-6">
          <h2 className="font-bold">Available themes</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Current theme: <span className="font-semibold text-[var(--accent)]">
              {THEMES.find((theme) => theme.id === preferences.theme)?.name}
            </span>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((theme) => {
            const selected = preferences.theme === theme.id;

            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setTheme(theme.id)}
                aria-pressed={selected}
                className={`theme-card ${selected ? "theme-card-selected" : ""}`}
              >
                <div className="theme-preview">
                  <span style={{ backgroundColor: theme.color }} />
                  <span />
                  <span />
                </div>

                <div className="mt-4 flex items-start justify-between gap-3 text-left">
                  <div>
                    <h3 className="font-semibold">{theme.name}</h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {theme.description}
                    </p>
                  </div>

                  <span
                    className="theme-color-dot"
                    style={{ backgroundColor: theme.color }}
                  >
                    {selected && <Check size={15} />}
                  </span>
                </div>

                {selected && (
                  <span className="mt-4 inline-block text-xs font-semibold text-[var(--accent)]">
                    Currently selected
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}