export function stress(force: number, area: number): number {
  if (!Number.isFinite(force)) throw new RangeError("force must be a finite number");
  if (!(area > 0)) throw new RangeError("area must be greater than 0");
  return force / area;
}

export function strain(extension: number, originalLength: number): number {
  if (!Number.isFinite(extension)) throw new RangeError("extension must be a finite number");
  if (!(originalLength > 0)) throw new RangeError("originalLength must be greater than 0");
  return extension / originalLength;
}

export function youngModulus(stress: number, strain: number): number {
  if (!Number.isFinite(stress)) throw new RangeError("stress must be a finite number");
  if (!(strain > 0)) throw new RangeError("strain must be greater than 0");
  return stress / strain;
}

export function circularArea(diameter: number): number {
  if (!(diameter > 0)) throw new RangeError("diameter must be greater than 0");
  return (Math.PI * diameter * diameter) / 4;
}

export function hookesLawForce(springConstant: number, extension: number): number {
  if (!(springConstant > 0)) throw new RangeError("springConstant must be greater than 0");
  if (!(extension >= 0)) throw new RangeError("extension must not be negative");
  return springConstant * extension;
}

export function springConstant(force: number, extension: number): number {
  if (!(force > 0)) throw new RangeError("force must be greater than 0");
  if (!(extension > 0)) throw new RangeError("extension must be greater than 0");
  return force / extension;
}

export function elasticStrainEnergy(force: number, extension: number): number {
  if (!(force >= 0)) throw new RangeError("force must not be negative");
  if (!(extension >= 0)) throw new RangeError("extension must not be negative");
  return 0.5 * force * extension;
}
