import { Github, Linkedin, Mail, Download } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { useEffect } from "react";
export const email = "Tusharsharma4141@gmail.com";
export function Social() {
  return (
    <div className="social">
      {[
        [Github, "GitHub", "https://github.com/tushar41415"],
        [
          Linkedin,
          "LinkedIn",
          "https://www.linkedin.com/in/tushar-sharma-759a14233/",
        ],
        [Mail, "Email", "mailto:" + email],
      ].map(([Icon, name, url]: [typeof Mail, string, string]) => (
        <a
          key={name}
          href={url}
          aria-label={name}
          target="_blank"
          rel="noreferrer"
        >
          <Icon size={21} />
        </a>
      ))}
    </div>
  );
}
export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Tushar Sharma home">
      <img src="/ts.svg" width="48" height="42" alt="" />
    </a>
  );
}
export function Resume({ short = false }) {
  return (
    <a download href="/Tushar-Sharma-Resume.pdf" className="btn outlineBtn">
      <Download size={17} />
      {short ? "Resume" : "Download Resume"}
    </a>
  );
}
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add("visibleBlock");
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      id={id}
      ref={ref}
      className="wrap blockSection"
    >
      <h2>
        {title}
        <span>.</span>
      </h2>
      {children}
    </section>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
