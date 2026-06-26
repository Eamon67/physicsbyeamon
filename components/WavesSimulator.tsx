"use client";

import { useEffect, useRef, useState } from "react";
import { waveSpeed } from "../physics/waves";

export default function WavesSimulator() {
  const [freq, setFreq] = useState(170);
  const [wavelength, setWavelength] = useState(2);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const speed = waveSpeed(freq, wavelength);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const mid = height / 2;
    const amp = height * 0.35;
    const wavelengthPixels = wavelength * 120;

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "#cccccc";
    ctx.beginPath();
    ctx.moveTo(0, mid);
    ctx.lineTo(width, mid);
    ctx.stroke();

    ctx.strokeStyle = "#0066cc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= width; x++) {
      const y = mid - amp * Math.sin((2 * Math.PI * x) / wavelengthPixels);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, [wavelength]);

  return (
    <div style={{ maxWidth: 640 }}>
      <h1>Wave Speed</h1>
      <p>A wave travels at speed c = f λ, where f is the frequency and λ is the wavelength.</p>

      <label style={{ display: "block", marginBottom: 16 }}>
        Frequency f = {freq} Hz
        <input
          type="range"
          min={1}
          max={340}
          step={1}
          value={freq}
          onChange={(event) => setFreq(Number(event.target.value))}
          style={{ display: "block", width: "100%" }}
        />
      </label>

      <label style={{ display: "block", marginBottom: 16 }}>
        Wavelength λ = {wavelength.toFixed(1)} m
        <input
          type="range"
          min={0.5}
          max={5}
          step={0.1}
          value={wavelength}
          onChange={(event) => setWavelength(Number(event.target.value))}
          style={{ display: "block", width: "100%" }}
        />
      </label>

      <canvas ref={canvasRef} width={600} height={200} style={{ border: "1px solid #ddd", width: "100%" }} />

      <pre style={{ background: "#f4f4f4", padding: 12 }}>
        waveSpeed({freq}, {wavelength.toFixed(1)})
      </pre>

      <p style={{ fontSize: 20 }}>Speed = {speed.toFixed(1)} m/s</p>
    </div>
  );
}
