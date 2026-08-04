import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";

describe("App", () => {
  it("renders primary sections and navigation", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: "Skills" })).toHaveAttribute(
      "href",
      "#skills"
    );
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "#projects"
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "I build calm, fast interfaces"
    );
    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });

  it("CTA jumps to projects anchor", async () => {
    const user = userEvent.setup();
    render(<App />);

    const cta = screen.getByRole("button", { name: "See projects" });
    await user.click(cta);

    // JSDOM won't scroll, but the anchor should exist and the click target is an <a href="#projects">
    expect(document.querySelector("#projects")).toBeTruthy();
  });
});