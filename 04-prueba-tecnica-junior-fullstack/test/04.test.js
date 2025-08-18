import { describe, expect, test } from "vitest";
import { leerArchivos } from "../solutions/04";

describe("EJERCICIO 4", () => {
  test("should return the 3 file contents", async () => {
    const result = await leerArchivos();
    expect(result).toEqual(`primer segundo tercer`);
  });
});
