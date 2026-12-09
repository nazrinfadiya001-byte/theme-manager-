import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
  Moon,
  Palette,
  Sun,
  UserRound,
} from "lucide-react";
import { usePreferences } from "../context/PreferencesContext";

const themeLabels = {
  light: "Light mode",
  dark: "Dark mode",
  "neon-green": "Neon Green",
  blue: "Blue mode",
  red: "Red mode",
  pink: "Pink mode",
};

export default function Dashboard() {
  const { preferences } = usePreferences();

  const currentTheme = preferences.theme || "light";
  const displayName = preferences.displayName || "User";

  const isDark = currentTheme !== "light";

  return (
    <main className="min-h-full space-y-8 bg-[var(--background)] p-5 text-[var(--text)] sm:p-7 lg:p-8">
      {/* Welcome banner */}
      <section className="dashboard-hero relative isolate overflow-hidden rounded-3xl p-7 text-white sm:p-10">
        <div className="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 right-24 -z-10 h-64 w-64 rounded-full bg-white/5" />

        <p className="text-sm font-medium uppercase tracking-wide text-white/80">
          Your personal workspace
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome back, {displayName}!
        </h1>

        <p className="mt-3 max-w-xl text-base leading-6 text-white/85">
          Manage your profile and personalize your experience from one simple
          dashboard.
        </p>

        <Link
          to="/settings"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[var(--accent)] transition hover:bg-white/90"
        >
          Open settings
          <ArrowRight size={17} />
        </Link>
      </section>

      {/* Overview */}
      <section>
        <div>
          <h2 className="text-lg font-bold">Your overview</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            A quick look at your current preferences.
          </p>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {/* Current theme */}
          <article className="dashboard-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--muted)]">Current theme</p>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                {isDark ? <Moon size={20} /> : <Sun size={20} />}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold">
              {themeLabels[currentTheme] || currentTheme}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Your selected appearance is active.
            </p>
          </article>

          {/* Theme status */}
          <article className="dashboard-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--muted)]">Theme status</p>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <CheckCircle2 size={20} />
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold">Active</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Your selected theme is applied globally.
            </p>
          </article>

          {/* Profile */}
          <article className="dashboard-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--muted)]">Profile</p>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <UserRound size={20} />
              </span>
            </div>

            <h3 className="mt-4 break-words text-2xl font-bold">
              {displayName}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Display name used across the app.
            </p>
          </article>
        </div>
      </section>

      {/* Quick actions */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <Palette size={20} />
          </span>

          <div>
            <h2 className="font-bold">Quick actions</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Update your preferences anytime.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Link
            to="/profile"
            className="dashboard-action flex items-center gap-3 rounded-xl border border-[var(--border)] px-4 py-4 text-sm font-medium transition hover:bg-[var(--hover)]"
          >
            <UserRound size={18} />
            <span>Edit profile</span>
            <ArrowRight className="ml-auto" size={18} />
          </Link>

          <Link
            to="/settings"
            className="dashboard-action flex items-center gap-3 rounded-xl border border-[var(--border)] px-4 py-4 text-sm font-medium transition hover:bg-[var(--hover)]"
          >
            <LayoutDashboard size={18} />
            <span>Manage settings</span>
            <ArrowRight className="ml-auto" size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}