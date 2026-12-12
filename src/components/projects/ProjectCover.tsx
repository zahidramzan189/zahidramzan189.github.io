import { Bot, Car, ChartLine, BookOpen, Briefcase, Clapperboard, GraduationCap, Heart, House, MessageSquareText, Pill, ShoppingCart, Sparkles } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const icons = {
  pill: Pill,
  book: BookOpen,
  briefcase: Briefcase,
  message: MessageSquareText,
  graduation: GraduationCap,
  home: House,
  heart: Heart,
  video: Clapperboard,
  cart: ShoppingCart,
  sparkles: Sparkles,
  car: Car,
  bot: Bot,
  chart: ChartLine,
} as const;

/** Deterministic pseudo-random generator so each project's art is stable. */
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

/**
 * Generated cover art used when a project has no real screenshot yet.
 * It is abstract by design — it never imitates a product screenshot.
 */
export function ProjectCover({ project, className, large = false }: { project: Pick<Project, "slug" | "name" | "hue" | "icon" | "category">; className?: string; large?: boolean }) {
  const rand = seeded(project.slug);
  const Icon = icons[project.icon];
  const h = project.hue;
  const nodes = Array.from({ length: 14 }, () => ({ x: 20 + rand() * 360, y: 20 + rand() * 185, r: 1.5 + rand() * 2.5 }));
  const edges: [number, number][] = [];
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => {
      if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 95) edges.push([i, j]);
    }),
  );

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{
        background: `radial-gradient(120% 90% at 10% 0%, hsl(${h} 85% 55% / 0.35), transparent 55%), radial-gradient(90% 90% at 100% 100%, hsl(${(h + 60) % 360} 85% 60% / 0.28), transparent 60%), linear-gradient(160deg, hsl(${h} 45% 12%), hsl(${(h + 30) % 360} 40% 7%))`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-70">
        <defs>
          <pattern id={`g-${project.slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="white" strokeOpacity="0.05" />
          </pattern>
        </defs>
        <rect width="400" height="225" fill={`url(#g-${project.slug})`} />
        {edges.map(([i, j], k) => (
          <line key={k} x1={nodes[i].x} y1={nodes[i].y} x2={nodes[j].x} y2={nodes[j].y} stroke={`hsl(${h} 90% 75%)`} strokeOpacity="0.25" strokeWidth="0.7" />
        ))}
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={`hsl(${h} 95% 80%)`} fillOpacity="0.8" />
        ))}
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className={cn("grid place-items-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-[0_10px_40px_-10px_rgb(0_0_0/0.5)] backdrop-blur-md", large ? "size-24" : "size-16")} style={{ boxShadow: `0 0 60px -10px hsl(${h} 90% 60% / 0.7)` }}>
          <Icon className={large ? "size-11" : "size-7"} strokeWidth={1.5} />
        </div>
      </div>
      <div className="absolute bottom-3 left-4 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-white/55">{project.category}</div>
    </div>
  );
}
