"use client";

import { useState } from "react";
import { stress, strain, youngModulus, circularArea } from "../physics/materials";

export default function MaterialsSimulator() {
  const [force, setForce] = useState(100);
  const [length, setLength] = useState(2);
  const [diameter, setDiameter] = useState(1);
  const [extension, setExtension] = useState(1);

  let stressValue = 0;
  let strainValue = 0;
  let modulus = 0;
  let error = "";
  try {
    const area = circularArea(diameter / 1000);
    stressValue = stress(force, area);
    strainValue = strain(extension / 1000, length);
    modulus = youngModulus(stressValue, strainValue);
  } catch (caught) {
    error = (caught as RangeError).message;
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <h1>Stress, Strain and the Young Modulus</h1>
      <p>A wire is stretched by a force. Stress = force / area, strain = extension / length, and the Young modulus E = stress / strain.</p>

      <label style={{ display: "block", marginBottom: 12 }}>
        Force (N)
        <input type="number" value={force} onChange={(event) => setForce(Number(event.target.value))} style={{ display: "block", width: 120 }} />
      </label>

      <label style={{ display: "block", marginBottom: 12 }}>
        Original length (m)
        <input type="number" value={length} onChange={(event) => setLength(Number(event.target.value))} style={{ display: "block", width: 120 }} />
      </label>

      <label style={{ display: "block", marginBottom: 12 }}>
        Diameter (mm)
        <input type="number" value={diameter} onChange={(event) => setDiameter(Number(event.target.value))} style={{ display: "block", width: 120 }} />
      </label>

      <label style={{ display: "block", marginBottom: 16 }}>
        Extension (mm)
        <input type="number" value={extension} onChange={(event) => setExtension(Number(event.target.value))} style={{ display: "block", width: 120 }} />
      </label>

      <pre style={{ background: "#f4f4f4", padding: 12 }}>
        circularArea({(diameter / 1000).toExponential(2)}){"\n"}
        stress({force}, area){"\n"}
        strain({(extension / 1000).toExponential(2)}, {length}){"\n"}
        youngModulus(stress, strain)
      </pre>

      {error ? (
        <p style={{ color: "#b00020" }}>RangeError: {error}</p>
      ) : (
        <div style={{ fontSize: 20 }}>
          <p>Stress = {(stressValue / 1e6).toFixed(2)} MPa</p>
          <p>Strain = {strainValue.toExponential(3)}</p>
          <p>Young modulus = {(modulus / 1e9).toFixed(2)} GPa</p>
        </div>
      )}
    </div>
  );
}
