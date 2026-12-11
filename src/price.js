// Small sample module (trial 3) so a change has a path for TestingOps' impact analysis.
export function nightlyPrice(base, nights, discount = 0) {
  if (nights <= 0) throw new Error("nights must be positive");
  if (discount < 0 || discount >= 1) throw new Error("discount must be in [0, 1)");
  return Math.round(base * nights * (1 - discount) * 100) / 100;
}
