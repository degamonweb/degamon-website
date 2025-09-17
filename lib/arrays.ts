export function arrayToTwoRows<S>(array: S[]) {
  const output: { top: S; bottom: S | null }[] = [];

  for (let i = 0; i < array.length; i += 2) {
    output.push({
      top: array[i],
      bottom: array[i + 1] ?? null,
    });
  }

  return output;
}
