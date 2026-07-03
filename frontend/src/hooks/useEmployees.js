import { useState, useEffect, useCallback } from "react";

const API_BASE = "http://localhost:3000";

export function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const addEmployee = async (payload) => {
    const res = await fetch(`${API_BASE}/employees`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Unable to add employee");

    await fetchEmployees();
  };

  const deleteEmployee = async (id) => {
    const res = await fetch(`${API_BASE}/employees/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Delete failed");

    await fetchEmployees();
  };

  const updateEmployee = async (id, payload) => {
    const res = await fetch(`${API_BASE}/employees/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Update failed");

    await fetchEmployees();
  };

  return { employees, loading, error, fetchEmployees, addEmployee, deleteEmployee, updateEmployee };
}
