"use client";

import React, { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

const ICOSAHEDRON_VERTICES: Point3D[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const ICOSAHEDRON_EDGES: [number, number][] = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
];

function rotatePoint(p: Point3D, ax: number, ay: number): Point3D {
  // Rotate around Y
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate around X
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function Ambient3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let angle = 0.35;

    const readPalette = () => {
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      return isDark
        ? {
            line: "rgba(143, 184, 181, 0.24)",
            lineBack: "rgba(143, 184, 181, 0.08)",
            ring: "rgba(197, 164, 119, 0.22)",
            node: "rgba(197, 164, 119, 0.62)",
          }
        : {
            line: "rgba(29, 59, 62, 0.22)",
            lineBack: "rgba(29, 59, 62, 0.07)",
            ring: "rgba(140, 109, 70, 0.2)",
            node: "rgba(140, 109, 70, 0.55)",
          };
    };

    let palette = readPalette();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
      targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      pointerX += (targetPointerX - pointerX) * 0.05;
      pointerY += (targetPointerY - pointerY) * 0.05;

      const scrollOffset = window.scrollY * 0.0012;
      const ax = 0.42 + pointerY + scrollOffset * 0.6;
      const ay = angle + pointerX + scrollOffset;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.34;
      const fov = 3.2;

      // Project outer orbital ring
      ctx.beginPath();
      const ringSegments = 72;
      for (let i = 0; i <= ringSegments; i++) {
        const t = (i / ringSegments) * Math.PI * 2;
        const p = rotatePoint(
          { x: Math.cos(t) * 1.28, y: Math.sin(t) * 1.28, z: 0 },
          ax + 0.55,
          ay * 0.7
        );
        const scale = fov / (fov - p.z);
        const sx = cx + p.x * radius * scale;
        const sy = cy + p.y * radius * scale;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = palette.ring;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Rotate and project icosahedron vertices
      const projected = ICOSAHEDRON_VERTICES.map((v) => {
        const r = rotatePoint(v, ax, ay);
        const scale = fov / (fov - r.z);
        return {
          x: cx + r.x * radius * scale,
          y: cy + r.y * radius * scale,
          z: r.z,
          scale,
        };
      });

      // Draw edges sorted roughly by depth
      const sortedEdges = [...ICOSAHEDRON_EDGES].sort((a, b) => {
        const za = (projected[a[0]].z + projected[a[1]].z) / 2;
        const zb = (projected[b[0]].z + projected[b[1]].z) / 2;
        return za - zb;
      });

      for (const [i, j] of sortedEdges) {
        const p1 = projected[i];
        const p2 = projected[j];
        const avgZ = (p1.z + p2.z) / 2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = avgZ > 0 ? palette.line : palette.lineBack;
        ctx.lineWidth = avgZ > 0 ? 1.2 : 0.8;
        ctx.stroke();
      }

      // Draw crisp vertex nodes
      for (const p of projected) {
        const alphaScale = Math.max(0.25, (p.z + 1.2) / 2.2);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 2.6 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = palette.node;
        ctx.globalAlpha = alphaScale;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        angle += 0.0028;
        animId = requestAnimationFrame(draw);
      }
    };

    const observer = new MutationObserver(() => {
      palette = readPalette();
      if (prefersReduced) draw();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full pointer-events-none select-none"
    />
  );
}
