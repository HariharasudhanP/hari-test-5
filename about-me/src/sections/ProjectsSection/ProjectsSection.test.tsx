import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { ProjectsSection } from "./ProjectsSection";

describe("ProjectsSection", () => {
  beforeEach(() => {
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the projects heading and project cards", () => {
    render(<ProjectsSection />);

    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();

    // As implemented, projects list is non-empty and should render multiple cards.
    expect(screen.getByRole("heading", { name: "Token-driven UI Kit" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Docs that ship" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Perf budget dashboard" })).toBeInTheDocument();
  });

  it("has per-project stack list with accessible label", () => {
    render(<ProjectsSection />);
    expect(
      screen.getByRole("list", { name: "Token-driven UI Kit stack" })
    ).toBeInTheDocument();
  });

  it("clicking Demo calls window.alert with project name", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    // There are multiple "Demo" buttons (one per card); click the first.
    const demoButtons = screen.getAllByRole("button", { name: "Demo" });
    await user.click(demoButtons[0]);

    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith(
      expect.stringContaining("Token-driven UI Kit")
    );
  });

  it("clicking Source calls window.alert with project name", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    const sourceButtons = screen.getAllByRole("button", { name: "Source" });
    await user.click(sourceButtons[0]);

    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith(
      expect.stringContaining("Token-driven UI Kit")
    );
  });
});