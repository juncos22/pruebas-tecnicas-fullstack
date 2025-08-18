import { describe, expect, test } from "vitest";
import { mockData } from "../solutions/server";
// import server from "../solutions/server";

describe("EJERCICIO 7", () => {
  test("should read all the items", async () => {
    const res = await fetch("http://localhost:3000/items", {
      method: "GET",
    });
    const data = await res.json();
    expect(data.length).toEqual(mockData.length);
  });
  test("should save new items", async () => {
    const res = await fetch("http://localhost:3000/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: "Item 2" }),
    });
    expect(res.status).toEqual(201);
  });
  test("should read new items", async () => {
    const res = await fetch("http://localhost:3000/items", {
      method: "GET",
    });
    const data = await res.json();
    expect(data.length).greaterThan(1);
  });
  test("should read one item", async () => {
    const res = await fetch(`http://localhost:3000/items/1`, {
      method: "GET",
    });
    const data = await res.json();
    expect(data).toEqual({ id: 1, content: "Item 1" });
  });
  test("should update one item", async () => {
    const res = await fetch(`http://localhost:3000/items/1`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: "Item updated" }),
    });
    expect(res.status).toEqual(200);
  });
  test("should delete one item", async () => {
    const res = await fetch(`http://localhost:3000/items/1`, {
      method: "DELETE",
    });
    expect(res.status).toEqual(301);
  });
});
