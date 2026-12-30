import { Section } from "./Shared";
import {
  MapPin,
  Server,
  Layers,
  GraduationCap,
  Activity,
  Orbit,
  Briefcase,
} from "lucide-react";
const facts = [
  [
    Activity,
    "Production experience",
    "3+ years building and maintaining web applications.",
  ],
  [
    Server,
    "Backend engineering",
    "REST APIs, role-based access and real-time messaging.",
  ],
  [
    Layers,
    "Full stack",
    "React interfaces connected to Node.js services and SQL or MongoDB.",
  ],
  [MapPin, "Location", "Noida, India"],
  [GraduationCap, "Education", "B.Tech in Computer Science"],
  [Orbit, "Current interests", "Chatbot workflows and event-driven systems."],
  [Briefcase, "Availability", "Open to full-time and freelance work."],
] as const;
export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="bento">
        <article className="panel lead">
          <h3>From interface to infrastructure</h3>
          <p>
            I’m a full stack software developer. I work with product teams to
            turn business requirements into tools people use every day, from
            booking a ride to answering a customer on WhatsApp.
          </p>
          <p>
            I build responsive React interfaces, design APIs, integrate payments
            and troubleshoot production systems.
          </p>
        </article>
        {facts.map(([Icon, title, body]) => (
          <article className="panel" key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
