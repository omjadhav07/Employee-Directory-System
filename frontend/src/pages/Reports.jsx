import { useEmployees } from "../hooks/useEmployees";
import "../style/Reports.css";

function Reports() {
  const { employees, loading, error } = useEmployees();

  if (loading) return <div className="page-loader">Loading...</div>;

  const total = employees.length;
  const active = employees.filter((e) => e.isActive).length;
  const inactive = total - active;

  const departments = [...new Set(employees.map((e) => e.department))];
  const deptCounts = departments
    .map((d) => ({
      name: d,
      count: employees.filter((e) => e.department === d).length,
    }))
    .sort((a, b) => b.count - a.count);

  const roles = [...new Set(employees.map((e) => e.role))];
  const roleCounts = roles
    .map((r) => ({
      name: r,
      count: employees.filter((e) => e.role === r).length,
    }))
    .sort((a, b) => b.count - a.count);

  const maxDept = Math.max(1, ...deptCounts.map((d) => d.count));

  return (
    <div className="reports-page">
      <h2>Reports</h2>

      {error && <p className="error-banner">{error}</p>}

      {total === 0 ? (
        <p className="empty-hint">No data yet. Add employees to generate reports.</p>
      ) : (
        <>
          <div className="report-card">
            <h3>Active vs Inactive</h3>
            <div className="ratio-bar">
              <div
                className="ratio-fill"
                style={{ width: `${(active / total) * 100}%` }}
              />
            </div>
            <div className="ratio-legend">
              <span>🟢 Active {active} ({Math.round((active / total) * 100)}%)</span>
              <span>🔴 Inactive {inactive} ({Math.round((inactive / total) * 100)}%)</span>
            </div>
          </div>

          <div className="report-card">
            <h3>Employees by Department</h3>
            <div className="bar-chart">
              {deptCounts.map((d) => (
                <div className="bar-row" key={d.name}>
                  <span className="bar-label">{d.name}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${(d.count / maxDept) * 100}%` }}
                    />
                  </div>
                  <span className="bar-value">{d.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="report-card">
            <h3>Employees by Role</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                {roleCounts.map((r) => (
                  <tr key={r.name}>
                    <td>{r.name}</td>
                    <td>{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default Reports;
