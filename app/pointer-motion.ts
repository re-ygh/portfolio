import { useEffect } from "react";

const radius = 142;
const selector = [
  "button:not(.rope-handle,.gallery-expand,.ticker-toggle)",
  "a.btn",
  ".lang-btn",
  ".nav-links a",
  ".project-links a",
  ".skill-card",
  ".skill-card div span",
  ".project-info .tags span",
  ".hero-art .glass-sphere",
  ".hero-art .floating-chip",
].join(", ");

function reset(control: HTMLElement) {
  if (!control.classList.contains("magnetic-active")) return;
  control.style.removeProperty("--mag-x");
  control.style.removeProperty("--mag-y");
  control.classList.remove("magnetic-active");
}

function attach(root: HTMLElement) {
  const glow = root.querySelector<HTMLElement>(".pointer-glow")!;
  const wrap = root.querySelector<HTMLElement>(".availability-wrap")!;
  const bird = root.querySelector<HTMLElement>(".availability-bird-flight")!;
  const nearby = new Set<HTMLElement>();
  let birdNearby = false;
  let frame = 0,
    x = 0,
    y = 0;

  function stopHunt() {
    wrap.classList.remove("bird-hunt");
    bird.style.removeProperty("translate");
  }

  const visibility = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (el === wrap) {
          birdNearby = entry.isIntersecting;
          if (!birdNearby) stopHunt();
        } else if (entry.isIntersecting && el.isConnected) {
          nearby.add(el);
        } else {
          nearby.delete(el);
          reset(el);
        }
      }
    },
    { rootMargin: "235px" },
  );
  visibility.observe(wrap);

  function observe(node: Node, added: boolean) {
    if (!(node instanceof HTMLElement) || node.closest("dialog")) return;
    function register(el: HTMLElement) {
      if (added) {
        if (el.closest("dialog")) return;
        el.classList.add("magnetic-control");
        visibility.observe(el);
      } else {
        visibility.unobserve(el);
        nearby.delete(el);
        reset(el);
      }
    }
    if (node.matches(selector)) register(node);
    node.querySelectorAll<HTMLElement>(selector).forEach(register);
  }
  observe(root, true);
  const changes = new MutationObserver((records) => {
    for (const record of records) {
      record.removedNodes.forEach((node) => observe(node, false));
      record.addedNodes.forEach((node) => observe(node, true));
    }
  });
  changes.observe(root, { childList: true, subtree: true });

  function update() {
    frame = 0;
    // Complete all geometry reads before writing any transforms.
    const bounds = birdNearby ? wrap.getBoundingClientRect() : null;
    const targets = [];
    for (const el of nearby) {
      if (el.classList.contains("chip-in-flight")) continue;
      const rect = el.getBoundingClientRect();
      targets.push({ el, dx: x - rect.left - rect.width / 2, dy: y - rect.top - rect.height / 2 });
    }

    glow.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    if (bounds) {
      const dx = x - bounds.left - bounds.width / 2;
      const dy = y - bounds.top - bounds.height / 2;
      const distance = Math.hypot(dx, dy);
      if (distance < 190) {
        const ux = distance > 1 ? dx / distance : 1;
        const uy = distance > 1 ? dy / distance : 0;
        bird.style.translate = `${dx - ux * 31}px ${dy - uy * 25}px`;
        bird.style.setProperty("--bird-angle", Math.atan2(dy, dx) + "rad");
        wrap.classList.add("bird-hunt");
      } else if (distance > 235 && wrap.classList.contains("bird-hunt")) stopHunt();
    }
    for (const { el, dx, dy } of targets) {
      const distance = Math.hypot(dx, dy);
      if (distance >= radius) {
        reset(el);
        continue;
      }
      const pull = Math.min(8.5, distance * 0.14 * (1 - distance / radius) ** 1.55);
      const ratio = distance ? pull / distance : 0;
      el.classList.add("magnetic-active");
      el.style.setProperty("--mag-x", (dx * ratio).toFixed(2) + "px");
      el.style.setProperty("--mag-y", (dy * ratio).toFixed(2) + "px");
    }
  }
  function leave() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    stopHunt();
    nearby.forEach(reset);
  }
  function move(e: PointerEvent) {
    if (e.pointerType === "touch") return;
    if (!(e.target instanceof Element) || !root.contains(e.target) || e.target.closest("dialog")) {
      leave();
      return;
    }
    x = e.clientX;
    y = e.clientY;
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("blur", leave);
  document.addEventListener("mouseleave", leave);
  return () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("blur", leave);
    document.removeEventListener("mouseleave", leave);
    visibility.disconnect();
    changes.disconnect();
    leave();
    glow.style.removeProperty("transform");
    root.querySelectorAll(".magnetic-control").forEach((el) => el.classList.remove("magnetic-control"));
  };
}

export function usePointerMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".site");
    if (!root) return;
    const media = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let detach: (() => void) | undefined;
    const sync = () => {
      detach?.();
      detach = media.matches ? attach(root) : undefined;
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      detach?.();
    };
  }, []);
}
