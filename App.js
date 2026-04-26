import React, { useState } from "react";
import Policies from "./Policies";
import Claims from "./Claims";
import "./App.css";

function App() {
  const [tab, setTab] = useState("policies");
  const [policies, setPolicies] = useState(() => JSON.parse(localStorage.getItem("policies") || "[]"));

  return (
    <div className="app">
      <h1>Insurance Manager</h1>
      <div className="tabs">
        <button className={tab === "policies" ? "active" : ""} onClick={() => setTab("policies")}>
          Policies
        </button>
        <button className={tab === "claims" ? "active" : ""} onClick={() => setTab("claims")}>
          Claims
        </button>
      </div>
      {tab === "policies"
        ? <Policies policies={policies} setPolicies={setPolicies} />
        : <Claims policies={policies} />}
    </div>
  );
}

export default App;
