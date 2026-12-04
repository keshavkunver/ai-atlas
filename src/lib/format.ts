/** Preserve positive scenario results rather than rounding them into an apparent zero. */
export function formatQuantity(value: number, locale?: string): string {
  if (!Number.isFinite(value)) throw new Error("A finite quantity is required");
  const magnitude = Math.abs(value);
  if (magnitude > 0 && magnitude < 0.000001) return value.toExponential(2);
  return value.toLocaleString(
    locale,
    magnitude > 0 && magnitude < 0.01
      ? { maximumSignificantDigits: 3 }
      : { maximumFractionDigits: 2 },
  );
}
