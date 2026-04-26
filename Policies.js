import React, { useState } from "react";

const initialForm = { holderName: "", policyType: "Health", premium: "", startDate: "", endDate: "" };

function Policies({ policies, setPolicies }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.holderName || !form.premium || !form.startDate || !form.endDate) {
      setError("All fields are required.");
      return;
    }
    const newPolicy = { ...form, _id: Date.now().toString() };
    const updated = [...policies, newPolicy];
    setPolicies(updated);
    localStorage.setItem("policies", JSON.stringify(updated));
    setForm(initialForm);
  };

  const handleDelete = (id) => {
    const updated = policies.filter((p) => p._id !== id);
    setPolicies(updated);
    localStorage.setItem("policies", JSON.stringify(updated));

    const claims = JSON.parse(localStorage.getItem("claims") || "[]");
    const updatedClaims = claims.filter((c) => c.policyId !== id);
    localStorage.setItem("claims", JSON.stringify(updatedClaims));
  };

  return (
    <div className="section">
      <h2>Add Policy</h2>
      <form onSubmit={handleSubmit} className="form">
        <input name="holderName" placeholder="Holder Name" value={form.holderName} onChange={handleChange} />
        <select name="policyType" value={form.policyType} onChange={handleChange}>
          <option>Health</option>
          <option>Life</option>
          <option>Auto</option>
          <option>Home</option>
        </select>
        <input name="premium" type="number" placeholder="Premium ($)" value={form.premium} onChange={handleChange} />
        {/* eslint-disable-next-line */}
        <label>Start Date
          <input name="startDate" type="date" value={form.startDate} onChange={handleChange} />
        </label>
        {/* eslint-disable-next-line */}
        <label>End Date
          <input name="endDate" type="date" value={form.endDate} onChange={handleChange} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Add Policy</button>
      </form>

      <h2>All Policies</h2>
      {policies.length === 0 ? <p>No policies found.</p> : (
        <table>
          <thead>
            <tr><th>Holder</th><th>Type</th><th>Premium</th><th>Start</th><th>End</th><th>Action</th></tr>
          </thead>
          <tbody>
            {policies.map((p) => (
              <tr key={p._id}>
                <td>{p.holderName}</td>
                <td>{p.policyType}</td>
                <td>${p.premium}</td>
                <td>{p.startDate}</td>
                <td>{p.endDate}</td>
                <td><button className="del-btn" onClick={() => handleDelete(p._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Policies;
