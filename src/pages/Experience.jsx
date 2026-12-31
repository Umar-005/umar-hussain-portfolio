import { GraduationCap, CalendarDays } from "lucide-react";

export default function Experience() {
  return (
    <section id="Experience" className="split">

      <article>
        <small>Experience</small>
        <GraduationCap />
        <h3>Student Lab Demonstrator</h3>
        <aside>Manchester Metropolitan University</aside>

        <p>
          <CalendarDays />
          Sep 2026 – Present
        </p>

        <ul>
          <li>
            Support 200+ students in Java and assembly practicals for 10 hours
            each week.
          </li>
          <li>Help students build and debug CPU simulations in Logisim.</li>
          <li>
            Explain programming and computer architecture concepts during
            practical work.
          </li>
        </ul>

      </article>

      <article>

        <small>Education</small>

        <GraduationCap />

        <h3>BSc (Hons) Software Engineering</h3>

        <aside>Manchester Metropolitan University</aside>

        <p>
          <CalendarDays />
          2025 – 2028 (Expected)
        </p>

        <div className="tags">
          <span>2nd Year</span>
          <span>Average: 87% (First)</span>
        </div>

        <h4>Key modules</h4>

        <ul>
          <li>Programming (85%)</li>
          <li>Computer Architecture (93%)</li>
          <li>Databases (98%)</li>
          <li>Web Development (87%)</li>
        </ul>

      </article>

      <article>

        <small>Experience</small>

        <h3>National Cyber Force Experience Week</h3>

        <p>
          <CalendarDays />
          Aug 2026
        </p>
        Investigated digital clues through reverse image searches and metadata
        analysis, working with a team to solve puzzles.

      </article>
      <article>

        <small>Professional development</small>
        <h3>upReach Associate</h3>

        <p>
          <CalendarDays />
          2025 – Present
        </p>
        
        Completed technical skills workshops and employability training, and
        attended employer insight days.
      </article>

    </section>
  );
}
