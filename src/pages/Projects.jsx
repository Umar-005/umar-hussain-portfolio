import { Github, ExternalLink } from "lucide-react";
import { useState } from "react";
import { projects } from "../data/projects";
import { github } from "../data/contact";
import Tags from "../components/Tags";
export default function Projects() {
  const [filter, set] = useState("All");
  return (
    <section id="Projects">

      <small>Projects</small>
      <div className="row">

        <h2>Things I’ve Built</h2>
        <div className="filters">
          {["All", "Web", "Games"].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
              {f}
            </button>
          ))}
        </div>

      </div>

      <div className="projects">
        {projects.map(([name, desc, stack, category, image, repo, demo]) =>
          filter === "All" || category === filter ? (
            <div className="card" key={name}>

              <img src={"/images/" + image} alt={name + " preview"} />
              <h3>{name}</h3>
              <p>{desc}</p>
              <Tags items={stack} />
              
              <div className="project-links">
                <a
                  href={"https://" + github + "/" + repo}
                  aria-label={name + " on GitHub"}
                >
                  <Github size={18} /> GitHub
                </a>
                {demo && (
                  <a href={demo} aria-label={name + " live demo"}>
                    Live demo <ExternalLink size={17} />
                  </a>
                )}
              </div>

            </div>
          ) : null,
        )}
      </div>

    </section>
  );
}
