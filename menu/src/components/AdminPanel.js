import { useEffect, useState, useCallback } from "react";

function AdminPanel({ close }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState(null);

  const token = localStorage.getItem("token");

  /* LOAD ITEMS */
  const load = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/menu", {
        headers: { Authorization: "Bearer " + token }
      });
      const data = await res.json();

      if (!Array.isArray(data)) {
        setError(data.message || "Access denied");
        setItems([]);
        return;
      }

      setItems(data);
      setError("");
    } catch {
      setError("Server error");
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  /* SAVE ITEM */
  const save = async () => {
    const method = form.id ? "PUT" : "POST";
    const url = form.id
      ? `http://localhost:5000/api/admin/menu/${form.id}`
      : "http://localhost:5000/api/admin/menu";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify(form)
    });

    setForm(null);
    load(); // ✅ correct place
  };

  /* DELETE ITEM */
  const del = async id => {
    await fetch(`http://localhost:5000/api/admin/menu/${id}`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token }
    });
    load();
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Admin Panel</h2>
        <button onClick={close}>✖</button>
      </div>
      

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={() => setForm({ category: "appetizers" })}>
        ➕ Add Item
      </button>

      {form && (
        <div className="form">
          <input
            placeholder="Name EN"
            value={form.name_en || ""}
            onChange={e => setForm({ ...form, name_en: e.target.value })}
          />
          <input
            placeholder="Name AR"
            value={form.name_ar || ""}
            onChange={e => setForm({ ...form, name_ar: e.target.value })}
          />
          <input
            placeholder="Price"
            value={form.price || ""}
            onChange={e => setForm({ ...form, price: e.target.value })}
          />
          <input
            placeholder="Prep Time"
            value={form.prep_time || ""}
            onChange={e => setForm({ ...form, prep_time: e.target.value })}
          />

          {/* ✅ CATEGORY DROPDOWN */}
          <select
            value={form.category || ""}
            onChange={e => setForm({ ...form, category: e.target.value })}
          >
            <option value="">Select Category</option>
            <option value="appetizers">Appetizers</option>
            <option value="main">Main Dishes</option>
            <option value="drinks">Drinks</option>
            <option value="sweets">Sweets</option>
          </select>

          <input
            placeholder="Image (jpg)"
            value={form.image || ""}
            onChange={e => setForm({ ...form, image: e.target.value })}
          />

          <button onClick={save}>Save</button>
        </div>
      )}

      {items.map(i => (
        <div key={i.id} className="admin-row">
          {i.name_en} (${i.price})
          <div>
            <button onClick={() => setForm(i)}>Edit</button>
            <button onClick={() => del(i.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;
