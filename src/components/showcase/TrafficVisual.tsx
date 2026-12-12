"use client";

import { useEffect, useRef } from "react";

type Car = { lane: number; z: number; speed: number; kind: string; color: string; id: number; counted: boolean; conf: number };

const KINDS = [
  { kind: "car", color: "#22d3ee", w: 1 },
  { kind: "car", color: "#22d3ee", w: 1 },
  { kind: "car", color: "#22d3ee", w: 1 },
  { kind: "bus", color: "#fbbf24", w: 1.35 },
  { kind: "truck", color: "#f472b6", w: 1.25 },
  { kind: "bike", color: "#a3e635", w: 0.5 },
];

/**
 * Concept animation for the in-development traffic system: a perspective road
 * where vehicles get bounding boxes, track IDs and confidence, and are counted
 * as they cross the line. Illustrative only.
 */
export function TrafficVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    let W = 0,
      H = 0,
      raf = 0,
      nextId = 1,
      count = 0,
      flash = 0,
      visible = true;
    const cars: Car[] = [];
    const lanes = 4;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    // perspective: z 0 (horizon) → 1 (bottom)
    const horizonY = () => H * 0.18;
    const proj = (lanePos: number, z: number) => {
      const y = horizonY() + (H - horizonY()) * z * z;
      const roadW = W * (0.12 + 0.95 * z * z);
      const x = W / 2 + (lanePos / lanes - 0.5) * roadW;
      return { x, y, scale: 0.12 + 0.95 * z * z };
    };
    const spawn = () => {
      const k = KINDS[(Math.random() * KINDS.length) | 0];
      cars.push({ lane: (Math.random() * lanes) | 0, z: 0, speed: 0.0016 + Math.random() * 0.0016, kind: k.kind, color: k.color, id: nextId++, counted: false, conf: 0.82 + Math.random() * 0.17 });
    };
    for (let i = 0; i < 6; i++) {
      spawn();
      cars[i].z = Math.random() * 0.9;
    }

    let t = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      t++;
      ctx.clearRect(0, 0, W, H);
      // sky glow
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#070a14");
      g.addColorStop(1, "#0d1222");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // road
      const a = proj(0, 0), b = proj(lanes, 0), c = proj(lanes, 1), d = proj(0, 1);
      ctx.fillStyle = "#121829";
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x + 60, c.y);
      ctx.lineTo(d.x - 60, d.y);
      ctx.fill();
      // lane dashes
      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      for (let l = 1; l < lanes; l++) {
        for (let z = (t * 0.004) % 0.1; z < 1; z += 0.1) {
          const p1 = proj(l, z), p2 = proj(l, Math.min(1, z + 0.04));
          ctx.lineWidth = 1 + p1.scale * 2;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
      // counting line
      const lineZ = 0.78;
      const l1 = proj(-0.2, lineZ), l2 = proj(lanes + 0.2, lineZ);
      ctx.strokeStyle = flash > 0 ? `rgba(52,211,153,${0.5 + flash / 30})` : "rgba(52,211,153,0.45)";
      ctx.lineWidth = flash > 0 ? 3 : 1.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(l1.x, l1.y);
      ctx.lineTo(l2.x, l2.y);
      ctx.stroke();
      ctx.setLineDash([]);
      if (flash > 0) flash--;

      // vehicles (far first)
      cars.sort((p, q) => p.z - q.z);
      for (const car of cars) {
        if (!reduce) car.z += car.speed * (0.6 + car.z);
        if (!car.counted && car.z > lineZ) {
          car.counted = true;
          count++;
          flash = 18;
        }
        const p = proj(car.lane + 0.5, car.z);
        const k = KINDS.find((q) => q.kind === car.kind)!;
        const w = 62 * p.scale * k.w;
        const h = (car.kind === "bus" || car.kind === "truck" ? 58 : car.kind === "bike" ? 40 : 40) * p.scale;
        // body
        ctx.fillStyle = "rgba(255,255,255,0.10)";
        ctx.fillRect(p.x - w / 2, p.y - h, w, h);
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.fillRect(p.x - w / 2 + w * 0.12, p.y - h + h * 0.15, w * 0.76, h * 0.3);
        ctx.fillStyle = "#ff4d6d";
        ctx.fillRect(p.x - w / 2 + 2, p.y - h * 0.3, w * 0.12, h * 0.1);
        ctx.fillRect(p.x + w / 2 - 2 - w * 0.12, p.y - h * 0.3, w * 0.12, h * 0.1);
        if (car.z > 0.12) {
          // bounding box + corners
          ctx.strokeStyle = car.color;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(p.x - w / 2 - 4, p.y - h - 4, w + 8, h + 8);
          const label = `#${car.id} ${car.kind} ${car.conf.toFixed(2)}`;
          ctx.font = `600 ${Math.max(9, 11 * Math.min(1, p.scale + 0.3))}px ui-monospace, monospace`;
          const tw = ctx.measureText(label).width + 8;
          ctx.fillStyle = car.color;
          ctx.fillRect(p.x - w / 2 - 4, p.y - h - 20, tw, 16);
          ctx.fillStyle = "#05070d";
          ctx.fillText(label, p.x - w / 2, p.y - h - 8);
        }
      }
      for (let i = cars.length - 1; i >= 0; i--) if (cars[i].z > 1.08) cars.splice(i, 1);
      if (!reduce && Math.random() < 0.022 && cars.length < 9) spawn();

      // HUD
      ctx.fillStyle = "rgba(5,7,13,0.75)";
      ctx.fillRect(12, 12, 168, 58);
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.strokeRect(12, 12, 168, 58);
      ctx.fillStyle = "#34d399";
      ctx.font = "600 10px ui-monospace, monospace";
      ctx.fillText("● LIVE · CAM 01", 22, 30);
      ctx.fillStyle = "#fff";
      ctx.font = "700 20px ui-monospace, monospace";
      ctx.fillText(String(count).padStart(4, "0"), 22, 56);
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.font = "500 10px ui-monospace, monospace";
      ctx.fillText("vehicles counted", 80, 56);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-label="Concept animation: vehicles detected, tracked and counted on a road" role="img" />;
}
