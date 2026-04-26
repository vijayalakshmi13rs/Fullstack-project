import React, { useState } from "react";

const initialForm = { policyId: "", claimAmount: "", reason: "" };

function Claims({ policies }) {
  const [claims, setClaims] = useState(() => JSON.parse(localStorage.getItem("claims") || "[]"));
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.policyId || !form.claimAmount || !form.reason) {
      setError("All fields are required.");
      return;
    }
    const newClaim = {
      ...form,
      _id: Date.now().toString(),
      status: "Pending",
      date: new Date().toISOString().split("T")[0],
    };
    const updated = [...claims, newClaim];
    setClaims(updated);
    localStorage.setItem("claims", JSON.stringify(updated));
    setForm(initialForm);
  };

  const handleStatus = (id, status) => {
    const updated = claims.map((c) => c._id === id ? { ...c, status } : c);
    setClaims(updated);
    localStorage.setItem("claims", JSON.stringify(updated));
  };

  const getPolicy = (policyId) => policies.find((p) => p._id === policyId);

  return (
    <div className="section">
      <h2>File a Claim</h2>
      <form onSubmit={handleSubmit} className="form">
        <select name="policyId" value={form.policyId} onChange={handleChange}>
          <option value="">-- Select Policy --</option>
          {policies.map((p) => (
            <option key={p._id} value={p._id}>
              {p.holderName} — {p.policyType}
            </option>
          ))}
        </select>
        <input name="claimAmount" type="number" placeholder="Claim Amount ($)" value={form.claimAmount} onChange={handleChange} />
        <textarea name="reason" placeholder="Reason for claim" value={form.reason} onChange={handleChange} rows={3} />
        {error && <p className="error">{error}</p>}
        <button type="submit">Submit Claim</button>
      </form>

      <h2>All Claims</h2>
      {claims.length === 0 ? <p>No claims found.</p> : (
        <table>
          <thead>
            <tr><th>Policy Holder</th><th>Type</th><th>Amount</th><th>Reason</th><th>Date</th><th>Status</th><th>Update</th></tr>
          </thead>
          <tbody>
            {claims.map((c) => {
              const policy = getPolicy(c.policyId);
              return (
                <tr key={c._id}>
                  <td>{policy?.holderName || "N/A"}</td>
                  <td>{policy?.policyType || "N/A"}</td>
                  <td>${c.claimAmount}</td>
                  <td>{c.reason}</td>
                  <td>{c.date}</td>
                  <td><span className={`badge ${c.status.toLowerCase()}`}>{c.status}</span></td>
                  <td>
                    <select value={c.status} onChange={(e) => handleStatus(c._id, e.target.value)}>
                      <option>Pending</option>
                      <option>Approved</option>
                      <option>Rejected</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Claims;
