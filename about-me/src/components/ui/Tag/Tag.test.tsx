import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tag } from "./Tag";

describe("Tag", () => {
  it("renders a span with content", () => {
    render(<Tag>Tag text</Tag>);
    const el = screen.getByText("Tag text");
    expect(el.tagName.toLowerCase()).toBe("span");
  });

  it("supports accent tone", () => {
    render(<Tag tone="accent">Accent</Tag>);
    expect(screen.getByText("Accent").getAttribute("class")).toBeTruthy();
  });

  it("passes through HTML attributes", () => {
    render(
      <Tag data-testid="tag" title="hint">
        T
      </Tag>
    );
    expect(screen.getByTestId("tag")).toHaveAttribute("title", "hint");
  });

  it("merges className", () => {
    render(<Tag className="extra">X</Tag>);
    expect(screen.getByText("X").className).toContain("extra");
  });
});