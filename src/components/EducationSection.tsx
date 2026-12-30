import { Section } from "./Shared";
import { education } from "@/content";
export default function Education() {
  return (
    <Section id="education" title="Education & certification">
      <div className="school">
        <article>
          <h3>Full Stack Web Developer</h3>
          <p>Ducat India · Certification</p>
        </article>
        {education.map((x) => (
          <article key={x.degree}>
            <h3>{x.degree}</h3>
            <p>{x.institute}</p>
            <small>
              {x.period} · {x.score}
            </small>
          </article>
        ))}
      </div>
    </Section>
  );
}
