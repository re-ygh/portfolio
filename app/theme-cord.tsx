import { ClientButton } from "./client-button";
import {
  useRef,
  useState,
  useEffect,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";
export type Theme = "dark" | "light";
export function ThemeCord({
  rtl,
  theme,
  setTheme,
}: {
  rtl: boolean;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}) {
  const [ropePull, setRopePull] = useState(0);
  const [ropeOffset, setRopeOffset] = useState(0);
  const [ropeDragging, setRopeDragging] = useState(false);
  const ropeStart = useRef({ x: 0, y: 0, pull: 0 });
  const ropeDraggingRef = useRef(false);
  const ropeTriggered = useRef(false);
  const ropeSpringFrame = useRef<number | null>(null);
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(nextTheme);
      return;
    }
    const handle = document.querySelector<HTMLElement>(".rope-handle");
    const bounds = handle?.getBoundingClientRect();
    const originX = bounds ? bounds.left + bounds.width / 2 : window.innerWidth - 38;
    const originY = bounds ? bounds.top + bounds.height / 2 : 110;
    document.documentElement.style.setProperty("--theme-origin-x", originX + "px");
    document.documentElement.style.setProperty("--theme-origin-y", originY + "px");
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => { finished: Promise<void> };
    };
    if (typeof transitionDocument.startViewTransition === "function") {
      const transition = transitionDocument.startViewTransition(() => flushSync(() => setTheme(nextTheme)));
      void transition.finished.catch(() => undefined);
    } else setTheme(nextTheme);
  };
  const onRopePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    if (ropeSpringFrame.current !== null) {
      cancelAnimationFrame(ropeSpringFrame.current);
      ropeSpringFrame.current = null;
    }
    ropeDraggingRef.current = true;
    ropeTriggered.current = false;
    setRopeDragging(true);
    ropeStart.current = { x: event.clientX, y: event.clientY, pull: ropePull };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onRopePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!ropeDraggingRef.current || !event.isPrimary) return;
    const pull = Math.max(0, Math.min(150, ropeStart.current.pull + event.clientY - ropeStart.current.y));
    const offset = Math.max(-38, Math.min(38, (event.clientX - ropeStart.current.x) * 0.58));
    setRopePull(pull);
    setRopeOffset(offset);
    if (pull >= 78 && !ropeTriggered.current) {
      ropeTriggered.current = true;
      toggleTheme();
    }
  };
  const finishRopeDrag = () => {
    if (!ropeDraggingRef.current) return;
    ropeDraggingRef.current = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || (!ropeOffset && !ropePull)) {
      setRopePull(0);
      setRopeOffset(0);
      setRopeDragging(false);
      return;
    }
    let pull = ropePull,
      offset = ropeOffset,
      pullVelocity = 0,
      offsetVelocity = 0,
      last = performance.now();
    const springHome = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      pullVelocity += (-118 * pull - 17 * pullVelocity) * dt;
      pull += pullVelocity * dt;
      offsetVelocity += (-150 * offset - 19 * offsetVelocity) * dt;
      offset += offsetVelocity * dt;
      if (
        Math.abs(pull) < 0.45 &&
        Math.abs(pullVelocity) < 0.9 &&
        Math.abs(offset) < 0.45 &&
        Math.abs(offsetVelocity) < 0.9
      ) {
        setRopePull(0);
        setRopeOffset(0);
        setRopeDragging(false);
        ropeSpringFrame.current = null;
        return;
      }
      setRopePull(Math.max(0, pull));
      setRopeOffset(offset);
      ropeSpringFrame.current = requestAnimationFrame(springHome);
    };
    ropeSpringFrame.current = requestAnimationFrame(springHome);
  };
  const onRopeClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    const distance = Math.hypot(event.clientX - ropeStart.current.x, event.clientY - ropeStart.current.y);
    if (event.detail === 0 || (!ropeTriggered.current && distance < 8)) toggleTheme();
  };
  useEffect(
    () => () => {
      if (ropeSpringFrame.current !== null) cancelAnimationFrame(ropeSpringFrame.current);
    },
    [],
  );

  return (
    <div className={"rope-control" + (ropeDragging ? " dragging" : "")}>
      <svg className="rope-svg" viewBox="0 0 100 270" aria-hidden="true">
        <defs>
          <linearGradient id="rope-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#76634d" />
            <stop offset=".48" stopColor="#f4d9a8" />
            <stop offset="1" stopColor="#9b7950" />
          </linearGradient>
        </defs>
        <path
          d={
            "M50 3 C50 25 " +
            (50 + ropeOffset * 0.06) +
            " 45 " +
            (50 + ropeOffset * 0.18) +
            " 65 C" +
            (50 + ropeOffset * 0.32) +
            " " +
            (78 + ropePull * 0.2) +
            " " +
            (50 + ropeOffset * 0.78) +
            " " +
            (92 + ropePull * 0.72) +
            " " +
            (50 + ropeOffset) +
            " " +
            (105 + ropePull)
          }
          fill="none"
          stroke="rgba(0,0,0,.42)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={
            "M50 3 C50 25 " +
            (50 + ropeOffset * 0.06) +
            " 45 " +
            (50 + ropeOffset * 0.18) +
            " 65 C" +
            (50 + ropeOffset * 0.32) +
            " " +
            (78 + ropePull * 0.2) +
            " " +
            (50 + ropeOffset * 0.78) +
            " " +
            (92 + ropePull * 0.72) +
            " " +
            (50 + ropeOffset) +
            " " +
            (105 + ropePull)
          }
          fill="none"
          stroke="url(#rope-metal)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="50" cy="3" r="4" fill="#b79b72" stroke="#f4d9a8" strokeWidth="1" />
        <circle cx={50 + ropeOffset} cy={105 + ropePull} r="3.5" fill="#f5d7a6" />
      </svg>
      <ClientButton
        className="rope-handle"
        style={{ top: 105 + ropePull + "px", left: "calc(50% + " + ropeOffset + "px)" }}
        onPointerDown={onRopePointerDown}
        onPointerMove={onRopePointerMove}
        onPointerUp={finishRopeDrag}
        onPointerCancel={finishRopeDrag}
        onLostPointerCapture={finishRopeDrag}
        onClick={onRopeClick}
        aria-label={
          rtl
            ? theme === "dark"
              ? "تغییر به حالت روشن با کلیک یا کشیدن"
              : "تغییر به حالت تیره با کلیک یا کشیدن"
            : theme === "dark"
              ? "Click or pull down to switch to light mode"
              : "Click or pull down to switch to dark mode"
        }
        title={
          rtl
            ? theme === "dark"
              ? "برای حالت روشن بکش"
              : "برای حالت تیره بکش"
            : theme === "dark"
              ? "Pull for Light Mode"
              : "Pull for Dark Mode"
        }
      >
        <span className="rope-handle-core" key={theme}>
          {theme === "dark" ? <Sun size={15} strokeWidth={1.8} /> : <Moon size={15} strokeWidth={1.8} />}
        </span>
      </ClientButton>
      <span className="rope-label" aria-hidden="true">
        {rtl
          ? theme === "dark"
            ? "برای حالت روشن بکش"
            : "برای حالت تیره بکش"
          : theme === "dark"
            ? "PULL FOR LIGHT"
            : "PULL FOR DARK"}
      </span>
    </div>
  );
}
