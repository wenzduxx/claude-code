// Optimized: Pre-allocate the result array to avoid flatMap allocations
export function intersperse<A>(as: A[], separator: (index: number) => A): A[] {
  if (as.length === 0) return []
  const result = new Array(as.length * 2 - 1)
  result[0] = as[0]
  for (let i = 1; i < as.length; i++) {
    result[i * 2 - 1] = separator(i)
    result[i * 2] = as[i]
  }
  return result
}

// Optimized: Standard for loop instead of for...of to avoid iterator overhead
export function count<T>(arr: readonly T[], pred: (x: T) => unknown): number {
  let n = 0
  for (let i = 0; i < arr.length; i++) {
    if (pred(arr[i])) n++
  }
  return n
}

export function uniq<T>(xs: Iterable<T>): T[] {
  return [...new Set(xs)]
}
