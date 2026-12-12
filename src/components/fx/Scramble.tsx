"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ABCDEFXYZ";

/** Decodes text from random glyphs when it scrolls into view (or on hover). */
export function Scramble({ text, className, delay = 0, hover = true }: { text: string; className?: string; delay?: number; hover?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(text);
  const running = useRef(false);

  const run = () => {
    if (running.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOut(text);
    running.current = true;
    const total = 22 + text.length;
    let frame = 0;
    const id = window.setInterval(() => {
      frame++;
      const revealed = Math.floor((frame / total) * text.length * 1.4);
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " || i < revealed ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(""),
      );
      if (revealed >= text.length) {
        window.clearInterval(id);
        setOut(text);
        running.current = false;
      }
    }, 32);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.setTimeout(run, delay * 1000);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} className={className} aria-label={text} onMouseEnter={hover ? run : undefined}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
