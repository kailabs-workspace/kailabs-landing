import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { I18nProvider } from "@/i18n";
import { LanguageSelector } from "./LanguageSelector";

describe("LanguageSelector", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = "en";
    Object.defineProperty(window.navigator, "language", {
      value: "en-US",
      configurable: true,
    });
  });

  it("defaults to English and switches between EN and ES", async () => {
    const user = userEvent.setup();

    render(
      <I18nProvider>
        <LanguageSelector />
      </I18nProvider>,
    );

    const enButton = screen.getByRole("button", { name: "Switch to English" });
    const esButton = screen.getByRole("button", { name: "Cambiar a Español" });

    expect(enButton).toHaveClass("font-bold");
    expect(esButton).not.toHaveClass("font-bold");
    expect(document.documentElement.lang).toBe("en");

    await user.click(esButton);

    expect(esButton).toHaveClass("font-bold");
    expect(enButton).not.toHaveClass("font-bold");
    expect(localStorage.getItem("kai_lang_pref")).toBe("es");
    expect(document.documentElement.lang).toBe("es");

    await user.click(enButton);

    expect(enButton).toHaveClass("font-bold");
    expect(localStorage.getItem("kai_lang_pref")).toBe("en");
    expect(document.documentElement.lang).toBe("en");
  });
});
