# Physics with TypeScript

A small, deliberately simple teaching repository that shows **how a TypeScript physics engine connects to a React/Next.js frontend**.

The whole project is built around one idea a beginner should be able to see at a glance:

> Inputs go in → a pure physics function runs → the result renders.

Every page is a worked example of that loop. There is no state library, no context, no animation framework, and no shared abstraction layer to read around. Open one component file and the entire data flow is in front of you.

## What's in here

```
physics/      pure TypeScript — the engine (no React, no side effects)
components/   client components — the bridge between controls and the engine
app/          Next.js App Router pages — one route per topic
```

### `physics/` — the engine

Each module is plain TypeScript: functions that take numbers and return numbers. They import nothing from React and have no side effects, so they could be unit-tested or reused anywhere.

| File | Covers |
| --- | --- |
| `constants.ts` | Physical constants: `e`, `h`, `c`, `me`, `mp`, `g` |
| `particles.ts` | `E = hf`, `E = hc/λ`, `λ = h/p`, threshold frequency, photoelectron kinetic energy, conservation checks |
| `waves.ts` | `c = fλ`, phase difference, double-slit fringe spacing, diffraction grating angle, Snell's law, critical angle, stationary-wave node/antinode positions |
| `electricity.ts` | Ohm's law, series/parallel resistance, the three power forms, EMF and internal resistance, resistivity |
| `materials.ts` | Stress, strain, Young modulus, Hooke's law, elastic strain energy |
| `mechanics.ts` | SUVAT, `F = ma`, momentum, impulse, kinetic energy, work done, power, efficiency |

These are the core AQA AS-level formulas — one clear, working set per topic, in SI units.

### `components/` — the bridge

There is one client component per topic. Each one:

- is a client component (`"use client"`),
- imports directly from its matching `physics/` module,
- offers simple controls (sliders or number inputs) for the key variables,
- shows the physics function being called with the live input values,
- and renders the result with plain HTML or a `<canvas>` — no Three.js, no charting library.

| Component | Demonstrates |
| --- | --- |
| `ParticlesSimulator` | Photoelectric effect — drag the frequency and watch the kinetic energy; below the threshold it throws and the catch shows why |
| `WavesSimulator` | `c = fλ` — sliders for frequency and wavelength, with a sine wave drawn on a canvas scaled to the wavelength |
| `ElectricitySimulator` | Ohm's law with two resistors in series or parallel — shows the combined resistance, current and power |
| `MaterialsSimulator` | Stress–strain — force and wire dimensions in, stress / strain / Young modulus out |
| `MechanicsSimulator` | SUVAT — `u`, `a`, `t` in; `v` and `s` out, with a displacement–time graph on a canvas |

The `app/` pages do nothing but import a component and render it, so the routing layer stays out of the way of the lesson.

## Running it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
npx tsc --noEmit  # type-check only
```

## The `RangeError` convention

When a function is given a physically impossible input — a negative wavelength, a zero resistance, a frequency below the photoelectric threshold — it does **not** clamp the value or return `NaN`. It throws a `RangeError` with a message explaining what was wrong:

```ts
export function photoelectronKE(freq: number, workFunction: number): number {
  if (!(freq > 0)) throw new RangeError("freq must be greater than 0");
  if (!(workFunction > 0)) throw new RangeError("workFunction must be greater than 0");
  const ke = h * freq - workFunction;
  if (ke < 0) throw new RangeError("freq is below the threshold frequency, no electrons are emitted");
  return ke;
}
```

This is a teaching choice, not an error state to be afraid of. It keeps the engine **honest**: a function only ever returns a meaningful physical answer, and the caller is forced to handle the impossible case deliberately. In the components you can see the other half of the pattern — the call sits in a `try`/`catch`, and the caught message is shown to the user. That is exactly how you would surface a validation failure in a real app.

## About

This is the open-source skeleton of **Physics with TypeScript** by Eamon. The full site lives at _(coming soon)_.
