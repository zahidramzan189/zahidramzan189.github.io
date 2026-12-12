"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive "neural network" field: drifting nodes connect when close and
 * light up near the pointer. Pauses off-screen / in background tabs, caps DPR,
 * scales node count to area, and renders a single still frame for
 * reduced-motion users.
 */
export function NeuralCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    const pointer = { x: -9999, y: -9999, active: false };

    type Node = { x: number; y: number; vx: number; vy: number; r: number; layer: number };
    let nodes: Node[] = [];

    const isLight = () => document.documentElement.classList.contains("light");

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(36, (w * h) / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.6,
        layer: Math.random(),
      }));
    }

    function draw() {
      const light = isLight();
      ctx!.clearRect(0, 0, w, h);
      const maxDist = Math.min(150, Math.max(100, w / 9));
      const lineRgb = light ? "63,95,240" : "120,150,255";
      const nodeRgb = light ? "40,60,160" : "190,205,255";
      const hotRgb = light ? "8,145,178" : "34,211,238";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduce) {
          // gentle pull toward the pointer
          if (pointer.active) {
            const dx = pointer.x - a.x;
            const dy = pointer.y - a.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 220 * 220) {
              a.vx += (dx / Math.sqrt(d2 + 1)) * 0.012;
              a.vy += (dy / Math.sqrt(d2 + 1)) * 0.012;
            }
          }
          a.vx *= 0.985;
          a.vy *= 0.985;
          a.vx += (Math.random() - 0.5) * 0.01;
          a.vy += (Math.random() - 0.5) * 0.01;
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -20) a.x = w + 20;
          if (a.x > w + 20) a.x = -20;
          if (a.y < -20) a.y = h + 20;
          if (a.y > h + 20) a.y = -20;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const mx = (a.x + b.x) / 2 - pointer.x;
            const my = (a.y + b.y) / 2 - pointer.y;
            const near = pointer.active ? Math.max(0, 1 - Math.hypot(mx, my) / 200) : 0;
            const alpha = (1 - d / maxDist) * (light ? 0.22 : 0.18) + near * 0.35;
            ctx!.strokeStyle = near > 0.05 ? `rgba(${hotRgb},${alpha})` : `rgba(${lineRgb},${alpha})`;
            ctx!.lineWidth = 0.6 + near * 0.6;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      for (const n of nodes) {
        const near = pointer.active ? Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / 160) : 0;
        ctx!.fillStyle = near > 0.05 ? `rgba(${hotRgb},${0.6 + near * 0.4})` : `rgba(${nodeRgb},${0.35 + n.layer * 0.4})`;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r + near * 1.6, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function loop() {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(loop);
    }

    resize();
    if (reduce) draw();
    else loop();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      const wasRunning = running;
      running = e.isIntersecting && !document.hidden && !reduce;
      if (running && !wasRunning) loop();
      if (!running) cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    const onVis = () => {
      running = !document.hidden && !reduce;
      if (running) loop();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };
    const onLeave = () => (pointer.active = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
