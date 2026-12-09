import { useEffect, useState } from "react";
import { Check, Pencil } from "lucide-react";
import { usePreferences } from "../context/PreferencesContext";

export default function Profile() {
  const { preferences, updateProfile } = usePreferences();

  const [form, setForm] = useState({
    displayName: preferences.displayName || "",
    email: preferences.email || "",
    phone: preferences.phone || "",
    location: preferences.location || "",
    bio: preferences.bio || "",
  });

  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  // Keep form in sync when profile data changes elsewhere in the app.
  useEffect(() => {
    setForm({
      displayName: preferences.displayName || "",
      email: preferences.email || "",
      phone: preferences.phone || "",
      location: preferences.location || "",
      bio: preferences.bio || "",
    });
  }, [
    preferences.displayName,
    preferences.email,
    preferences.phone,
    preferences.location,
    preferences.bio,
  ]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleEdit = () => {
    setSaved(false);
    setEditing(true);
  };

  const handleCancel = () => {
    setForm({
      displayName: preferences.displayName || "",
      email: preferences.email || "",
      phone: preferences.phone || "",
      location: preferences.location || "",
      bio: preferences.bio || "",
    });

    setEditing(false);
    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();

    const updatedProfile = {
      displayName: form.displayName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      bio: form.bio.trim(),
    };

    if (!updatedProfile.displayName || !updatedProfile.email) {
      return;
    }

    updateProfile(updatedProfile);
    setForm(updatedProfile);
    setEditing(false);
    setSaved(true);
  };

  const initials = (preferences.displayName || "User")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text)]">
          User Profile
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          View and update your personal information.
        </p>
      </div>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
        {/* Profile heading */}
        <div className="flex flex-wrap items-center gap-4 border-b border-[var(--border)] pb-6">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[var(--accent-soft)] text-xl font-bold text-[var(--accent)]">
            {initials}
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold text-[var(--text)]">
              {preferences.displayName || "Your name"}
            </h2>
            <p className="break-all text-sm text-[var(--muted)]">
              {preferences.email || "Add your email"}
            </p>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={handleEdit}
              className="ml-auto inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--hover)]"
            >
              <Pencil size={16} />
              Edit profile
            </button>
          )}
        </div>

        {/* Editable profile fields */}
        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text)]">
                Display name *
              </span>
              <input
                name="displayName"
                value={form.displayName}
                onChange={handleChange}
                disabled={!editing}
                required
                maxLength={60}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)] disabled:cursor-default disabled:opacity-80"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text)]">
                Email address *
              </span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                disabled={!editing}
                required
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)] disabled:cursor-default disabled:opacity-80"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text)]">
                Phone number
              </span>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter phone number"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)] disabled:cursor-default disabled:opacity-80"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text)]">
                Location
              </span>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter your location"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)] disabled:cursor-default disabled:opacity-80"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-[var(--text)]">
              Profile information
            </span>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              disabled={!editing}
              rows={4}
              maxLength={500}
              placeholder="Write a little about yourself..."
              className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)] disabled:cursor-default disabled:opacity-80"
            />
          </label>

          {editing && (
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="theme-primary-button inline-flex items-center gap-2"
              >
                <Check size={17} />
                Save changes
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--hover)]"
              >
                Cancel
              </button>
            </div>
          )}

          {saved && !editing && (
            <p className="text-sm font-medium text-[var(--accent)]">
              Profile updated successfully.
            </p>
          )}
        </form>
      </section>
    </div>
  );
}