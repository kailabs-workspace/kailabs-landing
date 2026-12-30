import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/i18n";
import { AgentChat } from "./AgentChat";

describe("AgentChat", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    Object.defineProperty(window.navigator, "language", {
      value: "en-US",
      configurable: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("plays through the script and replays when clicked", () => {
    render(
      <I18nProvider>
        <AgentChat />
      </I18nProvider>,
    );

    expect(screen.getByText("LIVE_TRANSCRIPT")).toBeInTheDocument();
    expect(screen.getByText("ACTIVE")).toBeInTheDocument();

    // Advance past the first USER message delay (900ms)
    act(() => {
      vi.advanceTimersByTime(950);
    });
    expect(screen.getByText("Deploy autonomous order intake worker.")).toBeInTheDocument();

    // Advance past the KAI thinking delay (1000ms) + typing interval (52 chars * 35ms)
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(
      screen.getByText("Provisioning pg-boss queue and validating schema..."),
    ).toBeInTheDocument();

    const replayButton = screen.getByRole("button", { name: /REPLAY/i });
    expect(replayButton).toBeInTheDocument();

    fireEvent.click(replayButton);

    expect(screen.queryByText("Deploy autonomous order intake worker.")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /REPLAY/i })).not.toBeInTheDocument();
  });
});
