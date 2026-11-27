export function toggleSingleOpen<T>(current: T | null, next: T): T | null {
  return current === next ? null : next;
}
