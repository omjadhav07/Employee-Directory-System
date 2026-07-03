import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style/Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="left">
        <span className="menu-icon">&#9776;</span>
        <h1 className="logo">Employee Directory</h1>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>

        {user ? (
          <>
            <li>
              <Link to="/profile">{user.avatar} {user.name}</Link>
            </li>
            <li>
              <button className="nav-logout" onClick={logout}>Logout</button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
