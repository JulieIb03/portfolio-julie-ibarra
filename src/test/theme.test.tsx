import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ThemeProvider, useTheme } from "@/i18n/ThemeProvider";

function Control() {
  const { theme, setTheme } = useTheme();
  return <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme}</button>;
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = "";
});
afterEach(cleanup);

describe("portfolio appearance", () => {
  it("defaults to the existing dark appearance", () => {
    render(<ThemeProvider><Control /></ThemeProvider>);
    expect(screen.getByRole("button").textContent).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("switches to light and back without losing the explicit preference", () => {
    render(<ThemeProvider><Control /></ThemeProvider>);
    fireEvent.click(screen.getByRole("button"));
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem("julie-portfolio-theme")).toBe("light");
    fireEvent.click(screen.getByRole("button"));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("light")).toBe(false);
    expect(localStorage.getItem("julie-portfolio-theme")).toBe("dark");
  });

  it("restores a previously selected light appearance", () => {
    localStorage.setItem("julie-portfolio-theme", "light");
    render(<ThemeProvider><Control /></ThemeProvider>);
    expect(screen.getByRole("button").textContent).toBe("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);
  });
});