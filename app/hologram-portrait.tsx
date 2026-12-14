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

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    let dpr = 1;
    let gravity = 0;
    let gravityTarget = 0;
    const pointer = { x: WIDTH * 0.78, y: HEIGHT * 0.36, active: false };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(WIDTH * dpr);
      canvas.height = Math.round(HEIGHT * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion && particles.length) draw(performance.now());
    };

    const readPointer = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      pointer.x = clamp(((event.clientX - rect.left) / rect.width) * WIDTH, 0, WIDTH);
      pointer.y = clamp(((event.clientY - rect.top) / rect.height) * HEIGHT, 0, HEIGHT);
      pointer.active = true;
      gravityTarget = 1;
    };

    const releasePointer = () => {
      pointer.active = false;
      gravityTarget = 0;
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.pointerType === "pen") releasePointer();
    };

    const draw = (now: number) => {
      if (disposed || !pixels) return;

      if (!reducedMotion) gravity += (gravityTarget - gravity) * 0.105;
      else gravity = 0;

      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      const time = now * 0.001;
      const gazeX = gravity > 0.003 ? clamp((pointer.x - WIDTH * 0.5) / (WIDTH * 0.46), -1, 1) * 3.6 * gravity : 0;
      const gazeY = gravity > 0.003 ? clamp((pointer.y - HEIGHT * 0.39) / (HEIGHT * 0.48), -1, 1) * 2.2 * gravity : 0;
      const faceDistance = Math.hypot(pointer.x - WIDTH * 0.5, pointer.y - HEIGHT * 0.39);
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
          const leftBrow = gaussian(particle.x - 137, particle.y - 111, 19, 5.5);
          const rightBrow = gaussian(particle.x - 191, particle.y - 110, 19, 5.5);
          x += (leftBrow - rightBrow) * worry * 1.45;
          y += (leftBrow + rightBrow) * worry * 1.55;
          y += gaussian(particle.x - 160, particle.y - 176, 19, 5) * worry * 0.65;
        }

        // Move the iris/pupil texture inside each eye so the gaze follows the pointer.
        let eyeWeight = 0;
        const eyeLeft = Math.hypot((particle.x - 140) / 13, (particle.y - 126) / 9);
        const eyeRight = Math.hypot((particle.x - 190) / 13, (particle.y - 125) / 9);
        if (eyeLeft < 1) eyeWeight = Math.max(eyeWeight, Math.pow(1 - eyeLeft * eyeLeft, 2));
        if (eyeRight < 1) eyeWeight = Math.max(eyeWeight, Math.pow(1 - eyeRight * eyeRight, 2));

        const sampleX = Math.round(clamp(particle.x - gazeX * eyeWeight, 0, WIDTH - 1));
        const sampleY = Math.round(clamp(particle.y - gazeY * eyeWeight, 0, HEIGHT - 1));
        const pixelIndex = (sampleY * WIDTH + sampleX) * 4;
        const r = pixels[pixelIndex];
        const g = pixels[pixelIndex + 1];
        const b = pixels[pixelIndex + 2];
        const luminance = r * 0.2126 + g * 0.7152 + b * 0.0722;

        if (attraction > 0.12 && i % 8 === 0) {
          ctx.strokeStyle = `rgba(${particle.r},${particle.g},${particle.b},${0.12 * attraction})`;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(x, y);
          ctx.stroke();
        }

        const shimmer = reducedMotion ? 1 : 0.92 + Math.sin(time * 2.15 + particle.phase) * 0.08;
        const size = particle.size * shimmer * (1 + attraction * 0.2);
        const alpha = luminance < 34
          ? (eyeWeight > 0.08 ? 0.98 : 0.56)
          : Math.min(0.99, particle.alpha * shimmer);

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);

        if (luminance > 190 && particle.size > 1.25 && i % 5 === 0) {
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha * 0.3})`;
          ctx.fillRect(x - size, y - size, size * 2, size * 2);
        }
      }

      // Faint scanlines keep the projection feeling digital without obscuring the portrait.
      if (!reducedMotion) {
        ctx.fillStyle = "rgba(255,190,135,0.025)";
        for (let y = 3; y < HEIGHT; y += 8) ctx.fillRect(0, y, WIDTH, 0.45);
      }

      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };

    const buildParticles = () => {
      if (disposed) return;
      sourceCtx.drawImage(image, 0, 0, WIDTH, HEIGHT);
      const imageData = sourceCtx.getImageData(0, 0, WIDTH, HEIGHT);
      const data = imageData.data;
      // Gamma-lift the portrait before sampling: this reveals hair, eyes and facial detail
      // that was too dark in the source while preserving the warm/cool hologram palette.
      const lift = (channel: number) => Math.round(255 * Math.pow(channel / 255, 0.76));
      for (let i = 0; i < data.length; i += 4) {
        const originalR = data[i];
        const originalG = data[i + 1];
        const originalB = data[i + 2];
        const originalLuma = originalR * 0.2126 + originalG * 0.7152 + originalB * 0.0722;
        if (originalLuma < 17 && Math.max(originalR, originalG, originalB) < 38) continue;
        data[i] = Math.min(255, lift(originalR) * 1.06);
        data[i + 1] = Math.min(255, lift(originalG) * 1.035);
        data[i + 2] = Math.min(255, lift(originalB) * 1.08);
      }
      sourceCtx.putImageData(imageData, 0, 0);
      pixels = imageData.data;
      const step = window.matchMedia("(max-width: 650px)").matches ? 2.55 : 2.25;
      const next: Particle[] = [];

      for (let y = 1; y < HEIGHT - 1; y += step) {
        for (let x = 1; x < WIDTH - 1; x += step) {
          const index = (Math.round(y) * WIDTH + Math.round(x)) * 4;
          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const luminance = r * 0.2126 + g * 0.7152 + b * 0.0722;
          if (luminance < 20 && Math.max(r, g, b) < 43) continue;

          next.push({
            x,
            y,
            r,
            g,
            b,
            size: 0.78 + (luminance / 255) * 1.85,
            alpha: Math.min(0.99, 0.48 + (luminance / 255) * 0.5),
            phase: ((x * 17 + y * 31) % 97) / 97 * Math.PI * 2
          });
        }
      }

      particles = next;
      resize();
      draw(performance.now());
    };

    image.onload = buildParticles;
    image.src = "/images/reza-hologram.webp";
    stage.addEventListener("pointermove", readPointer, { passive: true });
    stage.addEventListener("pointerdown", readPointer, { passive: true });
    stage.addEventListener("pointerup", onPointerUp, { passive: true });
    stage.addEventListener("pointercancel", releasePointer, { passive: true });
    stage.addEventListener("pointerleave", releasePointer, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    resize();

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      image.onload = null;
      stage.removeEventListener("pointermove", readPointer);
      stage.removeEventListener("pointerdown", readPointer);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", releasePointer);
      stage.removeEventListener("pointerleave", releasePointer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="hologram-stage"
      aria-label={rtl ? "هولوگرام تعاملی رضا" : "Interactive holographic portrait of Reza"}
    >
      <canvas
        ref={canvasRef}
        className="hologram-canvas"
        width={WIDTH}
        height={HEIGHT}
        role="img"
        aria-label={rtl ? "پرتره هولوگرافیک نقطه‌ای با دنبال‌کردن نگاه و میدان گرانشی" : "Particle hologram portrait with cursor-tracking eyes and localized gravity distortion"}
      />
    </div>
  );
}
