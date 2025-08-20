import React from "react";

export default function WaterTracker({ water, updateWater }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>Water Intake: {water} glasses</h3>
      <button onClick={() => updateWater(1)}>+1 Glass</button>
    </div>
  );
}
