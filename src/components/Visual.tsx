import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
const Core = lazy(() => import("./Core"));
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Visual() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, set] = useState(false),
    [play, playing] = useState(false);
  useEffect(() => {
    const media = matchMedia(
      "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
    );
    const check = () =>
      set(
        media.matches &&
          navigator.hardwareConcurrency >= 4 &&
          ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ??
            8) > 2 &&
          !!window.WebGL2RenderingContext,
      );
    let visible = false;
    const sync = () => playing(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(ref.current);
    check();
    media.addEventListener("change", check);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", check);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <div className="visual" ref={ref} aria-hidden="true">
      <div className="orbit" />
      <div className="orbit second" />
      <img alt="" src="/core.webp" width="800" height="800" />
      {enabled && (
        <Boundary>
          <Suspense fallback={null}>
            <Core play={play} />
          </Suspense>
        </Boundary>
      )}
      <b className="pin one">API</b>
      <b className="pin two">UI</b>
      <b className="pin three">DB</b>
    </div>
  );
}
