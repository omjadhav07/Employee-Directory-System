import { Link } from "react-router-dom";
import { useEmployees } from "../hooks/useEmployees";
import "../style/Home.css";

function Home() {
  const { employees, loading, error } = useEmployees();

  if (loading) return <div className="page-loader">Loading...</div>;

  const total = employees.length;
  const active = employees.filter((e) => e.isActive).length;
  const inactive = total - active;
  const departments = [...new Set(employees.map((e) => e.department))];

  const recent = [...employees]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="home-page">
      <div className="home-header">
        <h2>Welcome back 👋</h2>
        <p>Here's what's happening in your organization today.</p>
      </div>

      {error && <p className="error-banner">{error}</p>}

      <div className="stats-grid">
        <div className="stat-card stat-total">
          <span className="stat-icon">👥</span>
          <div>
            <h3>{total}</h3>
            <p>Total Employees</p>
          </div>
        </div>

        <div className="stat-card stat-active">
          <span className="stat-icon">🟢</span>
          <div>
            <h3>{active}</h3>
            <p>Active</p>
          </div>
        </div>

        <div className="stat-card stat-inactive">
          <span className="stat-icon">🔴</span>
          <div>
            <h3>{inactive}</h3>
            <p>Inactive</p>
          </div>
        </div>

        <div className="stat-card stat-departments">
          <span className="stat-icon">📚</span>
          <div>
            <h3>{departments.length}</h3>
            <p>Departments</p>
          </div>
        </div>
      </div>

      <div className="home-grid">
        <div className="home-panel">
          <div className="panel-header">
            <h3>Recently Added</h3>
            <Link to="/employees" className="panel-link">View all →</Link>
          </div>

          {recent.length === 0 ? (
            <p className="empty-hint">No employees yet. Add your first one!</p>
          ) : (
            <ul className="recent-list">
              {recent.map((emp) => (
                <li key={emp._id}>
                  <span className={`status-dot ${emp.isActive ? "on" : "off"}`} />
                  <div>
                    <strong>{emp.name}</strong>
                    <span>{emp.role} · {emp.department}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="home-panel">
          <div className="panel-header">
            <h3>Departments</h3>
            <Link to="/departments" className="panel-link">View all →</Link>
          </div>

          {departments.length === 0 ? (
            <p className="empty-hint">No departments yet.</p>
          ) : (
            <ul className="dept-list">
              {departments.map((dept) => {
                const count = employees.filter((e) => e.department === dept).length;
                const pct = total ? Math.round((count / total) * 100) : 0;

                return (
                  <li key={dept}>
                    <div className="dept-row">
                      <span>{dept}</span>
                      <span>{count}</span>
                    </div>
                    <div className="dept-bar">
                      <div className="dept-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div className="home-cta">
        <Link to="/employees" className="auth-btn">➕ Add New Employee</Link>
      </div>
    </div>
  );
}

export default Home;
