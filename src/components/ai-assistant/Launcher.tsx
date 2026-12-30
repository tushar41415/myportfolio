import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { X, Sparkles } from "lucide-react";
import { read, save } from "./storage";
import "./launcher.css";
const Window = lazy(() => import("./Window"));
export default function Launcher() {
  const [mode, set] = useState<"new" | "open" | "min" | "closed">("new"),
    [tip, hint] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (read("intro") || mode !== "new") return;
    const id = setTimeout(() => {
      save("intro", "1");
      hint(true);
    }, 3500);
    const hide = setTimeout(() => hint(false), 13000);
    return () => {
      clearTimeout(id);
      clearTimeout(hide);
    };
  }, [mode]);
  useEffect(() => {
    const sync = () =>
      document.body.classList.toggle("ai-hidden", document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  function open() {
    save("intro", "1");
    hint(false);
    set("open");
  }
  return (
    <>
      <div className="ai-launch" hidden={mode === "open"}>
        {tip && (
          <div className="ai-tip" role="tooltip" id="ai-tip">
            <button onClick={open}>
              Curious about my work? Ask my AI assistant.
            </button>
            <button
              aria-label="Dismiss introduction"
              onClick={() => hint(false)}
            >
              <X size={17} />
            </button>
          </div>
        )}
        <button
          ref={button}
          className="ai-orb"
          title="Ask Tushar AI"
          aria-label="Open Ask Tushar AI"
          aria-haspopup="dialog"
          aria-describedby={tip ? "ai-tip" : undefined}
          onClick={open}
        >
          <Sparkles size={24} />
          <i />
        </button>
      </div>
      {mode !== "new" && (
        <Suspense
          fallback={
            <button className="ai-launch" onClick={() => set("min")}>
              Loading assistant…
            </button>
          }
        >
          <Window
            open={mode === "open"}
            hide={(min) => {
              set(min ? "min" : "closed");
              requestAnimationFrame(() =>
                button.current?.focus({ preventScroll: true }),
              );
            }}
          />
        </Suspense>
      )}
    </>
  );
}
