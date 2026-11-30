import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import PostContentRenderer from "./PostContentRenderer";

afterEach(() => cleanup());

describe("PostContentRenderer", () => {
  it("renders bullet and numbered lists with list semantics", () => {
    const { container } = render(
      <PostContentRenderer content="<ul><li>Alpha</li><li>Beta</li></ul><ol><li>One</li></ol>" />,
    );

    const ul = container.querySelector("ul");
    const ol = container.querySelector("ol");

    expect(ul).toBeTruthy();
    expect(ol).toBeTruthy();
    expect(screen.getByText("Alpha")).toBeVisible();
    expect(screen.getByText("One")).toBeVisible();
    expect(container.querySelector(".prose-media")).toBeTruthy();
  });

  it("unwraps Docs-style li > p so list text is not in a nested paragraph", () => {
    const { container } = render(
      <PostContentRenderer
        content='<ul><li><p style="margin-top:12pt">Indented item</p></li></ul>'
      />,
    );

    const li = container.querySelector("li");
    expect(li?.querySelector("p")).toBeNull();
    expect(screen.getByText("Indented item")).toBeVisible();
  });

  it("shows bullets when TinyMCE saved list-style:none on ul", () => {
    render(
      <PostContentRenderer content='<ul style="list-style-type: none;"><li>Fixed item</li></ul>' />,
    );

    expect(screen.getByText("Fixed item")).toBeVisible();
    const ul = document.querySelector(".prose-media ul");
    expect(ul).toBeTruthy();
    expect(ul.getAttribute("style") || "").not.toMatch(/list-style/i);
  });
});