import { createContext, useContext, useEffect, useState } from "react";

const PreferencesContext = createContext(null);

export const DEFAULT_PREFERENCES = {
  theme: "light",
  displayName: "Alex Morgan",
  email: "alex.morgan@example.com",
  phone: "",
  location: "",
  bio: "",
};

export const THEMES = [
  { id: "light", name: "Light", description: "Bright and clean", color: "#6366f1" },
  { id: "dark", name: "Dark", description: "Comfortable in low light", color: "#818cf8" },
  { id: "neon-green", name: "Neon Green", description: "Bold and vibrant", color: "#39ff14" },
  { id: "blue", name: "Blue", description: "Cool and focused", color: "#3b82f6" },
  { id: "red", name: "Red", description: "Strong and energetic", color: "#ef4444" },
  { id: "pink", name: "Pink", description: "Bright and expressive", color: "#ec4899" },
];

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem("user-preferences");

      if (!saved) {
        return { ...DEFAULT_PREFERENCES };
      }

      return {
        ...DEFAULT_PREFERENCES,
        ...JSON.parse(saved),
      };
    } catch {
      return { ...DEFAULT_PREFERENCES };
    }
  });

  useEffect(() => {
    localStorage.setItem("user-preferences", JSON.stringify(preferences));
    document.documentElement.dataset.theme = preferences.theme;
  }, [preferences]);

  const setTheme = (theme) => {
    setPreferences((current) => ({
      ...current,
      theme,
    }));
  };

  const updateDisplayName = (displayName) => {
    setPreferences((current) => ({
      ...current,
      displayName,
    }));
  };

  const updateProfile = (profileData) => {
    setPreferences((current) => ({
      ...current,
      ...profileData,
    }));
  };

  const resetPreferences = () => {
    setPreferences({ ...DEFAULT_PREFERENCES });
  };

  return (
    <PreferencesContext.Provider
      value={{
        preferences,
        setTheme,
        updateDisplayName,
        updateProfile,
        resetPreferences,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);

  if (!context) {
    throw new Error(
      "usePreferences must be used within PreferencesProvider"
    );
  }

  return context;
}