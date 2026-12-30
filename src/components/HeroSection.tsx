import { move } from "@/lib/move";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown, ChevronRight } from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiMongodb,
  SiMysql,
} from "react-icons/si";
import { Resume, Social } from "./Shared";
import Visual from "./Visual";
const roles = [
  "Full Stack Software Developer",
  "Full Stack Developer",
  "Backend Developer",
  "React Developer",
  "Node.js Developer",
];
export default function Hero() {
  const [role, set] = useState(0);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!document.hidden && !media.matches && scrollY < innerHeight)
        set((i) => (i + 1) % roles.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <div className="status">
            <i />
            Open to exciting opportunities
          </div>
          <h1>
            Hi, I’m
            <br />
            <span>Tushar Sharma.</span>
          </h1>
          <div className="role">
            <ChevronRight />
            <span key={role}>{roles[role]}</span>
            <i />
          </div>
          <p>
            I build scalable web applications, intelligent backend systems, and
            seamless digital experiences.
          </p>
          <div className="actions">
            <a href="#projects" onPointerMove={move} className="btn primary">
              Explore My Work <ArrowUpRight size={19} />
            </a>
            <Resume />
          </div>
          <div className="connect">
            <Social />
            <a href="#contact">
              Let’s Connect <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Visual />
        <div className="strip">
          <small>Tech stack</small>
          <div>
            <SiReact aria-hidden="true" />
            React
          </div>
          <div>
            <SiNodedotjs aria-hidden="true" />
            Node.js
          </div>
          <div>
            <SiTypescript aria-hidden="true" />
            TypeScript
          </div>
          <div>
            <SiMongodb aria-hidden="true" />
            MongoDB
          </div>
          <div>
            <SiMysql aria-hidden="true" />
            MySQL
          </div>
          <a aria-label="Scroll to About" href="#about">
            <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
