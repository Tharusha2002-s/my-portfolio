"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/utils/pointer";

const GAP = 30;
const REACH = 170;

/** A quiet dot grid behind the hero whose dots swell towards the pointer. */
export default function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !area || !context) return;

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0, strength: 0 };
    let targetStrength = 0;
    let frame = 0;

    const draw = () => {
      const styles = getComputedStyle(document.documentElement);
      const ratio = Math.min(window.devicePixelRatio, 2);
      const { width, height } = canvas.getBoundingClientRect();
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      const near: [number, number, number][] = [];
      context.fillStyle = styles.getPropertyValue("--line-strong");
      context.globalAlpha = 0.45;
      for (let x = GAP / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          const pull = Math.max(0, 1 - Math.hypot(x - eased.x, y - eased.y) / REACH) * eased.strength;
          if (pull > 0.01) near.push([x, y, pull]);
          else context.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
      context.fillStyle = styles.getPropertyValue("--accent");
      for (const [x, y, pull] of near) {
        context.globalAlpha = 0.3 + pull * 0.6;
        context.beginPath();
        context.arc(x, y, 0.9 + pull * 2.6, 0, Math.PI * 2);
        context.fill();
      }
    };

    // Runs only while the dots are catching up with the pointer, then stops.
    const step = () => {
      eased.x += (pointer.x - eased.x) * 0.16;
      eased.y += (pointer.y - eased.y) * 0.16;
      eased.strength += (targetStrength - eased.strength) * 0.1;
      draw();
      const settled =
        Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) < 0.5 &&
        Math.abs(targetStrength - eased.strength) < 0.01;
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      if (targetStrength === 0 && eased.strength < 0.02) Object.assign(eased, pointer);
      targetStrength = 1;
      wake();
    };
    const onLeave = () => {
      targetStrength = 0;
      wake();
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      draw();
    });
    resize.observe(canvas);
    const themeChange = new MutationObserver(draw);
    themeChange.observe(document.documentElement, { attributeFilter: ["data-theme", "data-accent"] });
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      themeChange.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
    />
  );
}
