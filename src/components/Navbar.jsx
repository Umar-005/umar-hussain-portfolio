import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar({ pages }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header>
      <nav>
        <Link className="brand" to="/" onClick={close}>
          Umar.
        </Link>
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={open ? "open" : ""}>
          {pages.map(({ path, label }) => (
            <NavLink key={path} to={path} onClick={close}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
