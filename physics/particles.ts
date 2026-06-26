import { h, c } from "./constants";

export function photonEnergy(freq: number): number {
  if (!(freq > 0)) throw new RangeError("freq must be greater than 0");
  return h * freq;
}

export function photonEnergyFromWavelength(wavelength: number): number {
  if (!(wavelength > 0)) throw new RangeError("wavelength must be greater than 0");
  return (h * c) / wavelength;
}

export function deBroglieWavelength(momentum: number): number {
  if (!(momentum > 0)) throw new RangeError("momentum must be greater than 0");
  return h / momentum;
}

export function thresholdFrequency(workFunction: number): number {
  if (!(workFunction > 0)) throw new RangeError("workFunction must be greater than 0");
  return workFunction / h;
}

export function photoelectronKE(freq: number, workFunction: number): number {
  if (!(freq > 0)) throw new RangeError("freq must be greater than 0");
  if (!(workFunction > 0)) throw new RangeError("workFunction must be greater than 0");
  const ke = h * freq - workFunction;
  if (ke < 0) throw new RangeError("freq is below the threshold frequency, no electrons are emitted");
  return ke;
}

export interface Particle {
  charge: number;
  baryon: number;
  lepton: number;
}

export function conserved(before: Particle[], after: Particle[]): boolean {
  const sum = (side: Particle[], key: keyof Particle) =>
    side.reduce((total, p) => total + p[key], 0);
  return (
    sum(before, "charge") === sum(after, "charge") &&
    sum(before, "baryon") === sum(after, "baryon") &&
    sum(before, "lepton") === sum(after, "lepton")
  );
}
