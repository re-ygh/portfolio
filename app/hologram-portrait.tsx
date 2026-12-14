"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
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

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(WIDTH * dpr);
      canvas.height = Math.round(HEIGHT * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motion.matches && canDraw()) draw(performance.now());
    };

    const readPointer = (event: PointerEvent) => {
      if (!canDraw() || motion.matches) return;
      const rect = stage.getBoundingClientRect();
      const localX = (event.clientX - rect.left) / rect.width;
      const localY = (event.clientY - rect.top) / rect.height;

      pointer.x = clamp(localX * WIDTH, 0, WIDTH);
      pointer.y = clamp(localY * HEIGHT, 0, HEIGHT);
      pointer.active = localX >= 0 && localX <= 1 && localY >= 0 && localY <= 1;
      gravityTarget = pointer.active ? 1 : 0;

      // Eyes follow the pointer across the page; the gravity distortion stays local to the portrait.
      pointer.gazeX = clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.55), -1, 1) * 5.8;
      pointer.gazeY = clamp((event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.55), -1, 1) * 4.2;
    };

    const releasePointer = () => {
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
          const distance = Math.hypot(dx, dy);
          const radius = 116;
          if (distance < radius && distance > 0.5) {
            const falloff = Math.pow(1 - distance / radius, 2);
            attraction = falloff * gravity;
            const pull = 25 * attraction;
            const twist = 10 * attraction;
            x += (dx / distance) * pull - (dy / distance) * twist;
            y += (dy / distance) * pull + (dx / distance) * twist;
          }
        }

        // A tiny brow and mouth-corner deformation adds a worried reaction near the face.
        if (worry > 0.01) {
          const leftBrow = gaussian(particle.x - 127, particle.y - 146, 20, 6);
          const rightBrow = gaussian(particle.x - 193, particle.y - 146, 20, 6);
          const leftMouth = gaussian(particle.x - 143, particle.y - 238, 9, 4);
          const rightMouth = gaussian(particle.x - 177, particle.y - 238, 9, 4);
          x += (leftBrow - rightBrow) * worry * 0.7;
          y += (leftBrow + rightBrow) * worry * 1.1;
          y += (leftMouth + rightMouth) * worry * 0.8;
        }

        // Move the iris/pupil texture inside each eye so the gaze follows the pointer.
        let eyeWeight = 0;
        const eyeLeft = Math.hypot((particle.x - 127) / 17, (particle.y - 164) / 11);
        const eyeRight = Math.hypot((particle.x - 193) / 17, (particle.y - 164) / 11);
        if (eyeLeft < 1) eyeWeight = Math.max(eyeWeight, Math.pow(1 - eyeLeft * eyeLeft, 2));
        if (eyeRight < 1) eyeWeight = Math.max(eyeWeight, Math.pow(1 - eyeRight * eyeRight, 2));

        const sampleX = Math.round(clamp(particle.x - gazeX * eyeWeight, 0, WIDTH - 1));
        const sampleY = Math.round(clamp(particle.y - gazeY * eyeWeight, 0, HEIGHT - 1));
        const pixelIndex = (sampleY * WIDTH + sampleX) * 4;
        const sourceR = pixels[pixelIndex];
        const sourceG = pixels[pixelIndex + 1];
        const sourceB = pixels[pixelIndex + 2];
        const luminance = sourceR * 0.2126 + sourceG * 0.7152 + sourceB * 0.0722;
        const intensity = clamp(Math.pow(luminance / 255, 0.72), 0, 1);
        const horizontalMix = clamp((particle.x / WIDTH) * 0.76 + intensity * 0.12, 0, 1);

        // Retain the original point-cloud silhouette and strengthen only its pixel ink.
        const warm = [255, 174, 112];
        const cool = [92, 211, 255];
        const colorR = isLight ? 14 : Math.round(warm[0] + (cool[0] - warm[0]) * horizontalMix);
        const colorG = isLight ? 15 : Math.round(warm[1] + (cool[1] - warm[1]) * horizontalMix);
        const colorB = isLight ? 17 : Math.round(warm[2] + (cool[2] - warm[2]) * horizontalMix);
        const colorBoost = isLight ? 1 : 0.78 + intensity * 0.3;
        const r = Math.min(255, Math.round(colorR * colorBoost));
        const g = Math.min(255, Math.round(colorG * colorBoost));
        const b = Math.min(255, Math.round(colorB * colorBoost));

        if (attraction > 0.12 && i % 8 === 0) {
          ctx.strokeStyle = "rgba(" + r + "," + g + "," + b + "," + (0.18 * attraction) + ")";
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
          ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + (alpha * (isLight ? 0.12 : 0.2)) + ")";
          ctx.fillRect(x - size * 1.35, y - size * 1.35, size * 2.7, size * 2.7);
        }
        ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
        ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);

        if (luminance > 175 && particle.size > 1.4 && i % 5 === 0) {
          ctx.fillStyle = "rgba(" + (isLight ? 14 : 255) + "," + (isLight ? 15 : 225) + "," + (isLight ? 17 : 190) + "," + (alpha * 0.58) + ")";
          ctx.fillRect(x - size * 0.58, y - size * 0.58, size * 1.16, size * 1.16);
        }
      }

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
      const step = window.matchMedia("(max-width: 650px)").matches ? 2.65 : 2.45;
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
            r,
            g,
            b,
            size: 0.95 + (Math.pow(luminance / 255, 0.72) * 1.35),
            alpha: Math.min(1, 0.78 + (Math.pow(luminance / 255, 0.72) * 0.22)),
            phase: ((x * 17 + y * 31) % 97) / 97 * Math.PI * 2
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
    observer.observe(stage);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    image.onload = buildParticles;
    image.onerror = () => {
      canvas.style.background = 'center / contain no-repeat url("/images/reza-hologram.webp")';
    };
    image.src = IMAGE_SRC;
    window.addEventListener("pointermove", readPointer, { passive: true });
    window.addEventListener("pointerdown", readPointer, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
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
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      canvas.style.background = "";
      image.onload = null;
      image.onerror = null;
      window.removeEventListener("pointermove", readPointer);
      window.removeEventListener("pointerdown", readPointer);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("resize", resize);
      themeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="hologram-stage"
      aria-label={rtl ? "هولوگرام نقطه‌ای تعاملی رضا" : "Interactive particle hologram portrait of Reza"}
    >
      <canvas
        ref={canvasRef}
        className="hologram-canvas"
        width={WIDTH}
        height={HEIGHT}
        role="img"
        aria-label={rtl ? "پرتره نقطه‌ای با چشم‌های دنبال‌کننده موس و میدان گرانشی موضعی" : "Pixel particle portrait with cursor-tracking eyes and localized gravity"}
      />
    </div>
  );
}
