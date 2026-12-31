import { skills } from "../data/skills";
import Tags from "../components/Tags";
export default function Skills() {
  return (
    <section id="Skills">

      <small>Skills</small>

      <h2>
        My Technical <em>Toolkit.</em>
      </h2>

      <p>Technologies and tools I use to build, develop and ship software.</p>
      
      <div className="split">
        {skills.map(([Icon, name, list]) => (
          <article key={name}>
            <Icon />
            <h3>{name}</h3>
            <Tags items={list} />
          </article>
        ))}
      </div>

    </section>
  );
}
