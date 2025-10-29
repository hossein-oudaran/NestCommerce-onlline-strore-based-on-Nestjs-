export function toBoolean(value: any): boolean {
  const str = String(value).toLowerCase().trim();
  return str === "true";
}

export function checkNaN(value: any): boolean {
  return isNaN(parseInt(value?.toString()));
}

export const createSlug = (str: string) => {
  return str
    .replace(/[،ًًًٌٍُِ\.\+\-_)(*&^%$#@!~'";:?><«»`ء]+/g, "")
    ?.replace(/[\s]+/g, "-");
};
export const randomId = ()=>Math.random().toString(36).substring(2)