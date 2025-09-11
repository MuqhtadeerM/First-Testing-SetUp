import { render, screen } from "@testing-library/react";
import App from "./App";
import { expect, test } from "vitest";

test("renders heading", () => {
  render(<App />);
  const el = screen.getByRole("heading");
  expect(el).toBeInTheDocument();
});

test("renders mock API items", async () => {
  render(<App />);
  const e2l = await screen.findAllByRole("listitem");
  expect(e2l).toHaveLength(4);
});
