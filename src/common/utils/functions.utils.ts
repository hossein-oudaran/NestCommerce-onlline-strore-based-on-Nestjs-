export function toBoolean(value: any): boolean {
  const str = String(value).toLowerCase().trim();
  return str === "true";
}

export function checkNaN(value: any): boolean {
  return isNaN(parseInt(value?.toString()));
}