export function getLocalStorage<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    // Missing or corrupted value: fall back to defaults
    return null
  }
}
export function setLocalStorage(key: string, value: unknown) {
  return localStorage.setItem(key, JSON.stringify(value))
}
