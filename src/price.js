// Small sample module so a change has a path for TestingOps' impact analysis.
export function nightlyPrice(base, nights, discount = 0) {
  if (nights <= 0) throw new Error("nights must be positive");
  return Math.round(base * nights * (1 - discount) * 100) / 100;
}
