import { describe, it, expect } from "vitest";
import { experiences, projects, skillCategories } from "../content";

describe("portfolio content", () => {
  it("keeps unique project titles and secure live links", () => {
    expect(new Set(projects.map(p => p.title)).size).toBe(projects.length);
    for (const p of projects) {
      if (p.link) expect(new URL(p.link).protocol).toBe("https:");
      expect(p.tech.length).toBeGreaterThan(0);
      if (p.category === "Production") expect(p.highlights?.length).toBeGreaterThan(0);
    }
  });

  it("lists the current role first and includes contributions for every role", () => {
    expect(experiences[0].period).toMatch(/Present$/);
    expect(experiences.every(role => role.points.length > 0)).toBe(true);
  });

  it("does not repeat skills within a category", () => {
    for (const {skills} of skillCategories) expect(new Set(skills).size).toBe(skills.length);
  });
});
