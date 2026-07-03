import { useState, useEffect } from "react";
import Card from "./Card";

const API_BASE = "http://localhost:3000";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_BASE}/employees`);

      if (!res.ok) throw new Error("Failed to load employees");

      const data = await res.json();

      setEmployees(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async (e) => {
    e.preventDefault();

    try {
      await fetch(`${API_BASE}/employees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          role,
          department,
          isActive: true,
        }),
      });

      setName("");
      setRole("");
      setDepartment("");

      fetchEmployees();
    } catch {
      setError("Unable to add employee");
    }
  };

  const deleteEmployee = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/employees/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      fetchEmployees(); // Reload from MongoDB
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(query.toLowerCase())
  );

  if (loading) return <div className="page-loader">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Employee Directory</h2>

      {error && <p className="error-banner">{error}</p>}

      <form onSubmit={addEmployee} className="employee-form">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />

        <input
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <button>Add Employee</button>
      </form>

      <input
        type="text"
        className="search"
        placeholder="Search employee..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="cards">
        {filteredEmployees.length === 0 ? (
          <h2>No Employees Found</h2>
        ) : (
          filteredEmployees.map((employee) => (
            <Card
              key={employee._id}
              id={employee._id}
              name={employee.name}
              role={employee.role}
              department={employee.department}
              isActive={employee.isActive}
              onDelete={deleteEmployee}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
