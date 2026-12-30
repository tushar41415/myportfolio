import { profile, type Action } from "@/data/portfolioKnowledge";
const { projects, experiences, skillCategories } = profile;
export const questions = [
  "Why should we hire Tushar?",
  "What are his strongest technical skills?",
  "Show me his production projects.",
  "Does he have backend development experience?",
  "What is his professional experience?",
  "Can he build my website or application?",
  "Show me his resume.",
  "How can I contact him?",
];
export function guide(
  question: string,
  previous = "",
): { text: string; links: Action[]; cards: number[]; next: string[] } {
  const q = question.toLowerCase();
  const result = (
    text: string,
    links: Action[],
    follow = [1, 2, 7],
    cards: number[] = [],
  ) => ({ text, links, cards, next: follow.map((i) => questions[i]) });
  const specific = projects.findIndex((p) => {
    const name = p.title.toLowerCase();
    const first = name.split(" ")[0];
    return (
      q.includes(name) ||
      q.includes(name.split(" ").slice(0, 2).join(" ")) ||
      ([
        "chaufr",
        "whatsapp",
        "yiino",
        "hks",
        "kanban",
        "weather",
        "todo",
      ].includes(first) &&
        q.includes(first))
    );
  });
  if (/resume|\bcv\b|résumé|रिज्यूमे/.test(q))
    return result(
      "Download Tushar’s PDF resume for his roles, projects and education.",
      ["resume", "experience"],
      [4, 7],
    );
  if (/contact|linkedin|email|phone|github|संपर्क/.test(q))
    return result(
      profile.email + " · +91 88604 91830 · " + profile.location,
      ["contact", "linkedin", "email", "github", "phone"],
      [6, 2],
    );
  if (/education|degree|college|certif|qualification/.test(q))
    return result(
      profile.education
        .map((e) => e.degree + " — " + e.institute + " (" + e.period + ")")
        .join("\n\n") +
        "\n\n" +
        profile.certification,
      ["education", "resume"],
    );
  if (
    /freelance|website or|build my|develop my|service|banwa|बनवा/.test(q) &&
    specific < 0
  )
    return result(
      "Tushar builds business websites and full stack applications, including dashboards, automation, payments and real-time chat. Contact him to discuss scope and timing.",
      ["services", "contact", "email"],
      [2, 7],
    );
  if (/hire|hiring|recruit|job fit/.test(q))
    return result(
      profile.intro +
        " He built Chaufr’s booking backend and worked on Yiino’s role-specific panels.",
      ["contact", "linkedin", "email", "resume"],
      [4, 2, 1],
    );
  if (
    /project|demo|work sample|portfolio work|प्रोजेक्ट|which ones/.test(q) ||
    specific >= 0 ||
    /whatsapp|chauffeur|ride booking/.test(q)
  ) {
    const term = q.includes("whatsapp")
      ? 0
      : /chauffeur|ride booking/.test(q)
        ? 1
        : specific;
    const context =
      q +
      " " +
      (/these|those|which|his projects/.test(q) ? previous.toLowerCase() : "");
    const matches = projects.flatMap((p, i) =>
      p.tech.some((t) => context.includes(t.toLowerCase())) ? [i] : [],
    );
    const cards =
      term >= 0
        ? [term]
        : /personal/.test(q)
          ? [3, 4, 5]
          : matches.length
            ? matches.slice(0, 3)
            : [0, 1, 2];
    return result(
      term >= 0
        ? projects[term].highlights?.join("\n\n") || projects[term].desc
        : "Here are examples from Tushar’s portfolio. Open a card for the project details.",
      ["projects", "github"],
      [3, 5, 7],
      cards,
    );
  }
  if (
    /backend|node|express|database|mongo|mysql|redis|sql|api|server|बैकएंड/.test(
      q,
    )
  )
    return result(
      "Tushar built ride-booking APIs with Node.js, Express and MongoDB. His messaging platform uses MySQL, Sequelize, Redis, Socket.IO and Razorpay webhooks.",
      ["skills", "projects"],
      [2, 4, 7],
    );
  if (/skill|stack|techn|react|javascript|typescript|frontend|स्किल/.test(q))
    return result(
      skillCategories
        .map((c) => "- **" + c.title + "** — " + c.skills.join(", "))
        .join("\n"),
      ["skills", "projects"],
      [3, 2, 4],
    );
  if (/experience|company|career|employment|work history|अनुभव/.test(q))
    return result(
      experiences
        .map(
          (e) => "- **" + e.role + "** at " + e.company + " (" + e.period + ")",
        )
        .join("\n"),
      ["experience", "resume"],
      [2, 6, 7],
    );
  return result(
    /about|who|intro|kaun|कौन|^hi$|hello/.test(q)
      ? profile.intro
      : "I can help with Tushar’s verified skills, work, education and contact details. For anything else, please ask him directly.",
    ["experience", "projects", "contact"],
  );
}
