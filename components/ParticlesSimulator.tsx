"use client";

import { useState } from "react";
import { photoelectronKE, thresholdFrequency } from "../physics/particles";

const eV = 1.6e-19;

export default function ParticlesSimulator() {
  const [freq, setFreq] = useState(6e14);
  const [workFunction, setWorkFunction] = useState(3e-19);

  const threshold = thresholdFrequency(workFunction);

  let ke: number | null = null;
  let error = "";
  try {
    ke = photoelectronKE(freq, workFunction);
  } catch (caught) {
    error = (caught as RangeError).message;
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <h1>Photoelectric Effect</h1>
      <p>Shine light of frequency f on a metal with work function φ. Above the threshold frequency, electrons are emitted with kinetic energy E = hf − φ.</p>

      <label style={{ display: "block", marginBottom: 16 }}>
        Frequency f = {freq.toExponential(2)} Hz
        <input
          type="range"
          min={1e14}
          max={15e14}
          step={1e13}
          value={freq}
          onChange={(event) => setFreq(Number(event.target.value))}
          style={{ display: "block", width: "100%" }}
        />
      </label>

      <label style={{ display: "block", marginBottom: 16 }}>
        Work function φ = {(workFunction / eV).toFixed(2)} eV
        <input
          type="range"
          min={1e-19}
          max={8e-19}
          step={1e-20}
          value={workFunction}
          onChange={(event) => setWorkFunction(Number(event.target.value))}
          style={{ display: "block", width: "100%" }}
        />
      </label>

      <p>Threshold frequency = {threshold.toExponential(2)} Hz</p>

      <pre style={{ background: "#f4f4f4", padding: 12 }}>
        photoelectronKE({freq.toExponential(2)}, {workFunction.toExponential(2)})
      </pre>

      {error ? (
        <p style={{ color: "#b00020" }}>RangeError: {error}</p>
      ) : (
        <p style={{ fontSize: 20 }}>
          Kinetic energy = {ke!.toExponential(2)} J = {(ke! / eV).toFixed(2)} eV
        </p>
      )}
    </div>
  );
}
