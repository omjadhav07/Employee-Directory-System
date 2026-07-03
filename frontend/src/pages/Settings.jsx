import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import "../style/Settings.css";

function Settings() {
  const { user, changePassword } = useAuth();

  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPw, setSavingPw] = useState(false);

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("pref-dark") === "true"
  );
  const [notifications, setNotifications] = useState(
    () => localStorage.getItem("pref-notifications") !== "false"
  );

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("pref-dark", String(next));
    document.body.classList.toggle("dark-theme", next);
  };

  const toggleNotifications = () => {
    const next = !notifications;
    setNotifications(next);
    localStorage.setItem("pref-notifications", String(next));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (pwForm.newPassword !== pwForm.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    setSavingPw(true);
    try {
      await changePassword(pwForm.currentPassword, pwForm.newPassword);
      toast.success("Password updated successfully");
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="settings-page">
      <h2>Settings</h2>

      <div className="settings-card">
        <h3>Account</h3>

        <div className="settings-row">
          <span>Name</span>
          <span>{user?.name}</span>
        </div>
        <div className="settings-row">
          <span>Email</span>
          <span>{user?.email}</span>
        </div>

        <p className="settings-hint">
          Want to update your name, bio, or avatar? Head to your{" "}
          <Link to="/profile">Profile</Link>.
        </p>
      </div>

      <div className="settings-card">
        <h3>Change Password</h3>

        <form onSubmit={handlePasswordSubmit} className="auth-form">
          <label>
            Current Password
            <input
              type="password"
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              required
            />
          </label>

          <label>
            New Password
            <input
              type="password"
              value={pwForm.newPassword}
              onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
              minLength={6}
              required
            />
          </label>

          <label>
            Confirm New Password
            <input
              type="password"
              value={pwForm.confirmPassword}
              onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
              minLength={6}
              required
            />
          </label>

          <button type="submit" className="auth-btn" disabled={savingPw}>
            {savingPw ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>

      <div className="settings-card">
        <h3>Preferences</h3>

        <div className="settings-toggle-row">
          <div>
            <strong>Dark Mode</strong>
            <p>Switch to a darker color scheme.</p>
          </div>
          <button
            className={`toggle-switch ${darkMode ? "on" : ""}`}
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            <span className="toggle-knob" />
          </button>
        </div>

        <div className="settings-toggle-row">
          <div>
            <strong>Email Notifications</strong>
            <p>Get notified about new hires and updates.</p>
          </div>
          <button
            className={`toggle-switch ${notifications ? "on" : ""}`}
            onClick={toggleNotifications}
            aria-label="Toggle notifications"
          >
            <span className="toggle-knob" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
