import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import App from "../src/App";

describe("<App />", () => {
  //   test("should work", () => {
  //     render(<App />);
  //     // screen.debug();

  //     expect(
  //       screen.getByText("Prueba Técnica React - Nivel Junior/Trainee")
  //     ).toBeDefined();
  //   });
  test("should add and remove items", async () => {
    const user = userEvent.setup();

    render(<App />);
    const input = screen.getByRole("textbox");
    expect(input).toBeDefined();

    const form = screen.getByRole("form");
    expect(form).toBeDefined();

    const button = form.querySelector("button");
    expect(button).toBeDefined();

    await user.type(input, "Nuevo elemento");
    await user.click(button!);

    // Asegurarse que el elemento se agregó correctamente
    const list = screen.getByRole("list");
    expect(list).toBeDefined();
    expect(list.childNodes.length).toBe(1);
    // screen.debug();

    // Asegurarse que el elemento se eliminó correctamente
    const item = screen.getByText(/nuevo/i);
    const removeButton = item.querySelector("button");
    expect(removeButton).toBeDefined();

    await user.click(removeButton!);

    const noResults = screen.getByText("No hay elementos");
    expect(noResults).toBeDefined();

    // screen.debug();
  });
});
