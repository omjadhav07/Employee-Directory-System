import { useState } from "react";
import { toast } from "react-toastify";
import Card from "../components/Card";
import { useEmployees } from "../hooks/useEmployees";
import "../style/Employees.css";

function Employees() {
  const { employees, loading, error, addEmployee, deleteEmployee, updateEmployee } =
    useEmployees();

  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await addEmployee({ name, role, department, isActive: true });
      setName("");
      setRole("");
      setDepartment("");
      toast.success("Employee added");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      toast.info("Employee removed");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleToggleActive = async (id, nextActive) => {
    try {
      await updateEmployee(id, { isActive: nextActive });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await updateEmployee(id, payload);
      toast.success("Employee updated");
    } catch (err) {
      toast.error(err.message);
      throw err;
    }
  };

  const filtered = employees.filter((emp) =>
    emp.name.toLowerCase().includes(query.toLowerCase())
  );

  if (loading) return <div className="page-loader">Loading...</div>;

  return (
    <div className="employees-page">
      <h2>Employee Directory</h2>

      {error && <p className="error-banner">{error}</p>}

      <form onSubmit={handleAdd} className="employee-form">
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
        <button disabled={submitting}>
          {submitting ? "Adding..." : "Add Employee"}
        </button>
      </form>

      <input
        type="text"
        className="search"
        placeholder="Search employee..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="cards">
        {filtered.length === 0 ? (
          <h2>No Employees Found</h2>
        ) : (
          filtered.map((emp) => (
            <Card
              key={emp._id}
              id={emp._id}
              name={emp.name}
              role={emp.role}
              department={emp.department}
              isActive={emp.isActive}
              onDelete={handleDelete}
              onToggleActive={handleToggleActive}
              onUpdate={handleUpdate}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Employees;
