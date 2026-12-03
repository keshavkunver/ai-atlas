export interface ClusterSchedule {
  request: number;
  accelerators: number[];
  strategy: "replica" | "sharded";
}
export function scheduleRequest(
  request: number,
  strategy: ClusterSchedule["strategy"],
): ClusterSchedule {
  if (!Number.isSafeInteger(request) || request < 0)
    throw new Error("Nonnegative safe request index required");
  return {
    request,
    accelerators:
      strategy === "sharded" ? [0, 1, 2, 3, 4, 5, 6, 7] : [request % 8],
    strategy,
  };
}
