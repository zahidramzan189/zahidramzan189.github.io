"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { site } from "@/config/site";

const MESSAGE = "Hi Zahid, I saw your portfolio and would like to talk.";

/**
 * Floating WhatsApp button: springs in after the intro, pulses softly,
 * and opens a small chat card with a one-tap "start chat" action.
 */
export function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const [hidden, setHidden] = useState(false);
  const href = `${site.links.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  // Step out of the way where WhatsApp is already on screen (contact section, footer),
  // so the button never covers the form's send buttons.
  useEffect(() => {
    const targets = [document.getElementById("contact"), document.querySelector("footer")].filter(Boolean) as Element[];
    if (!targets.length) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setHidden(visible.size > 0);
        if (visible.size > 0) setPeek(false);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  if (!site.links.whatsapp) return null;

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-[130] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
      animate={{ y: hidden && !open ? 120 : 0, opacity: hidden && !open ? 0 : 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      style={{ pointerEvents: hidden && !open ? "none" : "auto" }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 20, scale: 0.9, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="w-[19rem] origin-bottom-right overflow-hidden rounded-3xl border border-white/10 bg-[#0b141a] text-white shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]"
            role="dialog"
            aria-label="Chat on WhatsApp"
          >
            <div className="flex items-center gap-3 bg-[linear-gradient(135deg,#128c7e,#25d366)] px-4 py-3.5">
              <span className="relative">
                <Image src="/images/portrait/portrait-profile.jpg" alt="" width={44} height={44} className="size-11 rounded-full border-2 border-white/70 object-cover" />
                <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-[#1aa260] bg-[#7dff9b]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-tight">{site.name}</p>
                <p className="text-xs text-white/85">Chat on WhatsApp</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-8 place-items-center rounded-full hover:bg-white/15">
                <X className="size-4" />
              </button>
            </div>
            <div className="space-y-2 bg-[radial-gradient(circle_at_20%_20%,rgb(37_211_102/0.08),transparent_60%)] p-4">
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-[#202c33] px-3.5 py-2 text-sm">
                Hi there 👋
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }} className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-[#202c33] px-3.5 py-2 text-sm">
                Have a role, internship or AI project in mind? Message me directly.
              </motion.div>
            </div>
            <div className="p-4 pt-1">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#25d366] font-semibold text-[#06281a] transition-transform hover:-translate-y-0.5"
              >
                <WhatsappIcon className="size-5" /> Start chat
              </a>
              <p className="mt-2 text-center text-[0.7rem] text-white/50">{site.links.phone}</p>
            </div>
          </motion.div>
        )}
        {!open && peek && (
          <motion.button
            key="peek"
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            className="rounded-2xl rounded-br-sm border border-white/10 bg-[#0b141a] px-4 py-2.5 text-sm text-white shadow-2xl"
          >
            👋 Let&apos;s chat on WhatsApp
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setPeek(false);
        }}
        aria-label={open ? "Close WhatsApp chat" : "Chat on WhatsApp"}
        aria-expanded={open}
        data-cursor={open ? "" : "Chat"}
        initial={{ scale: 0, rotate: -120 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1.4 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group relative grid size-12 place-items-center rounded-full bg-[linear-gradient(135deg,#25d366,#128c7e)] text-white shadow-[0_10px_30px_-10px_rgb(37_211_102/0.6)] sm:size-14"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="size-6" />
            </motion.span>
          ) : (
            <motion.span key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <WhatsappIcon className="size-6 sm:size-7" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}
