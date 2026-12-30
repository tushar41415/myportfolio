import { useEffect, useState, useRef } from "react";
import { Logo, Resume } from "./Shared";
const links = ["Home", "About", "Skills", "Experience", "Projects", "Contact"];
export default function Navbar() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home"),
    [glass, scroll] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      scroll(scrollY > 24);
      const current = links
        .filter(
          (x) =>
            document.getElementById(x.toLowerCase())!.getBoundingClientRect()
              .top <
            innerHeight * 0.36,
        )
        .pop();
      set(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? "Contact"
          : current || "Home",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={(glass || open ? "glass " : "") + (open ? "opened" : "")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          btn.current?.focus();
        }
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) toggle(false);
        }}
      >
        <Logo />
        <button
          ref={btn}
          className="burger"
          aria-controls="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          <i />
          <i />
        </button>
        <nav id="menu">
          {links.map((x) => (
            <a
              key={x}
              href={"#" + x.toLowerCase()}
              aria-current={active === x ? "location" : undefined}
            >
              {x}
            </a>
          ))}
        </nav>
        <Resume short />
      </div>
    </header>
  );
}
