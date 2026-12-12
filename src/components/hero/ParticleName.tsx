"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; c: number; s: number };

/**
 * Interactive particle typography. Thousands of particles assemble into the
 * text, scatter away from the pointer, ripple at rest and burst on click.
 */
export function ParticleName({ text = "ZAHID", className }: { text?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0,
      H = 0,
      dpr = 1,
      parts: P[] = [],
      raf = 0,
      visible = true,
      started = false,
      t0 = performance.now();
    const mouse = { x: -9999, y: -9999, active: false };

    const palette = (u: number, time: number) => {
      // cyan → blue → violet, with a travelling shimmer
      const h = 190 + u * 80 + Math.sin(time * 0.0012 + u * 6) * 12;
      const l = 62 + Math.sin(time * 0.003 + u * 18) * 10;
      return `hsl(${h} 95% ${l}%)`;
    };

    function build() {
      const rect = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = Math.round(W);
      off.height = Math.round(H);
      const o = off.getContext("2d")!;
      const family = getComputedStyle(document.body).fontFamily || "sans-serif";
      let size = H * 0.95;
      o.font = `800 ${size}px ${family}`;
      const m = o.measureText(text);
      size = Math.min(size, (size * (W * 0.98)) / m.width);
      o.font = `800 ${size}px ${family}`;
      o.textBaseline = "middle";
      o.textAlign = "left";
      // letter-spacing tightening via manual kerning
      const tight = -size * 0.04;
      let total = 0;
      const widths = text.split("").map((ch) => o.measureText(ch).width);
      widths.forEach((w) => (total += w + tight));
      total -= tight;
      let x = 0;
      o.fillStyle = "#fff";
      text.split("").forEach((ch, i) => {
        o.fillText(ch, x, H * 0.54);
        x += widths[i] + tight;
      });

      const data = o.getImageData(0, 0, off.width, off.height).data;
      const gap = W < 500 ? 3 : W < 900 ? 4 : 5;
      const next: P[] = [];
      for (let y = 0; y < off.height; y += gap) {
        for (let xx = 0; xx < off.width; xx += gap) {
          if (data[(y * off.width + xx) * 4 + 3] > 140) {
            const old = parts[next.length];
            next.push({
              x: old ? old.x : Math.random() * W,
              y: old ? old.y : H / 2 + (Math.random() - 0.5) * H * 3,
              vx: old ? old.vx : (Math.random() - 0.5) * 30,
              vy: old ? old.vy : (Math.random() - 0.5) * 30,
              tx: xx,
              ty: y,
              c: xx / Math.max(1, total),
              s: gap * (0.45 + Math.random() * 0.35),
            });
          }
        }
      }
      parts = next;
      if (reduce) parts.forEach((p) => ((p.x = p.tx), (p.y = p.ty)));
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (!visible || !started) return;
      const t = now - t0;
      ctx!.clearRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "lighter";
      const R = Math.max(70, W * 0.09);
      const R2 = R * R;
      const buckets = 12;
      const groups: P[][] = Array.from({ length: buckets }, () => []);
      for (const p of parts) {
        const wave = reduce ? 0 : Math.sin(t * 0.002 + p.tx * 0.018) * 1.6;
        let ax = (p.tx - p.x) * 0.045;
        let ay = (p.ty + wave - p.y) * 0.045;
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * 9;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }
        p.vx = (p.vx + ax) * 0.82;
        p.vy = (p.vy + ay) * 0.82;
        p.x += p.vx;
        p.y += p.vy;
        groups[Math.min(buckets - 1, (p.c * buckets) | 0)].push(p);
      }
      groups.forEach((g, i) => {
        ctx!.fillStyle = palette(i / (buckets - 1), t);
        for (const p of g) {
          const speed = Math.min(1, (Math.abs(p.vx) + Math.abs(p.vy)) / 12);
          const s = p.s * (1 + speed * 0.8);
          ctx!.fillRect(p.x, p.y, s, s);
        }
      });
      ctx!.globalCompositeOperation = "source-over";
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.x > -80 && mouse.y > -80 && mouse.x < W + 80 && mouse.y < H + 80;
    };
    const onLeave = () => (mouse.active = false);
    const onClick = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      if (cx < 0 || cy < 0 || cx > W || cy > H) return;
      for (const p of parts) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1 - d / (W * 0.6)) * 70;
        p.vx += (dx / d) * f * (0.6 + Math.random() * 0.8);
        p.vy += (dy / d) * f * (0.6 + Math.random() * 0.8);
      }
    };

    const start = () => {
      if (started) return;
      started = true;
      t0 = performance.now();
    };

    let ro: ResizeObserver | null = null;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      build();
      ro = new ResizeObserver(() => build());
      ro.observe(canvas);
      io.observe(canvas);
      raf = requestAnimationFrame(frame);
      if (document.documentElement.dataset.intro === "running") window.addEventListener("intro-done", start, { once: true });
      else start();
      // safety: never stay hidden
      window.setTimeout(start, 3200);
    });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onClick);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onClick);
      window.removeEventListener("intro-done", start);
    };
  }, [text]);

  return <canvas ref={ref} className={className} role="img" aria-label={text} />;
}
