import { describe, expect, test } from "vitest";
import { procesarArchivo, procesarArchivoPromises } from "../solutions/03";
import { readFile } from "node:fs/promises";

describe("EJERCICIO 3", () => {
  test("should read/write the file", async () => {
    await procesarArchivoPromises();
    readFile("output.txt", "utf8").then((contenido) => {
      expect(contenido).toEqual("GOGOGO");
    });
  });
});
