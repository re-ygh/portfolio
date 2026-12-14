"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const WIDTH = 400;
const HEIGHT = 500;
const IMAGE_SRC = "/images/reza-hologram-mesh.webp";

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const gaussian = (x: number, y: number, rx: number, ry: number) =>
  Math.exp(-0.5 * ((x * x) / (rx * rx) + (y * y) / (ry * ry)));

type EyeRig = {
  iris: THREE.Group;
  socketMaterial: THREE.MeshBasicMaterial;
  irisMaterial: THREE.MeshBasicMaterial;
  pupilMaterial: THREE.MeshBasicMaterial;
  glintMaterial: THREE.MeshBasicMaterial;
};

export default function HologramPortrait({ rtl }: { rtl: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, WIDTH / HEIGHT, 0.1, 100);
    camera.position.set(0, 0, 7.25);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch {
      const fallback = document.createElement("img");
      fallback.src = IMAGE_SRC;
      fallback.alt = rtl ? "پرتره هولوگرافیک رضا" : "Frontal holographic portrait";
      fallback.className = "hologram-fallback";
      stage.appendChild(fallback);
      return () => fallback.remove();
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    const portrait = new THREE.Group();
    scene.add(portrait);

    const pointGeometry = new THREE.BufferGeometry();
    const lineGeometry = new THREE.BufferGeometry();

    const pointMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uLightMode: { value: 0 } },
      vertexShader: "attribute float aSize;\nattribute float aAlpha;\nattribute vec3 aColor;\nuniform float uLightMode;\nvarying vec3 vColor;\nvarying float vAlpha;\nvoid main() {\n  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);\n  gl_PointSize = aSize * (260.0 / max(1.0, -mvPosition.z));\n  gl_Position = projectionMatrix * mvPosition;\n  vec3 lightInk = vec3(0.018, 0.30, 0.42);\n  vColor = mix(aColor, lightInk, uLightMode * 0.88);\n  vAlpha = aAlpha;\n}",
      fragmentShader: "varying vec3 vColor;\nvarying float vAlpha;\nvoid main() {\n  float d = length(gl_PointCoord - vec2(0.5));\n  float core = 1.0 - smoothstep(0.12, 0.49, d);\n  float halo = exp(-d * 8.0) * 0.22;\n  float alpha = (core * 0.82 + halo) * vAlpha;\n  if (alpha < 0.015) discard;\n  gl_FragColor = vec4(vColor, alpha);\n}"
    });

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x43dcff,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const points = new THREE.Points(pointGeometry, pointMaterial);
    const wireframe = new THREE.LineSegments(lineGeometry, lineMaterial);
    points.frustumCulled = false;
    wireframe.frustumCulled = false;
    portrait.add(wireframe, points);

    const scanMaterial = new THREE.MeshBasicMaterial({
      color: 0x68e7ff,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const scanLine = new THREE.Mesh(new THREE.PlaneGeometry(3.35, 0.009), scanMaterial);
    scanLine.position.set(0, 2.15, 0.62);
    scene.add(scanLine);

    const eyes: EyeRig[] = [];
    const eyeSocketGeometry = new THREE.RingGeometry(0.061, 0.067, 48);
    const irisGeometry = new THREE.RingGeometry(0.026, 0.038, 40);
    const pupilGeometry = new THREE.CircleGeometry(0.025, 32);
    const glintGeometry = new THREE.CircleGeometry(0.0065, 16);

    const worldX = (px: number) => (px / WIDTH - 0.5) * 3.25;
    const worldY = (py: number) => (0.5 - py / HEIGHT) * 4.06;

    [160, 244].forEach((eyeX) => {
      const eyeRoot = new THREE.Group();
      eyeRoot.position.set(worldX(eyeX), worldY(188), 0.43);
      portrait.add(eyeRoot);

      const socketMaterial = new THREE.MeshBasicMaterial({
        color: 0x42dfff,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const socket = new THREE.Mesh(eyeSocketGeometry, socketMaterial);
      socket.scale.y = 0.56;
      eyeRoot.add(socket);

      const iris = new THREE.Group();
      iris.position.z = 0.035;
      eyeRoot.add(iris);

      const irisMaterial = new THREE.MeshBasicMaterial({
        color: 0x72eaff,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const irisRing = new THREE.Mesh(irisGeometry, irisMaterial);
      irisRing.scale.y = 0.86;
      iris.add(irisRing);

      const pupilMaterial = new THREE.MeshBasicMaterial({
        color: 0x001827,
        transparent: true,
        opacity: 0.96,
        depthWrite: false
      });
      iris.add(new THREE.Mesh(pupilGeometry, pupilMaterial));

      const glintMaterial = new THREE.MeshBasicMaterial({
        color: 0xd9fbff,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const glint = new THREE.Mesh(glintGeometry, glintMaterial);
      glint.position.set(-0.009, 0.011, 0.012);
      iris.add(glint);

      eyes.push({ iris, socketMaterial, irisMaterial, pupilMaterial, glintMaterial });
    });

    const pointer = { x: 0.5, y: 0.5, active: false, gazeX: 0, gazeY: 0 };
    let gravity = 0;
    let gravityTarget = 0;
    let animationFrame = 0;
    let disposed = false;
    let fallback: HTMLImageElement | null = null;
    let positionAttribute: THREE.BufferAttribute | null = null;
    let basePositions = new Float32Array(0);
    let pixelX = new Float32Array(0);
    let pixelY = new Float32Array(0);
    let pointCount = 0;
    let resizeObserver: ResizeObserver | null = null;
    let themeObserver: MutationObserver | null = null;

    const themeRoot = stage.closest<HTMLElement>(".site");
    let isLight = false;

    const showFallback = () => {
      if (fallback || disposed) return;
      canvas.style.display = "none";
      fallback = document.createElement("img");
      fallback.src = IMAGE_SRC;
      fallback.alt = rtl ? "پرتره هولوگرافیک رضا" : "Frontal holographic portrait";
      fallback.className = "hologram-fallback";
      stage.appendChild(fallback);
    };

    const updateTheme = () => {
      const nextLight = themeRoot?.classList.contains("light") ?? false;
      if (nextLight === isLight) return;
      isLight = nextLight;

      pointMaterial.uniforms.uLightMode.value = isLight ? 1 : 0;
      pointMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      lineMaterial.color.setHex(isLight ? 0x08758f : 0x43dcff);
      lineMaterial.opacity = isLight ? 0.72 : 0.48;
      lineMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      scanMaterial.color.setHex(isLight ? 0x167d99 : 0x68e7ff);
      scanMaterial.opacity = isLight ? 0.12 : 0.2;

      eyes.forEach((eye) => {
        eye.socketMaterial.color.setHex(isLight ? 0x0b718c : 0x42dfff);
        eye.irisMaterial.color.setHex(isLight ? 0x0c7895 : 0x72eaff);
        eye.pupilMaterial.color.setHex(isLight ? 0x042a3a : 0x001827);
        eye.glintMaterial.color.setHex(isLight ? 0x176e83 : 0xd9fbff);
        eye.socketMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
        eye.irisMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
        eye.glintMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      });
    };

    const renderFrame = (now: number) => {
      if (disposed || !positionAttribute || !pointCount) return;

      gravity += (gravityTarget - gravity) * (reducedMotion ? 1 : 0.12);
      const pointerWorldX = (pointer.x - 0.5) * 3.25;
      const pointerWorldY = (0.5 - pointer.y) * 4.06;
      const faceDistance = Math.hypot(pointerWorldX, pointerWorldY - 0.32);
      const worry = pointer.active
        ? Math.pow(clamp(1 - faceDistance / 1.2, 0, 1), 1.3) * gravity
        : 0;

      const positions = positionAttribute.array as Float32Array;
      const radius = 0.84;

      for (let i = 0; i < pointCount; i++) {
        const offset = i * 3;
        const bx = basePositions[offset];
        const by = basePositions[offset + 1];
        const bz = basePositions[offset + 2];
        let x = bx;
        let y = by;
        let z = bz;

        if (gravity > 0.002) {
          const dx = pointerWorldX - bx;
          const dy = pointerWorldY - by;
          const distance = Math.hypot(dx, dy);
          if (distance < radius && distance > 0.002) {
            const falloff = Math.pow(1 - distance / radius, 2);
            const influence = falloff * gravity;
            const pull = 0.24 * influence;
            const twist = 0.075 * influence;
            x += dx * pull - dy * twist;
            y += dy * pull + dx * twist;
            z += 0.16 * influence;
          }
        }

        if (worry > 0.005) {
          const browInner = gaussian(pixelX[i] - 200, pixelY[i] - 163, 22, 6);
          const browLeft = gaussian(pixelX[i] - 145, pixelY[i] - 161, 18, 5);
          const browRight = gaussian(pixelX[i] - 255, pixelY[i] - 161, 18, 5);
          y -= (browInner * 0.018 + (browLeft + browRight) * 0.006) * worry;
        }

        positions[offset] = x;
        positions[offset + 1] = y;
        positions[offset + 2] = z;
      }

      positionAttribute.needsUpdate = true;

      const gazeX = pointer.gazeX;
      const gazeY = pointer.gazeY;
      eyes.forEach((eye) => {
        eye.iris.position.x += (gazeX - eye.iris.position.x) * (reducedMotion ? 1 : 0.2);
        eye.iris.position.y += (gazeY - eye.iris.position.y) * (reducedMotion ? 1 : 0.2);
      });

      const elapsed = now * 0.001;
      if (!reducedMotion) {
        portrait.position.y = Math.sin(elapsed * 0.7) * 0.012;
        scanLine.position.y = 2.15 - ((elapsed * 0.42) % 4.3);
      }
      renderer.render(scene, camera);
    };

    const animate = (now: number) => {
      if (disposed) return;
      renderFrame(now);
      animationFrame = requestAnimationFrame(animate);
    };

    const resize = () => {
      const width = Math.max(1, stage.clientWidth);
      const height = Math.max(1, stage.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reducedMotion && positionAttribute) renderFrame(performance.now());
    };

    const readPointer = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const localX = (event.clientX - rect.left) / rect.width;
      const localY = (event.clientY - rect.top) / rect.height;
      pointer.x = clamp(localX, 0, 1);
      pointer.y = clamp(localY, 0, 1);
      pointer.active = localX >= 0 && localX <= 1 && localY >= 0 && localY <= 1;
      gravityTarget = pointer.active ? 1 : 0;

      // The eyes follow the pointer across the whole page, not only while hovering the portrait.
      pointer.gazeX = clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.55), -1, 1) * 0.052;
      pointer.gazeY = clamp((event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.55), -1, 1) * 0.035;
      if (reducedMotion) renderFrame(performance.now());
    };

    const releasePointer = () => {
      pointer.active = false;
      pointer.gazeX = 0;
      pointer.gazeY = 0;
      gravityTarget = 0;
      if (reducedMotion) renderFrame(performance.now());
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.pointerType === "pen") releasePointer();
    };

    const onWindowBlur = () => releasePointer();

    const image = new Image();
    image.decoding = "async";

    const buildMesh = () => {
      if (disposed) return;
      try {
        const sourceCanvas = document.createElement("canvas");
        sourceCanvas.width = WIDTH;
        sourceCanvas.height = HEIGHT;
        const sourceCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
        if (!sourceCtx) {
          showFallback();
          return;
        }

        sourceCtx.drawImage(image, 0, 0, WIDTH, HEIGHT);
        const data = sourceCtx.getImageData(0, 0, WIDTH, HEIGHT).data;
        const step = window.matchMedia("(max-width: 650px)").matches ? 4.1 : 3.5;
        const cols = Math.floor((WIDTH - 4) / step) + 1;
        const rows = Math.floor((HEIGHT - 4) / step) + 1;
        const grid = new Int32Array(cols * rows);
        grid.fill(-1);

        const base: number[] = [];
        const colors: number[] = [];
        const sizes: number[] = [];
        const alphas: number[] = [];
        const xs: number[] = [];
        const ys: number[] = [];
        const intensities: number[] = [];

        const sampleLuma = (x: number, y: number) => {
          let maximum = 0;
          for (let oy = -2; oy <= 2; oy += 2) {
            for (let ox = -2; ox <= 2; ox += 2) {
              const sx = clamp(Math.round(x + ox), 0, WIDTH - 1);
              const sy = clamp(Math.round(y + oy), 0, HEIGHT - 1);
              const index = (sy * WIDTH + sx) * 4;
              const luma = data[index] * 0.2126 + data[index + 1] * 0.7152 + data[index + 2] * 0.0722;
              if (luma > maximum) maximum = luma;
            }
          }
          return maximum;
        };

        const isPupilCenter = (x: number, y: number) => {
          const left = Math.hypot((x - 160) / 7.4, (y - 188) / 6.5);
          const right = Math.hypot((x - 244) / 7.4, (y - 188) / 6.5);
          return left < 1 || right < 1;
        };

        const cyan = new THREE.Color(0x31d9ff);
        const violet = new THREE.Color(0x758dff);

        for (let row = 0; row < rows; row++) {
          const y = 2 + row * step;
          if (y >= HEIGHT - 2) continue;

          for (let col = 0; col < cols; col++) {
            const x = 2 + col * step;
            if (x >= WIDTH - 2 || isPupilCenter(x, y)) continue;

            const luma = sampleLuma(x, y);
            if (luma < 7) continue;

            const nx = (x / WIDTH - 0.5) * 2;
            const ny = (y / HEIGHT - 0.5) * 2;
            const faceRadius = (nx * nx) / (0.78 * 0.78) + ((ny + 0.03) * (ny + 0.03)) / (0.98 * 0.98);
            const faceDepth = Math.sqrt(Math.max(0, 1 - faceRadius)) * 0.37;
            const noseDepth = gaussian(nx, ny + 0.04, 0.13, 0.19) * 0.16;
            const cheekDepth = (
              gaussian(nx - 0.23, ny + 0.02, 0.2, 0.22) +
              gaussian(nx + 0.23, ny + 0.02, 0.2, 0.22)
            ) * 0.045;
            const torsoDepth = ny > 0.48 ? 0.075 : 0;
            const z = faceDepth + noseDepth + cheekDepth + torsoDepth + (luma / 255) * 0.075;

            const vertexIndex = base.length / 3;
            grid[row * cols + col] = vertexIndex;
            base.push(worldX(x), worldY(y), z);
            xs.push(x);
            ys.push(y);
            intensities.push(luma);

            const intensity = clamp(luma / 230, 0.12, 1);
            const mix = clamp(0.12 + (x / WIDTH) * 0.25 + intensity * 0.3, 0, 0.72);
            const color = cyan.clone().lerp(violet, mix);
            colors.push(color.r, color.g, color.b);
            sizes.push(0.035 + intensity * 0.043);
            alphas.push(clamp(0.28 + intensity * 0.72, 0.28, 1));
          }
        }

        const edges: number[] = [];
        const connect = (a: number, b: number) => {
          if (a < 0 || b < 0) return;
          const minIntensity = Math.min(intensities[a], intensities[b]);
          if (minIntensity < 10) return;
          edges.push(a, b);
        };

        for (let row = 0; row < rows - 1; row++) {
          for (let col = 0; col < cols - 1; col++) {
            const a = grid[row * cols + col];
            if (a < 0) continue;
            const right = grid[row * cols + col + 1];
            const down = grid[(row + 1) * cols + col];
            const downRight = grid[(row + 1) * cols + col + 1];
            const downLeft = col > 0 ? grid[(row + 1) * cols + col - 1] : -1;
            connect(a, right);
            connect(a, down);
            connect(a, downRight);
            connect(right, down);
            connect(a, downLeft);
          }
        }

        pointCount = base.length / 3;
        if (!pointCount) {
          showFallback();
          return;
        }

        basePositions = new Float32Array(base);
        pixelX = new Float32Array(xs);
        pixelY = new Float32Array(ys);
        const positionArray = new Float32Array(basePositions);
        positionAttribute = new THREE.BufferAttribute(positionArray, 3);
        positionAttribute.setUsage(THREE.DynamicDrawUsage);

        pointGeometry.setAttribute("position", positionAttribute);
        pointGeometry.setAttribute("aColor", new THREE.Float32BufferAttribute(colors, 3));
        pointGeometry.setAttribute("aSize", new THREE.Float32BufferAttribute(sizes, 1));
        pointGeometry.setAttribute("aAlpha", new THREE.Float32BufferAttribute(alphas, 1));

        lineGeometry.setAttribute("position", positionAttribute);
        lineGeometry.setIndex(new THREE.BufferAttribute(new Uint32Array(edges), 1));
        lineGeometry.setDrawRange(0, edges.length);

        const theme = themeRoot?.classList.contains("light") ?? false;
        isLight = !theme;
        updateTheme();

        renderer.render(scene, camera);
        if (!reducedMotion) animationFrame = requestAnimationFrame(animate);
      } catch {
        showFallback();
      }
    };

    const onImageError = () => showFallback();

    image.onload = buildMesh;
    image.onerror = onImageError;
    image.src = IMAGE_SRC;

    window.addEventListener("pointermove", readPointer, { passive: true });
    window.addEventListener("pointerdown", readPointer, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("blur", onWindowBlur);

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    window.addEventListener("resize", resize, { passive: true });

    if (themeRoot) {
      themeObserver = new MutationObserver(updateTheme);
      themeObserver.observe(themeRoot, { attributes: true, attributeFilter: ["class"] });
    }

    resize();
    updateTheme();

    return () => {
      disposed = true;
      if (animationFrame) cancelAnimationFrame(animationFrame);
      image.onload = null;
      image.onerror = null;
      window.removeEventListener("pointermove", readPointer);
      window.removeEventListener("pointerdown", readPointer);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("resize", resize);
      resizeObserver?.disconnect();
      themeObserver?.disconnect();

      pointGeometry.dispose();
      lineGeometry.dispose();
      pointMaterial.dispose();
      lineMaterial.dispose();
      scanLine.geometry.dispose();
      scanMaterial.dispose();
      eyeSocketGeometry.dispose();
      irisGeometry.dispose();
      pupilGeometry.dispose();
      glintGeometry.dispose();
      eyes.forEach((eye) => {
        eye.socketMaterial.dispose();
        eye.irisMaterial.dispose();
        eye.pupilMaterial.dispose();
        eye.glintMaterial.dispose();
      });
      renderer.dispose();
    };
  }, [rtl]);

  return (
    <div
      ref={stageRef}
      className="hologram-stage"
      aria-label={rtl ? "هولوگرام سه‌بعدی تعاملی رضا" : "Interactive 3D holographic portrait of Reza"}
    >
      <canvas
        ref={canvasRef}
        className="hologram-canvas"
        width={WIDTH}
        height={HEIGHT}
        role="img"
        aria-label={rtl ? "پرتره سه‌بعدی سیمی با مردمک‌های دنبال‌کننده موس و میدان گرانشی موضعی" : "3D wireframe point-cloud portrait with cursor-following pupils and localized gravity"}
      />
    </div>
  );
}
