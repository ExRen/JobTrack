const CHARS = "abcdefghijklmnopqrstuvwxyz0123456789";

export function createId(length = 24): string {
  let id = "";
  const timestamp = Date.now().toString(36);
  id += timestamp;
  for (let i = id.length; i < length; i++) {
    id += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return id;
}
