import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Settings,
  Palette,
  SlidersHorizontal,
} from "lucide-react";

const links = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Profile", path: "/profile", icon: UserRound },
  { label: "Theme Management", path: "/themes", icon: Palette },
  { label: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-5 md:flex">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--accent)] text-white">
          <SlidersHorizontal size={22} />
        </div>
        <div>
          <p className="font-bold text-[var(--text)]">PreferenceHub</p>
          <p className="text-xs text-[var(--muted)]">User workspace</p>
        </div>
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
        Workspace
      </p>

      <nav className="space-y-2">
        {links.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-[var(--accent)] text-white shadow-md"
                  : "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)]"
              }`
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl bg-[var(--soft)] p-4">
        <p className="text-sm font-semibold text-[var(--text)]">Your preferences</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          Personalize your theme and profile details.
        </p>
      </div>
    </aside>
  );
}