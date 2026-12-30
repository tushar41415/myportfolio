import { Section } from "./Shared";
import { services } from "@/data/services";
export default function Capabilities() {
  return (
    <Section id="services" title="What I can build">
      <div className="services">
        {services.map(([Icon, name, desc]) => (
          <article key={name} className="panel">
            <Icon />
            <h3>{name}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
