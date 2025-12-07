export function safeArrayIndex<T>(index: number, array: T[]) {
  const maxIndex = array.length - 1;
  const minIndex = 0;

  return Math.max(Math.min(index, maxIndex), minIndex);
}
