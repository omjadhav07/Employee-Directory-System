import "../style/Card.css";
import { useState } from "react";

function Card({ id, name, role, department, isActive, onDelete, onToggleActive, onUpdate }) {
  const [showDept, setShowDept] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name, role, department });

  const startEdit = (e) => {
    e.stopPropagation();
    setForm({ name, role, department });
    setEditing(true);
  };

  const cancelEdit = (e) => {
    e.stopPropagation();
    setEditing(false);
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaving(true);

    try {
      await onUpdate(id, form);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  if (editing) {
    return (
      <div className="card editing">
        <form onSubmit={saveEdit} className="card-edit-form">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Name"
            required
          />
          <input
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="Role"
            required
          />
          <input
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            placeholder="Department"
            required
          />

          <div className="card-edit-actions">
            <button type="submit" className="btn" disabled={saving}>
              {saving ? "Saving..." : "💾 Save"}
            </button>
            <button type="button" className="btn cancelBtn" onClick={cancelEdit}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{name}</h2>

      <p>{role}</p>

      <button
        className="btn"
        onClick={(e) => {
          e.stopPropagation();
          setShowDept(!showDept);
        }}
      >
        {showDept ? "Hide Details ▲" : "Show Details ▼"}
      </button>

      {showDept && <p className="badge">{department}</p>}

      <button
        className="btn activeBtn"
        onClick={(e) => {
          e.stopPropagation();
          onToggleActive(id, !isActive);
        }}
      >
        {isActive ? "🟢 Active" : "🔴 Inactive"}
      </button>

      <div className="card-actions">
        <button className="btn editBtn" onClick={startEdit}>
          ✏ Edit
        </button>

        <button
          className="btn deleteBtn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default Card;
