import React from "react";

export default function CaloriesTracker({ calories, updateCalories }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>Calories Burned: {calories}</h3>
      <button onClick={() => updateCalories(50)}>+50</button>
    </div>
  );
}
