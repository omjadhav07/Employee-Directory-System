import { useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import "../style/Profile.css";

const AVATAR_OPTIONS = ["🧑‍💼", "👩‍💼", "🧑‍💻", "👩‍💻", "🧑‍🎓", "🦸", "🧙", "🐱"];

function Profile() {
  const { user, updateProfile, logout } = useAuth();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    bio: user?.bio || "",
    avatar: user?.avatar || "🧑‍💼",
  });

  if (!user) return null;

  const startEditing = () => {
    setForm({ name: user.name, bio: user.bio, avatar: user.avatar });
    setEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await updateProfile(form);
      toast.success("Profile updated!");
      setEditing(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">{editing ? form.avatar : user.avatar}</div>

        {!editing ? (
          <>
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <p className="profile-bio">
              {user.bio || "No bio yet — tell us about yourself!"}
            </p>

            <div className="profile-actions">
              <button className="auth-btn" onClick={startEditing}>
                ✏ Edit Profile
              </button>
              <button className="logout-btn-outline" onClick={logout}>
                Logout
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSave} className="auth-form">
            <label>
              Avatar
              <div className="avatar-picker">
                {AVATAR_OPTIONS.map((a) => (
                  <button
                    type="button"
                    key={a}
                    className={`avatar-option ${form.avatar === a ? "selected" : ""}`}
                    onClick={() => setForm({ ...form, avatar: a })}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </label>

            <label>
              Name
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>

            <label>
              Bio
              <textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                rows={3}
                placeholder="A short bio about you..."
              />
            </label>

            <div className="profile-actions">
              <button type="submit" className="auth-btn" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                className="logout-btn-outline"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Profile;
