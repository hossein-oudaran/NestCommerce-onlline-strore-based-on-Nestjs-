export function isBoolean(value: any) {
  return [true, "true", false, "false"].includes(value);
}

export function toBoolean(value: any): boolean {
  if (typeof value === "string") {
    value = value.toLowerCase().trim();
  }

  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;

  return Boolean(value);
}
