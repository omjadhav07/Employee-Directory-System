import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style/Sidebar.css";

function Sidebar({ menuOpen, setMenuOpen }) {
  const { user, logout } = useAuth();

  return (
    <>
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <div className={`sidebar ${menuOpen ? "show" : ""}`}>
        <h2 className="logo" style={{ textAlign: "center", margin: "20px 0", color: "#fff" }}>
          🎓 Employee Management System
        </h2>

        <ul className="menu">
          <li><Link to="/">🏠 Dashboard</Link></li>
          <li><Link to="/profile">👤 Profile</Link></li>
          <li><Link to="/employees">👨‍💼 Employees</Link></li>
          <li><Link to="/departments">📚 Departments</Link></li>
          <li><Link to="/reports">📊 Reports</Link></li>
          <li><Link to="/settings">⚙ Settings</Link></li>
        </ul>

        {user && (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </>
  );
}

export default Sidebar;
