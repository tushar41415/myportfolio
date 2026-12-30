import { useState } from "react";
import { Logo, Social, email } from "./Shared";
import { Copy, ArrowUp, ArrowUpRight } from "lucide-react";
export default function Contact() {
  const [message, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Email copied");
    } catch {
      set("Select the email address to copy it manually.");
    }
  }
  return (
    <div id="contact">
      <section className="wrap closing">
        <h2>
          Have an idea?
          <br />
          <span>Let’s build something great.</span>
        </h2>
        <p>
          I’m open to software development opportunities, freelance projects,
          and meaningful collaborations.
        </p>
        <div className="actions">
          <a className="btn primary" href={"mailto:" + email}>
            Send an email <ArrowUpRight size={18} />
          </a>
          <Social />
        </div>
        <div className="address">
          <a href={"mailto:" + email}>{email}</a>
          <button onClick={copy} aria-label="Copy email">
            <Copy size={17} />
          </button>
        </div>
        <div role="status">{message}</div>
        <a href="tel:+918860491830">+91 88604 91830</a> · Noida, India
      </section>
      <footer className="wrap">
        <Logo />
        <p>
          © {new Date().getFullYear()} Designed &amp; Developed by Tushar Sharma
        </p>
        <Social />
        <a href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </footer>
    </div>
  );
}
