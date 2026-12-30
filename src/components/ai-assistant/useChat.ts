import { useState, useRef, useEffect } from "react";
import { limits, configured } from "@/config/gemini.config";
import { read, save } from "./storage";
import { guide } from "./guide";
import { generate, issue, type Turn } from "./service";
function restore(): Turn[] {
  try {
    const items = JSON.parse(read("turns") || "[]");
    if (!Array.isArray(items)) return [];
    return items
      .slice(-limits.turns)
      .filter(
        (t) =>
          typeof t?.question === "string" &&
          typeof t.answer === "string" &&
          Number.isFinite(t.time) &&
          ["live", "pending", "error", "stopped", "faq"].includes(t.state),
      )
      .map((t) =>
        t.state === "pending"
          ? { ...t, state: "stopped", notice: "Generation interrupted." }
          : t,
      );
  } catch {
    return [];
  }
}
export function useChat() {
  const [turns, set] = useState(restore),
    [online, network] = useState(navigator.onLine),
    [wait, cooling] = useState(false);
  const current = useRef<AbortController | null>(null),
    count = useRef(Number(read("count")) || 0),
    last = useRef(Number(read("last")) || 0);
  const busy = !!current.current;
  useEffect(() => {
    const update = () => network(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      current.current?.abort();
    };
  }, []);
  useEffect(() => {
    const delay = last.current + limits.cooldown - Date.now();
    if (delay > 0) {
      cooling(true);
      const id = setTimeout(() => cooling(false), delay);
      return () => clearTimeout(id);
    }
    cooling(false);
  }, [turns.length, busy]);
  useEffect(() => {
    if (busy) {
      const id = setTimeout(() => save("turns", JSON.stringify(turns)), 180);
      return () => clearTimeout(id);
    }
    save("turns", JSON.stringify(turns));
  }, [turns, busy]);
  const reason = !configured
    ? "Portfolio FAQ · AI not configured"
    : !online
      ? "Offline · Portfolio FAQ"
      : count.current >= limits.requests
        ? "Session limit · Portfolio FAQ"
        : typeof AbortController === "undefined"
          ? "Portfolio FAQ · Browser limited"
          : "";
  function send(raw: string, again = false) {
    const question = raw.trim();
    if (
      !question ||
      question.length > limits.input ||
      current.current ||
      (!reason && Date.now() - last.current < limits.cooldown)
    )
      return false;
    const history = (again ? turns.slice(0, -1) : turns).slice(
      1 - limits.turns,
    );
    const turn: Turn = {
      question,
      time: Date.now(),
      answer: "",
      state: "pending",
    };
    const show = () => set([...history, { ...turn }]);
    const fallback = () => {
      turn.state = "faq";
      turn.answer = guide(question, history.at(-1)?.question).text;
    };
    if (reason) {
      fallback();
      show();
      return true;
    }
    count.current++;
    save("count", String(count.current));
    last.current = Date.now();
    save("last", String(last.current));
    const controller = new AbortController();
    current.current = controller;
    show();
    save("turns", JSON.stringify([...history, turn]));
    const finish = (notice?: string, stopped = false) => {
      if (current.current !== controller) return;
      current.current = null;
      if (stopped) turn.state = "stopped";
      else if (notice && !turn.answer.trim()) fallback();
      else turn.state = notice ? "error" : "live";
      turn.notice = notice;
      show();
    };
    const timer = setTimeout(() => {
      controller.abort();
      finish("The live reply timed out.");
    }, limits.timeout);
    generate([...history, turn], controller.signal, (text) => {
      if (!controller.signal.aborted) {
        turn.answer += text;
        show();
      }
    })
      .then(
        () => finish(),
        (e) => finish(issue(e)),
      )
      .finally(() => clearTimeout(timer));
    return true;
  }
  function stop() {
    if (!current.current) return;
    current.current.abort();
    current.current = null;
    set((items) =>
      items.map((t) =>
        t.state === "pending"
          ? { ...t, state: "stopped", notice: "Generation stopped." }
          : t,
      ),
    );
  }
  return {
    turns,
    send,
    stop,
    busy,
    wait: !reason && wait,
    reason,
    clear: () => {
      stop();
      set([]);
      save("turns", "[]");
    },
  };
}
