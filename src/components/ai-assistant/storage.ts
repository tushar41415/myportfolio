export function read(key: string) {
  try {
    return sessionStorage.getItem("tushar:" + key);
  } catch {
    return null;
  }
}
export function save(key: string, value: string) {
  try {
    sessionStorage.setItem("tushar:" + key, value);
  } catch {
    /* Browsers can disable storage. Current React state still works. */
  }
}
