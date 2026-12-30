import { it, expect, describe } from "vitest";
import { trusted, actions } from "@/data/portfolioKnowledge";
import { guide, questions } from "@/components/ai-assistant/guide";
import { issue } from "@/components/ai-assistant/service";
import { projects } from "@/content";
describe("Ask Tushar AI", () => {
  it("rejects arbitrary destinations and protocols", () => {
    for (const link of [
      "javascript:alert(1)",
      "//example.org",
      "https://github.com/tushar41415?redirect=1",
      "data:text/html,hi",
      "https://unknown.example",
    ])
      expect(trusted(link)).toBe("");
    for (const [, link] of Object.values(actions))
      expect(trusted(link)).toBe(link);
  });
  it("offers local answers and bounded follow ups for every shortcut", () => {
    for (const q of questions) {
      const result = guide(q);
      expect(result.text.length).toBeGreaterThan(10);
      expect(result.next.length).toBeLessThanOrEqual(3);
    }
    expect(guide("resume").links).toContain("resume");
    expect(guide("Node.js").links).toContain("skills");
    expect(guide("I want to hire him").links).toContain("contact");
  });
  it("returns matching projects and demos from the portfolio", () => {
    projects.forEach((p, i) => expect(guide(p.title).cards).toContain(i));
    expect(guide("Which projects used these?", "MySQL").cards).toContain(0);
  });
  it("does not expose provider errors", () => {
    for (const status of [400, 401, 403, 404, 429, 500])
      expect(issue({ status, message: "sensitive" })).not.toContain(
        "sensitive",
      );
  });
});
