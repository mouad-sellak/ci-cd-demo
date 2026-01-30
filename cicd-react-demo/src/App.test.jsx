import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

it("affiche le titre", () => {
  render(<App />);
  expect(screen.getByText(/vite \+ react/i)).toBeInTheDocument();
});
