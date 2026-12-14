import { useEffect } from "react";

const entrances = [
  ".ticker",
  ".section-heading",
  ".about-grid p",
  ".about-visual",
  ".experience-card",
  ".filters",
  ".project-card",
  ".academic-heading",
  ".academic-card",
  ".skill-card",
  ".education-card",
  ".contact-panel",
  ".footer",
].join(", ");

export function useScrollMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Map<Element, Animation>();
    const seen = new Set<string>();
    const targets = new Map<Element, string>();
    const reveal = new IntersectionObserver((entries) => {
      let ordinal = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        const id = targets.get(target);
        if (!id || seen.has(id)) continue;
        seen.add(id);
        if (preference.matches || target.matches(":focus-within")) continue;

        const card = target.matches("article,.about-visual,.contact-panel");
        const delay = Math.min(ordinal++, 3) * 70;
        const animation = target.animate(
          [
            { opacity: 0, transform: card ? "translateY(24px) scale(.982)" : "translateY(16px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: card ? 820 : 700, delay, easing: "cubic-bezier(.19,.75,.26,1)", fill: "backwards" },
        );
        running.set(target, animation);
        animation.onfinish = () => running.delete(target);
      }
    });

    // React may replace translated or filtered cards. Remember their identity across remounts.
    function refresh() {
      const current = new Set(document.querySelectorAll(entrances));
      for (const el of targets.keys()) {
        if (current.has(el)) continue;
        reveal.unobserve(el);
        targets.delete(el);
        running.get(el)?.cancel();
        running.delete(el);
      }
      current.forEach((el) => {
        if (targets.has(el)) return;
        const key =
          el.getAttribute("data-project") ??
          [
            el.closest("section")?.id,
            el.classList[0] || el.tagName,
            el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0,
          ].join(":");
        targets.set(el, key);
        if (!seen.has(key)) reveal.observe(el);
      });
    }
    refresh();
    const changes = new MutationObserver(refresh);
    for (const group of document.querySelectorAll(".project-grid,.experience-grid,.skill-grid,.about-grid")) {
      changes.observe(group, { childList: true });
    }
    function finish(event?: Event) {
      for (const [element, animation] of running) {
        if (event?.type === "focusin" && event.target instanceof Node && !element.contains(event.target))
          continue;
        animation.finish();
      }
    }
    document.addEventListener("focusin", finish);
    preference.addEventListener("change", finish);

    const pause = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle("motion-paused", !entry.isIntersecting);
      },
      { rootMargin: "120px" },
    );
    const loops = document.querySelectorAll(".hero,.ticker,.ambient i");
    const syncTab = () => document.querySelector(".site")?.classList.toggle("motion-paused", document.hidden);
    document.addEventListener("visibilitychange", syncTab);
    syncTab();
    loops.forEach((el) => pause.observe(el));
    return () => {
      changes.disconnect();
      reveal.disconnect();
      pause.disconnect();
      document.removeEventListener("visibilitychange", syncTab);
      document.querySelector(".site")?.classList.remove("motion-paused");
      loops.forEach((el) => el.classList.remove("motion-paused"));
      running.forEach((animation) => animation.cancel());
      document.removeEventListener("focusin", finish);
      preference.removeEventListener("change", finish);
    };
  }, []);
}
