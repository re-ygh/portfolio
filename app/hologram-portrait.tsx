"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  ink: string;
  luminance: number;
  eyeWeight: number;
  worryX: number;
  worryY: number;
  size: number;
  alpha: number;
  phase: number;
};

const WIDTH = 320;
const HEIGHT = 400;
const IMAGE_SRC = "/images/reza-hologram-front.webp";
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const gaussian = (x: number, y: number, rx: number, ry: number) =>
  Math.exp(-0.5 * ((x * x) / (rx * rx) + (y * y) / (ry * ry)));

function inkFor(x: number, luminance: number) {
  const intensity = Math.pow(luminance / 255, 0.72);
  const mix = (x / WIDTH) * 0.76 + intensity * 0.12;
  const boost = 0.78 + intensity * 0.3;
  const channel = (warm: number, cool: number) =>
    Math.min(255, Math.round(Math.round(warm + (cool - warm) * mix) * boost));
  return "rgb(" + channel(255, 92) + "," + channel(174, 211) + "," + channel(112, 255) + ")";
}

// The expression and iris masks depend on the original position, not on the cursor.
function masks(x: number, y: number) {
  const left = gaussian(x - 127, y - 146, 20, 6);
  const right = gaussian(x - 193, y - 146, 20, 6);
  const mouth = gaussian(x - 143, y - 238, 9, 4) + gaussian(x - 177, y - 238, 9, 4);
  const eye = Math.min(
    Math.hypot((x - 127) / 17, (y - 164) / 11),
    Math.hypot((x - 193) / 17, (y - 164) / 11),
  );
  return {
    eyeWeight: eye < 1 ? (1 - eye * eye) ** 2 : 0,
    worryX: (left - right) * 0.7,
    worryY: (left + right) * 1.1 + mouth * 0.8,
  };
}

