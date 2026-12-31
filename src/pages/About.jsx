import { GraduationCap, CodeXml, Layers } from "lucide-react";

export default function About() {
  return (

    <section className="about">

      <small>About me</small>

      <h2>
        A bit about <em>me.</em>
      </h2>

      <p>
        I’m a second-year Software Engineering student at Manchester
        Metropolitan University, based in Manchester, UK. I’m looking for a
        software engineering internship or placement.
      </p>

      <p>
        I build full-stack applications and games, both independently and in
        teams. As a Student Lab Demonstrator, I help students debug their code
        and understand how computers work.
      </p>

      <p>
        Outside university, I enjoy powerlifting in the 66 kg class, football,
        FPS games and anime.
      </p>
      
      <div className="stats">
        {[
          [GraduationCap, "87%", "Degree average"],
          [CodeXml, "200+", "Students supported"],
          [Layers, "4", "Featured projects"],
        ].map(([Icon, num, label]) => (
          <div key={label}>
            <Icon />
            <strong>{num}</strong>
            {label}
          </div>
        ))}
      </div>

    </section>
  );
}
