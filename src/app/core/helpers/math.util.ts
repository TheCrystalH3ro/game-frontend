export const clamp = (val: number, min: number, max: number) : number => Math.min(Math.max(val, min), max);

export const range = (n: number): number[] =>
  Array.from({ length: Math.max(0, n) }, (_, i) => i);
