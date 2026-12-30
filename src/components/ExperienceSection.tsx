import { Section, Tags } from "./Shared";
import { experiences } from "@/content";
export default function Experience() {
  return (
    <Section id="experience" title="Work experience">
      <div className="timeline">
        <div className="progress" />
        {experiences.map((x) => (
          <article key={x.period}>
            <div>
              <small>{x.period}</small>
              <p>{x.location}</p>
            </div>
            <div>
              <h3>{x.role}</h3>
              <strong>{x.company}</strong>
              <ul className="points">
                {x.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Tags items={x.tech} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
