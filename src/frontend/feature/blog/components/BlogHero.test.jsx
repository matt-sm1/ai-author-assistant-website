import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

import BlogHero from "./BlogHero";

const content = {
  badge: "Articles",
  headingLine1: "Latest Insights for",
  headingLine2: "Modern Authors",
  description: "Explore practical ideas on AI and book marketing.",
  robotImage: "/images/support/hero-robot.webp",
  robotAlt: "AuthorBot robot icon",
};

describe("BlogHero", () => {
  afterEach(() => cleanup());

  it("renders badge, heading lines, and description", () => {
    render(<BlogHero content={content} />);

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText("Latest Insights for")).toBeInTheDocument();
    expect(screen.getByText("Modern Authors")).toBeInTheDocument();
    expect(screen.getByText("Articles")).toBeInTheDocument();
    expect(
      screen.getByText("Explore practical ideas on AI and book marketing."),
    ).toBeInTheDocument();
  });
});