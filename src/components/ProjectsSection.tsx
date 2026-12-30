import { move } from "@/lib/move";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  MessagesSquare,
  Car,
  Boxes,
  School,
  HeartPulse,
  Dumbbell,
  GraduationCap,
  Calendar,
  Gamepad2,
  CloudSun,
  Kanban,
  ListChecks,
  Route,
  MapPin,
  Navigation,
  Bot,
  Users,
  Send,
  Package,
  Utensils,
} from "lucide-react";
import { projects } from "@/content";
import { Section, Tags } from "./Shared";
const graphics = [
  [MessagesSquare, Bot, Users, Send],
  [Car, Route, MapPin, Navigation],
  [Boxes, Car, Package, Utensils],
  [School],
  [HeartPulse],
  [Dumbbell],
  [GraduationCap],
  [Calendar],
  [Gamepad2],
  [CloudSun],
  [Kanban],
  [ListChecks],
];
const filters = ["All", "Production", "Full stack", "Personal"];
export default function Projects() {
  const [category, set] = useState("All");
  useEffect(() => {
    function select(event: CustomEvent<number>) {
      const index = event.detail;
      if (!projects[index]) return;
      set("All");
      requestAnimationFrame(() => {
        const card = document.getElementById("project-" + index);
        card?.focus({ preventScroll: true });
        card?.scrollIntoView({ block: "center" });
      });
    }
    window.addEventListener("portfolio:project", select);
    return () => window.removeEventListener("portfolio:project", select);
  }, []);
  return (
    <Section id="projects" title="Selected projects">
      <div className="filters">
        {filters.map((f) => (
          <button key={f} aria-pressed={f === category} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="gallery">
        {projects.map((p, i) => {
          if (
            category !== "All" &&
            category !== p.category &&
            !(
              category === "Full stack" &&
              p.tech.includes("React.js") &&
              p.tech.includes("Node.js")
            )
          )
            return null;
          const [Icon, ...nodes] = graphics[i] || [Boxes];
          return (
            <article
              id={"project-" + i}
              tabIndex={-1}
              className={"panel project " + (nodes.length ? "featured" : "")}
              key={p.title}
            >
              <div
                className={"art tone" + (i % 4)}
                aria-hidden="true"
                onPointerMove={move}
              >
                <small>••• Concept</small>
                <div className="diagram">
                  <Icon />
                  {nodes.map((Node) => (
                    <i key={Node.displayName}>
                      <Node />
                    </i>
                  ))}
                </div>
              </div>
              <div className="copy">
                <small>
                  {p.category} · {p.period}
                </small>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <Tags items={p.tech} />
                {!!p.highlights?.length && (
                  <details>
                    <summary>Technical details</summary>
                    <ul className="points">
                      {p.highlights.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </details>
                )}
                {p.link && (
                  <a
                    className="live"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={"Live demo for " + p.title}
                  >
                    Live demo <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
