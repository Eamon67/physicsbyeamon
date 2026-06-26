"use client";

import { useEffect, useRef, useState } from "react";
import { finalVelocity, displacement } from "../physics/mechanics";

export default function MechanicsSimulator() {
  const [u, setU] = useState(0);
  const [a, setA] = useState(2);
  const [t, setT] = useState(10);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  let v = 0;
  let s = 0;
  let error = "";
  try {
    v = finalVelocity(u, a, t);
    s = displacement(u, a, t);
  } catch (caught) {
    error = (caught as RangeError).message;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    if (error || t <= 0) return;

    const points: number[] = [];
    for (let i = 0; i <= 100; i++) {
      points.push(displacement(u, a, (t * i) / 100));
    }
    const sMin = Math.min(0, ...points);
    const sMax = Math.max(0, ...points);
    const range = sMax - sMin || 1;

    const zeroY = height - ((0 - sMin) / range) * height;
    ctx.strokeStyle = "#cccccc";
    ctx.beginPath();
    ctx.moveTo(0, zeroY);
    ctx.lineTo(width, zeroY);
    ctx.stroke();

    ctx.strokeStyle = "#0066cc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    points.forEach((value, i) => {
      const x = (i / 100) * width;
      const y = height - ((value - sMin) / range) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }, [u, a, t, error]);

  return (
    <div style={{ maxWidth: 640 }}>
      <h1>Motion Under Constant Acceleration (SUVAT)</h1>
      <p>From the initial velocity u, acceleration a and time t, the SUVAT equations give the final velocity v = u + at and the displacement s = ut + ½at².</p>

      <label style={{ display: "block", marginBottom: 12 }}>
        Initial velocity u (m/s)
        <input type="number" value={u} onChange={(event) => setU(Number(event.target.value))} style={{ display: "block", width: 120 }} />
      </label>

      <label style={{ display: "block", marginBottom: 12 }}>
        Acceleration a (m/s²)
        <input type="number" value={a} onChange={(event) => setA(Number(event.target.value))} style={{ display: "block", width: 120 }} />
      </label>

      <label style={{ display: "block", marginBottom: 16 }}>
        Time t (s)
        <input type="number" value={t} onChange={(event) => setT(Number(event.target.value))} style={{ display: "block", width: 120 }} />
      </label>

      <canvas ref={canvasRef} width={600} height={200} style={{ border: "1px solid #ddd", width: "100%" }} />
      <p style={{ color: "#666", fontSize: 14 }}>Displacement against time, from 0 to t.</p>

      <pre style={{ background: "#f4f4f4", padding: 12 }}>
        finalVelocity({u}, {a}, {t}){"\n"}
        displacement({u}, {a}, {t})
      </pre>

      {error ? (
        <p style={{ color: "#b00020" }}>RangeError: {error}</p>
      ) : (
        <div style={{ fontSize: 20 }}>
          <p>Final velocity = {v.toFixed(2)} m/s</p>
          <p>Displacement = {s.toFixed(2)} m</p>
        </div>
      )}
    </div>
  );
}
