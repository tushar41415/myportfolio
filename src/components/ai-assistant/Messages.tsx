import Markdown from "react-markdown";
import { useState, memo } from "react";
import { Copy, RotateCcw, ArrowUpRight } from "lucide-react";
import { trusted, actions } from "@/data/portfolioKnowledge";
import { projects } from "@/content";
import { guide } from "./guide";
import type { Turn } from "./service";
export const Message = memo(function Message({
  turn: t,
  previous,
  last,
  close,
  retry,
  disabled,
}: {
  turn: Turn;
  previous: string;
  last: boolean;
  close: () => void;
  retry: () => void;
  disabled: boolean;
}) {
  const [note, set] = useState("");
  const { links, cards } = guide(t.question, previous);
  const pending = t.state === "pending";
  function navigate(url: string) {
    if (url.startsWith("#")) {
      close();
      requestAnimationFrame(() => {
        const node = document.getElementById(url.slice(1));
        node?.scrollIntoView();
        if (node) {
          node.tabIndex = -1;
          node.focus({ preventScroll: true });
        }
      });
    }
  }
  return (
    <article className="ai-turn">
      <div className="ai-query">{t.question}</div>
      <div className="ai-meta">
        {t.state === "faq" ? "Predefined portfolio answer" : "Ask Tushar AI"} ·{" "}
        {new Date(t.time).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
      {t.notice && <p className="ai-notice">{t.notice}</p>}
      {pending && !t.answer ? (
        <div className="ai-thinking">
          Thinking<span> •••</span>
        </div>
      ) : (
        <div className="ai-answer">
          <Markdown
            skipHtml
            urlTransform={trusted}
            components={{
              img: () => null,
              a: ({ href, children }) =>
                href && trusted(href) ? (
                  <a
                    href={href}
                    onClick={() => navigate(href)}
                    target={href.startsWith("https:") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    {children}
                  </a>
                ) : (
                  <>{children}</>
                ),
            }}
          >
            {t.answer}
          </Markdown>
        </div>
      )}
      {!pending && (
        <>
          {cards.map((index) => {
            const p = projects[index];
            return (
              <div key={p.title} className="ai-card">
                <small>{p.category}</small>
                <strong>{p.title}</strong>
                <p>{p.desc}</p>
                <div className="ai-badges">
                  {p.tech.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <div className="ai-links">
                  <button
                    onClick={() => {
                      close();
                      requestAnimationFrame(() =>
                        window.dispatchEvent(
                          new CustomEvent("portfolio:project", {
                            detail: index,
                          }),
                        ),
                      );
                    }}
                  >
                    View project
                  </button>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer">
                      Live demo <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
          <div className="ai-links">
            {links.map((id) => {
              const [label, url] = actions[id];
              return (
                <a
                  key={id}
                  href={url}
                  download={id === "resume" || undefined}
                  target={url.startsWith("https:") ? "_blank" : undefined}
                  rel="noreferrer"
                  onClick={() => navigate(url)}
                >
                  {label}
                </a>
              );
            })}
          </div>
          <div className="ai-tools">
            {t.answer && (
              <button
                title="Copy response"
                aria-label="Copy response"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(t.answer);
                    set("Copied");
                  } catch {
                    set("Select the answer to copy manually.");
                  }
                }}
              >
                <Copy />
              </button>
            )}
            {last && (t.state !== "faq" || t.notice) && (
              <button
                disabled={disabled}
                onClick={() => {
                  set("");
                  retry();
                }}
              >
                <RotateCcw />
                {t.state === "live" ? "Regenerate" : "Retry"}
              </button>
            )}
            <span role="status">{note}</span>
          </div>
        </>
      )}
    </article>
  );
});
