import { describe, expect, test } from "vitest";
import { obtenerDatosPromise } from "../solutions/02";

describe("EJERCICIO 2", () => {
  test("should be defined the function", () => {
    expect(obtenerDatosPromise).toBeDefined();
  });
  test("should be the promise resolved", () => {
    const dataEntry = { data: "Datos importantes" };
    obtenerDatosPromise(dataEntry).then((info) => {
      console.log(info);
      expect(info).toEqual(dataEntry);
    });
  });
});
