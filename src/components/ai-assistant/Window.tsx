import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Maximize2,
  Minimize2,
  Minus,
  X,
  Trash2,
  Download,
  ArrowDown,
  ArrowUp,
  Square,
  Sparkles,
  Briefcase,
  Code2,
  Layers,
  Globe,
  Mail,
} from "lucide-react";
import { limits } from "@/config/gemini.config";
import { useChat } from "./useChat";
import { guide, questions } from "./guide";
import { Message } from "./Messages";
import "./window.css";
const groups = [
  ["Hiring", Briefcase, [0, 4, 6]],
  ["Technical Skills", Code2, [1, 3]],
  ["Projects", Layers, [2]],
  ["Freelance Services", Globe, [5]],
  ["Contact", Mail, [7]],
] as const;
export default function Window({
  open,
  hide,
}: {
  open: boolean;
  hide: (min: boolean) => void;
}) {
  const { turns, send, stop, clear, busy, wait, reason } = useChat();
  const [draft, write] = useState(""),
    [wide, expand] = useState(false),
    [confirm, ask] = useState(false),
    [below, show] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    field = useRef<HTMLTextAreaElement>(null),
    log = useRef<HTMLDivElement>(null),
    stick = useRef(true);
  const last = turns.at(-1);
  const disabled = busy || wait;
  function dismiss(min = false) {
    if (!min) {
      stop();
      write("");
      expand(false);
    }
    ask(false);
    dialog.current?.close();
    hide(min);
  }
  function bottom() {
    const el = log.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
      stick.current = true;
      show(false);
    }
  }
  function submit(value: string, again = false) {
    if (send(value, again)) {
      if (!again) write("");
      stick.current = true;
      field.current?.focus();
    }
  }
  useLayoutEffect(() => {
    if (!open) return;
    const node = dialog.current!;
    node.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const viewport = window.visualViewport;
    function size() {
      node.style.setProperty("--vh", (viewport?.height || innerHeight) + "px");
      node.style.setProperty("--top", (viewport?.offsetTop || 0) + "px");
    }
    size();
    viewport?.addEventListener("resize", size);
    viewport?.addEventListener("scroll", size);
    if (matchMedia("(pointer:fine)").matches) field.current?.focus();
    return () => {
      document.body.style.overflow = old;
      viewport?.removeEventListener("resize", size);
      viewport?.removeEventListener("scroll", size);
      node.close();
    };
  }, [open]);
  useLayoutEffect(() => {
    if (!open || !log.current) return;
    if (!turns.length) {
      log.current.scrollTop = 0;
      show(false);
      return;
    }
    if (stick.current) {
      const el = log.current;
      const start = el.lastElementChild?.previousElementSibling;
      if (
        !busy &&
        start instanceof HTMLElement &&
        start.classList.contains("ai-turn") &&
        start.offsetHeight > el.clientHeight
      ) {
        el.scrollTop +=
          start.getBoundingClientRect().top -
          el.getBoundingClientRect().top -
          12;
      } else bottom();
    }
  }, [open, turns, wide, busy]);
  useEffect(() => {
    const el = field.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    }
  }, [draft, open, wide]);
  function download() {
    const text = turns
      .map(
        (t) =>
          "Visitor: " +
          t.question +
          "\n" +
          (t.state === "faq" ? "Portfolio FAQ" : "Ask Tushar AI") +
          ": " +
          t.answer +
          (t.notice ? "\n" + t.notice : ""),
      )
      .join("\n\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "Tushar-chat.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        if (confirm) ask(false);
        else dismiss();
      }}
      className={"ai-chat " + (wide ? "ai-wide" : "")}
      aria-labelledby="ask-title"
    >
      <div className="ai-head">
        <div className="ai-orb">
          <Sparkles size={18} />
        </div>
        <div className="ai-brand">
          <strong id="ask-title">Ask Tushar AI</strong>
          <span>
            {reason || (busy ? "Gemini · Responding" : "Gemini · Configured")}
          </span>
        </div>
        <button
          aria-label="Download conversation"
          title="Download conversation"
          disabled={!last || busy}
          onClick={download}
        >
          <Download />
        </button>
        <button
          aria-label="Clear conversation"
          title="Clear conversation"
          disabled={!last}
          onClick={() => ask(true)}
        >
          <Trash2 />
        </button>
        <button
          className="ai-expand"
          title={wide ? "Restore" : "Expand"}
          aria-label={wide ? "Restore" : "Expand"}
          onClick={() => expand(!wide)}
        >
          {wide ? <Minimize2 /> : <Maximize2 />}
        </button>
        <button
          aria-label="Minimize"
          title="Minimize"
          onClick={() => dismiss(true)}
        >
          <Minus />
        </button>
        <button aria-label="Close" title="Close" onClick={() => dismiss()}>
          <X />
        </button>
      </div>
      {confirm && (
        <div className="ai-confirm">
          Clear this conversation?
          <button onClick={() => ask(false)}>Cancel</button>
          <button
            onClick={() => {
              clear();
              ask(false);
              write("");
              stick.current = true;
              field.current?.focus();
            }}
          >
            Clear
          </button>
        </div>
      )}
      <div
        className="ai-log"
        ref={log}
        aria-label="Conversation"
        role="region"
        tabIndex={0}
        onScroll={(e) => {
          if (!last) return;
          const el = e.currentTarget;
          stick.current = el.scrollHeight - el.clientHeight - el.scrollTop < 45;
          show(!stick.current);
        }}
      >
        {!last ? (
          <div className="ai-welcome">
            <small>Your Intelligent Guide to My Work</small>
            <h2>Hey there! 👋</h2>
            <p>
              I'm Tushar's AI assistant. Whether you're a recruiter, potential
              client, or curious developer, I'm here to help you explore his
              experience, technical skills, projects, and professional
              capabilities.
            </p>
            {groups.map(([label, Icon, ids]) => (
              <div key={label}>
                <h3>
                  <Icon size={15} />
                  {label}
                </h3>
                {ids.map((i) => (
                  <button
                    disabled={disabled}
                    key={i}
                    onClick={() => submit(questions[i])}
                  >
                    {questions[i]}
                    <ArrowUp size={15} />
                  </button>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <>
            {turns.map((turn, i) => (
              <Message
                key={turn.time + "-" + i}
                turn={turn}
                previous={turns[i - 1]?.question}
                last={turn === last}
                close={() => dismiss(true)}
                disabled={disabled}
                retry={() => submit(turn.question, true)}
              />
            ))}
            {!busy && (
              <div className="ai-links ai-next">
                {guide(last.question).next.map((q) => (
                  <button disabled={disabled} key={q} onClick={() => submit(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <div className="ai-foot">
        {below && (
          <button
            className="ai-down"
            aria-label="Scroll to bottom"
            onClick={bottom}
          >
            <ArrowDown />
          </button>
        )}
        <div className="sr-only" role="status">
          {busy
            ? "Generating reply"
            : last
              ? "Reply finished. Read it in the conversation."
              : ""}
        </div>
        <div className="ai-compose">
          <textarea
            ref={field}
            rows={1}
            maxLength={limits.input}
            value={draft}
            aria-label="Question for Ask Tushar AI"
            placeholder="Ask about Tushar’s work…"
            onChange={(e) => write(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                if (!disabled) submit(draft);
              }
            }}
          />
          {draft && (
            <button
              aria-label="Clear input"
              onClick={() => {
                write("");
                field.current?.focus();
              }}
            >
              <X />
            </button>
          )}
          <button
            className="ai-send"
            aria-label={busy ? "Stop generation" : "Send message"}
            disabled={!busy && (!draft.trim() || wait)}
            onClick={() => (busy ? stop() : submit(draft))}
          >
            {busy ? <Square fill="currentColor" /> : <ArrowUp />}
          </button>
        </div>
        <div className="ai-info">
          <span>
            {reason
              ? "Local FAQ · Live chats send history to Google Gemini"
              : wait
                ? "Please wait a moment"
                : "Live messages and history go to Google Gemini."}
          </span>
          <span>{draft.length}/1000</span>
        </div>
        <p>
          AI-generated responses are based on Tushar's portfolio information and
          may occasionally be inaccurate.
        </p>
      </div>
    </dialog>
  );
}
