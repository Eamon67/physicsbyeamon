import { g } from "./constants";

export function finalVelocity(u: number, a: number, t: number): number {
  if (!Number.isFinite(u)) throw new RangeError("u must be a finite number");
  if (!Number.isFinite(a)) throw new RangeError("a must be a finite number");
  if (!(t >= 0)) throw new RangeError("t must not be negative");
  return u + a * t;
}

export function displacement(u: number, a: number, t: number): number {
  if (!Number.isFinite(u)) throw new RangeError("u must be a finite number");
  if (!Number.isFinite(a)) throw new RangeError("a must be a finite number");
  if (!(t >= 0)) throw new RangeError("t must not be negative");
  return u * t + 0.5 * a * t * t;
}

export function force(mass: number, acceleration: number): number {
  if (!(mass > 0)) throw new RangeError("mass must be greater than 0");
  if (!Number.isFinite(acceleration)) throw new RangeError("acceleration must be a finite number");
  return mass * acceleration;
}

export function weight(mass: number, gravity: number = g): number {
  if (!(mass > 0)) throw new RangeError("mass must be greater than 0");
  if (!(gravity >= 0)) throw new RangeError("gravity must not be negative");
  return mass * gravity;
}

export function momentum(mass: number, velocity: number): number {
  if (!(mass > 0)) throw new RangeError("mass must be greater than 0");
  if (!Number.isFinite(velocity)) throw new RangeError("velocity must be a finite number");
  return mass * velocity;
}

export function impulse(force: number, time: number): number {
  if (!Number.isFinite(force)) throw new RangeError("force must be a finite number");
  if (!(time >= 0)) throw new RangeError("time must not be negative");
  return force * time;
}

export function kineticEnergy(mass: number, speed: number): number {
  if (!(mass > 0)) throw new RangeError("mass must be greater than 0");
  if (!Number.isFinite(speed)) throw new RangeError("speed must be a finite number");
  return 0.5 * mass * speed * speed;
}

export function workDone(force: number, distance: number, angle: number = 0): number {
  if (!Number.isFinite(force)) throw new RangeError("force must be a finite number");
  if (!(distance >= 0)) throw new RangeError("distance must not be negative");
  if (!Number.isFinite(angle)) throw new RangeError("angle must be a finite number");
  return force * distance * Math.cos(angle);
}

export function power(energy: number, time: number): number {
  if (!Number.isFinite(energy)) throw new RangeError("energy must be a finite number");
  if (!(time > 0)) throw new RangeError("time must be greater than 0");
  return energy / time;
}

export function efficiency(usefulOutput: number, totalInput: number): number {
  if (!(usefulOutput >= 0)) throw new RangeError("usefulOutput must not be negative");
  if (!(totalInput > 0)) throw new RangeError("totalInput must be greater than 0");
  if (usefulOutput > totalInput) throw new RangeError("useful output cannot exceed total input");
  return usefulOutput / totalInput;
}
