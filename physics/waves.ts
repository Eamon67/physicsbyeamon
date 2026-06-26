export function waveSpeed(freq: number, wavelength: number): number {
  if (!(freq > 0)) throw new RangeError("freq must be greater than 0");
  if (!(wavelength > 0)) throw new RangeError("wavelength must be greater than 0");
  return freq * wavelength;
}

export function phaseDifference(pathDifference: number, wavelength: number): number {
  if (!(pathDifference >= 0)) throw new RangeError("pathDifference must not be negative");
  if (!(wavelength > 0)) throw new RangeError("wavelength must be greater than 0");
  return (2 * Math.PI * pathDifference) / wavelength;
}

export function fringeSpacing(wavelength: number, slitToScreen: number, slitSeparation: number): number {
  if (!(wavelength > 0)) throw new RangeError("wavelength must be greater than 0");
  if (!(slitToScreen > 0)) throw new RangeError("slitToScreen must be greater than 0");
  if (!(slitSeparation > 0)) throw new RangeError("slitSeparation must be greater than 0");
  return (wavelength * slitToScreen) / slitSeparation;
}

export function diffractionAngle(wavelength: number, slitSpacing: number, order: number): number {
  if (!(wavelength > 0)) throw new RangeError("wavelength must be greater than 0");
  if (!(slitSpacing > 0)) throw new RangeError("slitSpacing must be greater than 0");
  if (!Number.isInteger(order) || order < 1) throw new RangeError("order must be a positive integer");
  const sinTheta = (order * wavelength) / slitSpacing;
  if (sinTheta > 1) throw new RangeError(`order ${order} does not exist for this grating`);
  return Math.asin(sinTheta);
}

export function snellsLawAngle(n1: number, angleIn: number, n2: number): number {
  if (!(n1 > 0)) throw new RangeError("n1 must be greater than 0");
  if (!(n2 > 0)) throw new RangeError("n2 must be greater than 0");
  if (!(angleIn >= 0)) throw new RangeError("angleIn must not be negative");
  const sinOut = (n1 * Math.sin(angleIn)) / n2;
  if (sinOut > 1) throw new RangeError("total internal reflection, no refracted ray exists");
  return Math.asin(sinOut);
}

export function criticalAngle(n1: number, n2: number): number {
  if (!(n1 > 0)) throw new RangeError("n1 must be greater than 0");
  if (!(n2 > 0)) throw new RangeError("n2 must be greater than 0");
  if (n1 <= n2) throw new RangeError("a critical angle only exists when n1 > n2");
  return Math.asin(n2 / n1);
}

export function nodePositions(length: number, harmonic: number): number[] {
  if (!(length > 0)) throw new RangeError("length must be greater than 0");
  if (!Number.isInteger(harmonic) || harmonic < 1) throw new RangeError("harmonic must be a positive integer");
  return Array.from({ length: harmonic + 1 }, (_, k) => (k * length) / harmonic);
}

export function antinodePositions(length: number, harmonic: number): number[] {
  if (!(length > 0)) throw new RangeError("length must be greater than 0");
  if (!Number.isInteger(harmonic) || harmonic < 1) throw new RangeError("harmonic must be a positive integer");
  return Array.from({ length: harmonic }, (_, k) => ((2 * k + 1) * length) / (2 * harmonic));
}
