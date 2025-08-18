import { describe, test } from "vitest";
import { delay } from "../solutions/05";

describe("EJERCICIO 5", () => {
  test("should resolve the promise in `n` milliseconds", async () => {
    await delay(5000, { timeout: 5000 });
  });
});
