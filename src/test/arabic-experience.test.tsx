import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ArabicExperience } from "@/components/landing/sections";

describe("ArabicExperience tabs", () => {
  it("uses roving tabindex and updates the preview panel with arrow, Home, and End keys", () => {
    render(<ArabicExperience />);

    const tabs = screen.getAllByRole("tab");
    const first = tabs[0];
    const second = tabs[1];
    const last = tabs[tabs.length - 1];
    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(last).toBeDefined();
    if (!first || !second || !last) return;

    expect(first).toHaveAttribute("aria-selected", "true");
    expect(first).toHaveAttribute("tabindex", "0");
    expect(second).toHaveAttribute("tabindex", "-1");

    first.focus();
    fireEvent.keyDown(first, { key: "ArrowDown" });
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveAttribute("tabindex", "0");
    expect(second).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Materi — Grammar");

    fireEvent.keyDown(second, { key: "End" });
    expect(last).toHaveAttribute("aria-selected", "true");
    expect(last).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Materi — Conversation");

    fireEvent.keyDown(last, { key: "ArrowDown" });
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(first).toHaveFocus();

    fireEvent.keyDown(first, { key: "ArrowUp" });
    expect(last).toHaveAttribute("aria-selected", "true");
    expect(last).toHaveFocus();

    fireEvent.keyDown(last, { key: "Home" });
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(first).toHaveFocus();
  });
});
