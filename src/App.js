import React, { useState } from "react";
import StepsTracker from "./components/StepsTracker";
import CaloriesTracker from "./components/CaloriesTracker";
import WaterTracker from "./components/WaterTracker";

export default function App() {
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [water, setWater] = useState(0);

  const updateSteps = (val) => setSteps((s) => s + val);
  const updateCalories = (val) => setCalories((c) => c + val);
  const updateWater = (val) => setWater((w) => w + val);

  return (
    <div style={{ padding: "20px" }}>
      <h1> Fitness Tracker Dashboard</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <StepsTracker steps={steps} updateSteps={updateSteps} />
        <CaloriesTracker calories={calories} updateCalories={updateCalories} />
        <WaterTracker water={water} updateWater={updateWater} />
      </div>
      <h2>Summary</h2>
      <p>Total Steps: {steps}</p>
      <p>Total Calories: {calories}</p>
      <p>Total Water: {water} glasses</p>
    </div>
  );
}
