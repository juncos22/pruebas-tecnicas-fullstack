import { describe, test, expect } from "vitest";
import { ping } from "../solutions/01";

describe("Funcion callback", () => {
  expect(ping).toBeDefined();

  test("should show the info", () => {
    ping("github.com", (err, info) => {
      if (err) console.error(err);
      console.log(info);
      expect(info).toBeDefined();
    });
  });

  test("should show the error", () => {
    ping("github.comm", (err, info) => {
      if (err) console.error(err);
      console.log(info);
      expect(err).toBeDefined();
    });
  });
});