export default function HologramPortrait({ rtl }: { rtl: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!stage || !canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sourceCanvas = document.createElement("canvas");
    sourceCanvas.width = WIDTH;
    sourceCanvas.height = HEIGHT;
    const sourceCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
    if (!sourceCtx) return;

    const image = new Image();
    image.decoding = "async";

    let pixels: Uint8ClampedArray | null = null;
    let particles: Particle[] = [];
    let frame = 0;
    let disposed = false;
    const canDraw = () => visible && !document.hidden && !disposed && particles.length > 0;
    let dpr = 1;
    let gravity = 0;
    let gravityTarget = 0;
    const pointer = { x: WIDTH * 0.5, y: HEIGHT * 0.5, active: false, gazeX: 0, gazeY: 0 };
    const themeRoot = stage.closest<HTMLElement>(".site");
    let isLight = themeRoot?.classList.contains("light") ?? false;
    let themeObserver: MutationObserver | null = null;

    const compact = window.matchMedia("(max-width: 650px)");
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      if (canvas.width === Math.round(WIDTH * dpr) && canvas.height === Math.round(HEIGHT * dpr)) return;
      canvas.width = Math.round(WIDTH * dpr);
      canvas.height = Math.round(HEIGHT * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motion.matches && canDraw()) draw(performance.now());
    };

    let pendingPointer: PointerEvent | null = null;
    const readPointer = (event: PointerEvent) => {
      if (canDraw() && !motion.matches) pendingPointer = event;
    };
    const updatePointer = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const localX = (event.clientX - rect.left) / rect.width;
      const localY = (event.clientY - rect.top) / rect.height;

      pointer.x = clamp(localX * WIDTH, 0, WIDTH);
      pointer.y = clamp(localY * HEIGHT, 0, HEIGHT);
      pointer.active = localX >= 0 && localX <= 1 && localY >= 0 && localY <= 1;
      gravityTarget = pointer.active ? 1 : 0;

      // Eyes follow the pointer across the page; the gravity distortion stays local to the portrait.
      pointer.gazeX =
        clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.55), -1, 1) * 5.8;
      pointer.gazeY =
        clamp((event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.55), -1, 1) * 4.2;
    };

    const releasePointer = () => {
      pendingPointer = null;
      pointer.active = false;
      pointer.gazeX = 0;
      pointer.gazeY = 0;
      gravityTarget = 0;
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.pointerType === "pen") releasePointer();
    };

    const onWindowBlur = () => releasePointer();

    const updateTheme = () => {
      const nextLight = themeRoot?.classList.contains("light") ?? false;
      if (nextLight === isLight) return;
      isLight = nextLight;
      if (motion.matches && canDraw()) draw(performance.now());
    };

    const draw = (now: number) => {
      frame = 0;
      if (!canDraw() || !pixels) return;
      const reducedMotion = motion.matches;
      if (pendingPointer) {
        updatePointer(pendingPointer);
        pendingPointer = null;
      }

      if (!reducedMotion) gravity += (gravityTarget - gravity) * 0.105;
      else gravity = 0;

      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      const time = now * 0.001;
      const gazeX = pointer.gazeX;
      const gazeY = pointer.gazeY;
      const faceDistance = Math.hypot(pointer.x - WIDTH * 0.5, pointer.y - HEIGHT * 0.41);
      const worry = gravity > 0.003 ? Math.pow(clamp(1 - faceDistance / 165, 0, 1), 1.25) * gravity : 0;

      ctx.lineWidth = 0.55;
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        let x = particle.x;
        let y = particle.y;
        let attraction = 0;

        if (gravity > 0.003) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const squared = dx * dx + dy * dy;
          const radius = 116;
          if (squared < radius * radius && squared > 0.25) {
            const distance = Math.sqrt(squared);
            const falloff = Math.pow(1 - distance / radius, 2);
            attraction = falloff * gravity;
            const pull = 25 * attraction;
            const twist = 10 * attraction;
            x += (dx / distance) * pull - (dy / distance) * twist;
            y += (dy / distance) * pull + (dx / distance) * twist;
          }
        }

        if (worry > 0.01) {
          x += particle.worryX * worry;
          y += particle.worryY * worry;
        }

        const { eyeWeight } = particle;
        let { luminance, ink } = particle;
        // Only the iris samples move through the source texture.
        if (eyeWeight && (gazeX || gazeY)) {
          const sx = Math.round(clamp(particle.x - gazeX * eyeWeight, 0, WIDTH - 1));
          const sy = Math.round(clamp(particle.y - gazeY * eyeWeight, 0, HEIGHT - 1));
          const offset = (sy * WIDTH + sx) * 4;
          luminance = pixels[offset] * 0.2126 + pixels[offset + 1] * 0.7152 + pixels[offset + 2] * 0.0722;
          ink = inkFor(particle.x, luminance);
        }
        ctx.fillStyle = isLight ? "#0e0f11" : ink;

        if (attraction > 0.12 && i % 8 === 0) {
          ctx.strokeStyle = ctx.fillStyle;
          ctx.globalAlpha = 0.18 * attraction;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(x, y);
          ctx.stroke();
        }

        const shimmer = reducedMotion ? 1 : 0.92 + Math.sin(time * 2.15 + particle.phase) * 0.08;
        const size = particle.size * shimmer * (1 + attraction * 0.24);
        const alpha = Math.min(1, particle.alpha * shimmer * (eyeWeight > 0.08 ? 1 : 0.96));

        // Soft halo plus a square core: bright, readable pixels rather than a blurred photo.
        if (i % 3 === 0) {
          ctx.globalAlpha = alpha * (isLight ? 0.12 : 0.2);
          ctx.fillRect(x - size * 1.35, y - size * 1.35, size * 2.7, size * 2.7);
        }
        ctx.globalAlpha = alpha;
        ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);

        if (luminance > 175 && particle.size > 1.4 && i % 5 === 0) {
          ctx.fillStyle = isLight ? "#0e0f11" : "#ffe1be";
          ctx.globalAlpha = alpha * 0.58;
          ctx.fillRect(x - size * 0.58, y - size * 0.58, size * 1.16, size * 1.16);
        }
      }

      ctx.globalAlpha = 1;
      // Faint scanlines keep the projection feeling digital without obscuring the portrait.
      if (!reducedMotion) {
        ctx.fillStyle = isLight ? "rgba(0,0,0,0.025)" : "rgba(255,190,135,0.025)";
        for (let y = 3; y < HEIGHT; y += 8) ctx.fillRect(0, y, WIDTH, 0.45);
      }

      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };

    // Loading, visibility and motion changes must never start competing draw loops.
    const sync = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (!canDraw() || motion.matches) {
        releasePointer();
        gravity = 0;
      }
      if (canDraw()) draw(performance.now());
    };

    const buildParticles = () => {
      if (disposed) return;
      sourceCtx.drawImage(image, 0, 0, WIDTH, HEIGHT);
      pixels = sourceCtx.getImageData(0, 0, WIDTH, HEIGHT).data;
      const step = compact.matches ? 2.65 : 2.45;
      const next: Particle[] = [];

      for (let y = 1; y < HEIGHT - 1; y += step) {
        for (let x = 1; x < WIDTH - 1; x += step) {
          const index = (Math.round(y) * WIDTH + Math.round(x)) * 4;
          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const luminance = r * 0.2126 + g * 0.7152 + b * 0.0722;
          if (luminance < 23 && Math.max(r, g, b) < 47) continue;

          next.push({
            x,
            y,
            ...masks(x, y),
            ink: inkFor(x, luminance),
            luminance,
            size: 0.95 + Math.pow(luminance / 255, 0.72) * 1.35,
            alpha: Math.min(1, 0.78 + Math.pow(luminance / 255, 0.72) * 0.22),
            phase: (((x * 17 + y * 31) % 97) / 97) * Math.PI * 2,
          });
        }
      }

      particles = next;
      sync();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      preload.disconnect();
      image.src = IMAGE_SRC;
    }, { rootMargin: "240px" });
    observer.observe(stage);
    preload.observe(stage);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    image.onload = () => {
      buildParticles();
      compact.addEventListener("change", buildParticles);
    };
    image.onerror = () => {
      canvas.style.background = 'center / contain no-repeat url("/images/reza-hologram.webp")';
    };
    window.addEventListener("pointermove", readPointer, { passive: true });
    window.addEventListener("pointerdown", readPointer, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", releasePointer);
    document.addEventListener("mouseleave", releasePointer);
    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("resize", resize, { passive: true });

    if (themeRoot) {
      themeObserver = new MutationObserver(updateTheme);
      themeObserver.observe(themeRoot, { attributes: true, attributeFilter: ["class"] });
    }
    updateTheme();
    resize();

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      preload.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      canvas.style.background = "";
      compact.removeEventListener("change", buildParticles);
      image.onload = null;
      image.onerror = null;
      window.removeEventListener("pointermove", readPointer);
      window.removeEventListener("pointerdown", readPointer);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", releasePointer);
      document.removeEventListener("mouseleave", releasePointer);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("resize", resize);
      themeObserver?.disconnect();
    };
  }, []);

  return (
    <div ref={stageRef} className="hologram-stage">
      <canvas
        ref={canvasRef}
        className="hologram-canvas"
        width={WIDTH}
        height={HEIGHT}
        role="img"
        aria-label={rtl ? "پرترهٔ هولوگرامی رضا یعقوبی" : "Holographic portrait of Reza Yaghoubi"}
      />
    </div>
  );
}
