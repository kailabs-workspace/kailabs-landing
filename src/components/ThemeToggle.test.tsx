import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeProvider } from "@/theme";
import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.style.colorScheme = "";
  });

  it("defaults to dark theme and toggles between dark and light", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    const button = screen.getByRole("button", { name: "Switch to Light Mode" });
    expect(button).toHaveTextContent("DARK");
    expect(document.documentElement).toHaveClass("dark");

    await user.click(button);

    expect(screen.getByRole("button", { name: "Switch to Dark Mode" })).toHaveTextContent("LIGHT");
    expect(document.documentElement).toHaveClass("light");
    expect(localStorage.getItem("kai_theme_mode")).toBe("light");

    await user.click(button);

    expect(screen.getByRole("button", { name: "Switch to Light Mode" })).toHaveTextContent("DARK");
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("kai_theme_mode")).toBe("dark");
  });
});
