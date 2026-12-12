"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  // reducedMotion="user": transform/layout animations are disabled for users who prefer reduced motion.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
