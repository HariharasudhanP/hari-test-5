import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card } from "./Card";

describe("Card", () => {
  it("renders a div and passes through attributes", () => {
    render(
      <Card data-testid="card" aria-label="Card label">
        Content
      </Card>
    );

    const el = screen.getByTestId("card");
    expect(el.tagName.toLowerCase()).toBe("div");
    expect(el).toHaveAccessibleName("Card label");
    expect(el).toHaveTextContent("Content");
  });

  it("supports accent tone", () => {
    render(
      <Card data-testid="card" tone="accent">
        Accent
      </Card>
    );
    const el = screen.getByTestId("card");
    expect(el.getAttribute("class")).toBeTruthy();
  });

  it("merges className", () => {
    render(
      <Card data-testid="card" className="extra">
        X
      </Card>
    );
    expect(screen.getByTestId("card").className).toContain("extra");
  });
});