import { Check, Copy, CodeXml } from "lucide-react";
import { useState } from "react";
import { links } from "../data/contact";
export default function Contact() {

  const [message, set] = useState("");
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      set(value);
    } catch {
      set("Select the text to copy it manually.");
    }
    setTimeout(() => set(""), 2200);
  }

  return (

    <section id="Contact">

      <small>Contact</small>

      <h2>
        Let’s work <em>together.</em>
      </h2>

      <p>
        Interested in an internship, placement or just want to chat?
        <br />
        Feel free to get in touch.
      </p>

      {links.map(([Icon, value, prefix]) => (
        <div className="contact" key={value}>
          <a href={prefix + value}>
            <Icon />
            {value}
          </a>
          <button aria-label={"Copy " + value} onClick={() => copy(value)}>
            {message === value ? <Check /> : <Copy />}
          </button>
        </div>
      ))}

      <div role="status">
        {message && (message.includes(" ") ? message : "Copied!")}
      </div>
      
      <CodeXml className="neon" strokeWidth={1} />

    </section>

  );
}
