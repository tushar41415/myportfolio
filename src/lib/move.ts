export function move(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget,
    b = el.getBoundingClientRect();
  el.style.setProperty("--x", String((e.clientX - b.left) / b.width - 0.5));
  el.style.setProperty("--y", String((e.clientY - b.top) / b.height - 0.5));
}
