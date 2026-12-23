const KEY = "policy-assistant-session";
let memoryId: string | null = null;

// crypto.randomUUID only exists on https or localhost, so testing from a phone over http://192.168.x.x
// would crash. getRandomValues works everywhere.
function newId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

// A random id kept in this browser. It is not a login: the API uses it to keep one visitor's
// uploaded documents separate from another's.
export function getSessionId(): string {
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = newId();
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    // Storage blocked (private mode): fall back to an id that lasts until the tab closes.
    return (memoryId ??= newId());
  }
}
