import { CodeXml, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { links } from "../data/contact";
export default function Home() {
  return (
    <section id="Home">

      <CodeXml className="neon" strokeWidth={1} />

      <div className="intro">Hi, I’m</div>

      <h1>
        Umar <em>Hussain.</em>
      </h1>

      <h2>Software Engineering Student</h2>

      <p>
        2nd year BSc (Hons) Software Engineering at Manchester Metropolitan
        University. I build full-stack applications, solve algorithmic problems,
        and enjoy turning ideas into working software.
      </p>

      <div className="actions">
        <Link to="/projects">
          <CodeXml />
          View Projects
        </Link>
        <a href="/Umar-Hussain-CV.pdf" download>
          <Download />
          Download CV
        </a>
      </div>

      <div className="social">
        {[...links].reverse().map(([Icon, value, prefix]) => (
          <a key={value} href={prefix + value} aria-label={value}>
            <Icon />
          </a>
        ))}
      </div>
      
    </section>
  );
}
