import { queryOptions } from "@tanstack/react-query";

type CurrentDate = { day: number; month: number; year: number };

const TWELVE_HOURS_MS = 1000 * 60 * 60 * 12;

export const currentDateQueryOptions = () =>
  queryOptions({
    queryKey: ["current-date"],
    queryFn: fetchCurrentDate,
    staleTime: TWELVE_HOURS_MS,
    gcTime: TWELVE_HOURS_MS,
  });

async function fetchCurrentDate(): Promise<CurrentDate> {
  const response = await fetch("/api/current-date");
  if (!response.ok) throw new Error("Failed to load the current date");
  return response.json();
}
