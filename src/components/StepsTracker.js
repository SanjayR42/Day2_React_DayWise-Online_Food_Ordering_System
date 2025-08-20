import React from "react";

export default function StepsTracker({ steps, updateSteps }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>Steps: {steps}</h3>
      <button onClick={() => updateSteps(1000)}>+1000</button>
    </div>
  );
}
