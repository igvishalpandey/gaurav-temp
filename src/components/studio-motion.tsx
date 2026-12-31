"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { animate, inView, motion, stagger, useMotionValue, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { RotateCw } from "lucide-react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const path = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    // Animate only when the group is in view. Server-rendered content stays readable without JS.
    const groups = document.querySelectorAll<HTMLElement>(
      ".process-grid, .service-chapter .card-grid, #capabilities .card-grid, .region-links, .studio-services > div:last-child"
    );
    const cleanups = Array.from(groups, group => inView(group, () => {
      const items = Array.from(group.children) as HTMLElement[];
      animate(items, { opacity: [.38, 1], y: [24, 0] }, {
        duration: .52, ease: [.2, .75, .25, 1], delay: stagger(.065),
      });
    }));
    return () => cleanups.forEach(stop => stop());
  }, [path, reduced]);

  return <motion.div aria-hidden className="reading-progress" style={{ scaleX: scrollYProgress }} />;
}

export function SpinSculpture({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const rotation = useMotionValue(0);
  const tilt = useSpring(0, { stiffness: 150, damping: 19 });
  const lift = useSpring(0, { stiffness: 155, damping: 18 });
  const drag = useRef<{ x: number; angle: number; id: number } | null>(null);
  const moved = useRef(false);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (reduced) {
      rotation.jump(0);
      tilt.jump(0);
      lift.jump(0);
      setBurst(0);
    }
  }, [reduced, rotation, tilt, lift]);

  function turn(angle: number) {
    if (reduced) return;
    setBurst(count => count + 1);
    animate(rotation, angle, { type: "spring", stiffness: 65, damping: 13, mass: .85 });
  }

  function reset() {
    drag.current = null;
    tilt.set(0);
    lift.set(0);
  }

  return <div className="sculpture">
    <button className="spin-control" type="button" aria-label="Spin the sculpture"
      disabled={reduced}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        rotation.stop();
        moved.current = false;
        drag.current = { x: event.clientX, angle: rotation.get(), id: event.pointerId };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (reduced || !event.isPrimary) return;
        const start = drag.current;
        if (start && start.id === event.pointerId) {
          const offset = event.clientX - start.x;
          if (Math.abs(offset) > 4) moved.current = true;
          if (moved.current) rotation.set(start.angle + offset * 300 / event.currentTarget.clientWidth);
        } else if (event.pointerType === "mouse") {
          const rect = event.currentTarget.getBoundingClientRect();
          tilt.set(((event.clientX - rect.left) / rect.width - .5) * 18);
          lift.set(((event.clientY - rect.top) / rect.height - .5) * 22);
        }
      }}
      onPointerUp={event => {
        if (drag.current?.id !== event.pointerId) return;
        if (moved.current) turn(Math.round(rotation.get() / 120) * 120);
        reset();
      }}
      onPointerCancel={reset}
      onPointerLeave={() => { if (!drag.current) reset(); }}
      onClick={event => {
        if (!moved.current || event.detail === 0) turn(rotation.get() + 360);
        moved.current = false;
      }}>
      <motion.span className="spin-axis" style={reduced ? {} : { rotate: rotation, y: lift, rotateY: tilt }}>
        {children}
      </motion.span>
      {burst > 0 && !reduced && <span key={burst} className="spin-burst" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ rotate: i * 30 + "deg" }} />)}
      </span>}
      <span className="spin-hint" aria-hidden><RotateCw size={15} /> Spin</span>
    </button>
  </div>;
}
