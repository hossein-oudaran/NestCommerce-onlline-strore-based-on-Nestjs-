export function toBoolean(value: any): boolean {
  const str = String(value).toLowerCase().trim();
  return str === "true";
}