import { describe, test, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useItems } from "../src/hooks/useItems";

describe("useItems hook", () => {
  test("should add and remove items", () => {
    const { result } = renderHook(() => useItems());
    expect(result.current.items.length).toBe(0);

    act(() => {
      result.current.addItem("Jugar videojuegos 🎮");
      result.current.addItem("Salir a correr 🏃‍♂️");
    });
    expect(result.current.items.length).toBe(2);

    act(() => {
      result.current.removeItem(result.current.items[0].id);
    });
    // console.log(result.current.items);
    expect(result.current.items.length).toBe(1);
  });
});
