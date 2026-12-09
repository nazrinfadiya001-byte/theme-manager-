import { Bell, Search, Menu } from "lucide-react";
import { usePreferences } from "../context/PreferencesContext";

export default function Navbar() {
  const { preferences } = usePreferences();

  return (
    <header className="topbar">
      <button type="button" className="icon-button" aria-label="Menu">
        <Menu size={22} />
      </button>

      <div className="search-box">
        <Search size={18} />
        <input type="search" placeholder="Search..." />
      </div>

      <div className="topbar-right">
        <button type="button" className="notification-button" aria-label="Notifications">
          <Bell size={21} />
          <span>2</span>
        </button>

        <div className="user-mini">
          <div className="avatar">
            {preferences.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <span>{preferences.name}</span>
        </div>
      </div>
    </header>
  );
}