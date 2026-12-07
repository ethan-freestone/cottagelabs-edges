import { expect } from "vitest";

export async function waitForSearch(
  edge,
  previousResult = false
) {
  await expect.poll(
    () => Boolean(
      edge.result &&
      edge.result !== previousResult &&
      !edge.searching
    ),
    { timeout: 10000 }
  ).toBe(true);
}

export async function runSearchCycle(edge, action) {
  const previousResult = edge.result;

  await action();
  await waitForSearch(edge, previousResult);
}