import { useEmployees } from "../hooks/useEmployees";
import "../style/Departments.css";

function Departments() {
  const { employees, loading, error } = useEmployees();

  if (loading) return <div className="page-loader">Loading...</div>;

  const departments = [...new Set(employees.map((e) => e.department))];

  return (
    <div className="departments-page">
      <h2>Departments</h2>

      {error && <p className="error-banner">{error}</p>}

      {departments.length === 0 ? (
        <p className="empty-hint">No departments yet. Add employees to see them here.</p>
      ) : (
        <div className="dept-grid">
          {departments.map((dept) => {
            const members = employees.filter((e) => e.department === dept);
            const active = members.filter((e) => e.isActive).length;

            return (
              <div className="dept-card" key={dept}>
                <div className="dept-card-icon">📚</div>
                <h3>{dept}</h3>
                <p>{members.length} employee{members.length !== 1 ? "s" : ""}</p>

                <div className="dept-meta">
                  <span className="tag tag-active">🟢 {active} active</span>
                  <span className="tag tag-inactive">🔴 {members.length - active} inactive</span>
                </div>

                <ul className="dept-members">
                  {members.slice(0, 4).map((m) => (
                    <li key={m._id}>{m.name} · {m.role}</li>
                  ))}
                  {members.length > 4 && (
                    <li className="more">+{members.length - 4} more</li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Departments;
