export function currency(amount: number, code: string = "USD") {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: code }).format(amount);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
}
export function percent(n: number, fraction = 1) {
  return `${(n * 100).toFixed(fraction)}%`;
}
export function shortDate(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "2-digit" }).format(new Date(iso));
  } catch { return iso; }
}
