"use client";

import { useState } from "react";
import { current, powerVI, seriesResistance, parallelResistance } from "../physics/electricity";

export default function ElectricitySimulator() {
  const [voltage, setVoltage] = useState(12);
  const [r1, setR1] = useState(100);
  const [r2, setR2] = useState(220);
  const [mode, setMode] = useState<"series" | "parallel">("series");

  let total = 0;
  let amps = 0;
  let watts = 0;
  let error = "";
  try {
    total = mode === "series" ? seriesResistance([r1, r2]) : parallelResistance([r1, r2]);
    amps = current(voltage, total);
    watts = powerVI(voltage, amps);
  } catch (caught) {
    error = (caught as RangeError).message;
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <h1>Ohm&apos;s Law</h1>
      <p>Two resistors are connected to a supply. Combine them, then find the current I = V / R and power P = V I.</p>

      <label style={{ display: "block", marginBottom: 12 }}>
        Voltage V (V)
        <input
          type="number"
          value={voltage}
          onChange={(event) => setVoltage(Number(event.target.value))}
          style={{ display: "block", width: 120 }}
        />
      </label>

      <label style={{ display: "block", marginBottom: 12 }}>
        Resistance R1 (Ω)
        <input
          type="number"
          value={r1}
          onChange={(event) => setR1(Number(event.target.value))}
          style={{ display: "block", width: 120 }}
        />
      </label>

      <label style={{ display: "block", marginBottom: 12 }}>
        Resistance R2 (Ω)
        <input
          type="number"
          value={r2}
          onChange={(event) => setR2(Number(event.target.value))}
          style={{ display: "block", width: 120 }}
        />
      </label>

      <div style={{ marginBottom: 16 }}>
        <label style={{ marginRight: 16 }}>
          <input type="radio" checked={mode === "series"} onChange={() => setMode("series")} /> Series
        </label>
        <label>
          <input type="radio" checked={mode === "parallel"} onChange={() => setMode("parallel")} /> Parallel
        </label>
      </div>

      <pre style={{ background: "#f4f4f4", padding: 12 }}>
        {mode === "series" ? "seriesResistance" : "parallelResistance"}([{r1}, {r2}]){"\n"}
        current({voltage}, {total.toFixed(2)}){"\n"}
        powerVI({voltage}, {amps.toFixed(4)})
      </pre>

      {error ? (
        <p style={{ color: "#b00020" }}>RangeError: {error}</p>
      ) : (
        <div style={{ fontSize: 20 }}>
          <p>Total resistance = {total.toFixed(2)} Ω</p>
          <p>Current = {amps.toFixed(4)} A</p>
          <p>Power = {watts.toFixed(3)} W</p>
        </div>
      )}
    </div>
  );
}
