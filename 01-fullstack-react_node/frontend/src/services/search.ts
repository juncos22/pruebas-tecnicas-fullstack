import { API_HOST } from "../config";
import type { ApiSearchResponse, Data } from "../types";

export const searchData = async (
  search: string
): Promise<[Error | null, Data[]]> => {
  try {
    const response = await fetch(
      `${API_HOST}/api/users?q=${encodeURIComponent(search)}`
    );

    if (!response.ok)
      return [new Error(`HTTP error! status: ${response.statusText}`), []];

    const json = (await response.json()) as ApiSearchResponse;
    return [null, json.data];
  } catch (error) {
    if (error instanceof Error) return [error, []];
  }
  return [new Error("Unknown error occurred"), []];
};
