export function current(voltage: number, resistance: number): number {
  if (!(resistance > 0)) throw new RangeError("resistance must be greater than 0");
  if (!Number.isFinite(voltage)) throw new RangeError("voltage must be a finite number");
  return voltage / resistance;
}

export function voltage(current: number, resistance: number): number {
  if (!Number.isFinite(current)) throw new RangeError("current must be a finite number");
  if (!(resistance > 0)) throw new RangeError("resistance must be greater than 0");
  return current * resistance;
}

export function resistance(voltage: number, current: number): number {
  if (!Number.isFinite(voltage)) throw new RangeError("voltage must be a finite number");
  if (current === 0 || !Number.isFinite(current)) throw new RangeError("current must be a non-zero finite number");
  const r = voltage / current;
  if (r < 0) throw new RangeError("negative resistance is impossible, check the signs of voltage and current");
  return r;
}

export function seriesResistance(resistors: number[]): number {
  if (resistors.length === 0) throw new RangeError("at least one resistor is required");
  for (const r of resistors) {
    if (!(r > 0)) throw new RangeError("each resistance must be greater than 0");
  }
  return resistors.reduce((total, r) => total + r, 0);
}

export function parallelResistance(resistors: number[]): number {
  if (resistors.length === 0) throw new RangeError("at least one resistor is required");
  for (const r of resistors) {
    if (!(r > 0)) throw new RangeError("each resistance must be greater than 0");
  }
  return 1 / resistors.reduce((total, r) => total + 1 / r, 0);
}

export function powerVI(voltage: number, current: number): number {
  if (!Number.isFinite(voltage)) throw new RangeError("voltage must be a finite number");
  if (!Number.isFinite(current)) throw new RangeError("current must be a finite number");
  return voltage * current;
}

export function powerI2R(current: number, resistance: number): number {
  if (!Number.isFinite(current)) throw new RangeError("current must be a finite number");
  if (!(resistance > 0)) throw new RangeError("resistance must be greater than 0");
  return current * current * resistance;
}

export function powerV2R(voltage: number, resistance: number): number {
  if (!Number.isFinite(voltage)) throw new RangeError("voltage must be a finite number");
  if (!(resistance > 0)) throw new RangeError("resistance must be greater than 0");
  return (voltage * voltage) / resistance;
}

export function resistivity(resistance: number, length: number, area: number): number {
  if (!(resistance > 0)) throw new RangeError("resistance must be greater than 0");
  if (!(length > 0)) throw new RangeError("length must be greater than 0");
  if (!(area > 0)) throw new RangeError("area must be greater than 0");
  return (resistance * area) / length;
}

export function resistanceFromResistivity(resistivity: number, length: number, area: number): number {
  if (!(resistivity > 0)) throw new RangeError("resistivity must be greater than 0");
  if (!(length > 0)) throw new RangeError("length must be greater than 0");
  if (!(area > 0)) throw new RangeError("area must be greater than 0");
  return (resistivity * length) / area;
}

export function terminalVoltage(emf: number, current: number, internalResistance: number): number {
  if (!(emf > 0)) throw new RangeError("emf must be greater than 0");
  if (!(current >= 0)) throw new RangeError("current must not be negative");
  if (!(internalResistance >= 0)) throw new RangeError("internalResistance must not be negative");
  return emf - current * internalResistance;
}

export function internalResistance(emf: number, terminalVoltage: number, current: number): number {
  if (!(emf > 0)) throw new RangeError("emf must be greater than 0");
  if (!(current > 0)) throw new RangeError("current must be greater than 0");
  if (terminalVoltage > emf) throw new RangeError("terminal voltage above the emf is impossible for a discharging cell");
  return (emf - terminalVoltage) / current;
}
