import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] shadow-[0_8px_30px_-8px_var(--glow),inset_0_1px_0_rgb(255_255_255/0.25)] hover:shadow-[0_12px_40px_-6px_rgb(109_139_255/0.55),inset_0_1px_0_rgb(255_255_255/0.3)] hover:-translate-y-0.5",
  secondary:
    "text-fg border border-line-strong bg-surface hover:bg-surface-strong hover:border-[color-mix(in_oklab,var(--accent)_50%,var(--border-strong))] hover:-translate-y-0.5",
  ghost: "text-muted hover:text-fg hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function buttonClass({ variant = "primary", size = "md", className }: Omit<Common, "children">) {
  return cn(base, variants[variant], sizes[size], className);
}

type LinkButtonProps = Common &
  Omit<ComponentProps<"a">, "className" | "children"> & {
    href: string;
    /** Open in a new tab (external links do this automatically). */
    newTab?: boolean;
  };

/** A link styled as a button. Uses next/link for internal routes. */
export function LinkButton({ href, variant, size, className, children, newTab, download, ...rest }: LinkButtonProps) {
  const cls = buttonClass({ variant, size, className });
  const external = isExternal(href) && !href.startsWith("mailto:");
  if (external || newTab || download !== undefined || href.startsWith("mailto:")) {
    const openNew = (external || newTab) && download === undefined;
    return (
      <a
        href={href}
        className={cls}
        download={download}
        {...(openNew ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, className, children, ...rest }: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={buttonClass({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
