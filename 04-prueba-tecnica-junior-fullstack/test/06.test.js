import { describe, expect, test } from "vitest";
import dotenv from "../solutions/dotenv";
dotenv.config();

describe("EJERCICIO 6", () => {
  test("should configure all the env variables", () => {
    expect(process.env.HOST).toEqual("localhost");
    expect(process.env.PORT).toEqual("1234");
    expect(process.env.DB_URL).toEqual("mongodb://127.0.0.1/dbname");
    expect(process.env.TEST).toEqual("variabledeprueba");
  });
});
