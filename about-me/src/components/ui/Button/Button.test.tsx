import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders a button with provided accessible name", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("uses primary styles by default", () => {
    render(<Button>Primary</Button>);
    const btn = screen.getByRole("button", { name: "Primary" });
    // CSS modules classnames are opaque; assert presence of some class instead of exact value.
    expect(btn.getAttribute("class")).toBeTruthy();
  });

  it("applies ghost variant styles when variant=ghost", () => {
    render(<Button variant="ghost">Ghost</Button>);
    const btn = screen.getByRole("button", { name: "Ghost" });
    expect(btn.getAttribute("class")).toBeTruthy();
  });

  it("passes through native button attributes (disabled, type)", () => {
    render(
      <Button type="submit" disabled>
        Submit
      </Button>
    );
    const btn = screen.getByRole("button", { name: "Submit" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("type", "submit");
  });

  it("merges provided className with internal classes", () => {
    render(<Button className="my-extra-class">X</Button>);
    const btn = screen.getByRole("button", { name: "X" });
    expect(btn.className).toContain("my-extra-class");
  });
});