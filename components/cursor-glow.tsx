"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snapshotRef = useRef<HTMLCanvasElement | null>(null);
  const zoomModeRef = useRef(false);

  useEffect(() => {
    let mouse = { x: -100, y: -100 };
    let current = { x: -100, y: -100 };
    let frame = 0;
    let mounted = true;

    const size = 60;
    const zoom = 1.8;

    const move = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const enableZoom = () => {
      zoomModeRef.current = true;
      capturePage();
    };

    const disableZoom = () => {
      zoomModeRef.current = false;
    };

    async function capturePage() {
      try {
        const html2canvas = (await import("html2canvas")).default;

        const canvas = await html2canvas(document.body, {
          backgroundColor: null,
          scale: 1,
          useCORS: true,
          ignoreElements: (el) =>
            el.getAttribute("data-cursor-lens") === "true",
        });

        if (mounted) snapshotRef.current = canvas;
      } catch {}
    }

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", enableZoom);
    window.addEventListener("mouseup", disableZoom);

    const animate = () => {
      current.x += (mouse.x - current.x) * 0.22;
      current.y += (mouse.y - current.y) * 0.22;

      const dx = mouse.x - current.x;
      const dy = mouse.y - current.y;
      const speed = Math.min(Math.sqrt(dx * dx + dy * dy) / 120, 0.2);

      if (wrapRef.current) {
        wrapRef.current.style.left = `${current.x}px`;
        wrapRef.current.style.top = `${current.y}px`;
        wrapRef.current.style.transform = `translate(-50%, -50%) scale(${
          1 + speed
        }, ${1 - speed * 0.55})`;
      }

      const canvas = canvasRef.current;
      const snap = snapshotRef.current;

      if (canvas && snap && zoomModeRef.current) {
        canvas.width = size;
        canvas.height = size;

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, size, size);

          ctx.save();
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
          ctx.clip();

          const pageX = current.x + window.scrollX;
          const pageY = current.y + window.scrollY;
          const sourceSize = size / zoom;

          ctx.drawImage(
            snap,
            pageX - sourceSize / 2,
            pageY - sourceSize / 2,
            sourceSize,
            sourceSize,
            0,
            0,
            size,
            size
          );

          ctx.restore();
        }
      } else if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }

      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      mounted = false;
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", enableZoom);
      window.removeEventListener("mouseup", disableZoom);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      data-cursor-lens="true"
      className="pointer-events-none fixed z-[9999] h-[60px] w-[60px] overflow-hidden rounded-full bg-white/10 shadow-[0_0_20px_rgba(164,235,249,0.4)] backdrop-blur-[0.2px] transition-transform duration-150 ease-out will-change-transform"
      style={{
        boxShadow:
          "inset 6px 6px 14px rgba(255,255,255,0.72), inset -8px -8px 18px rgba(5,174,247,0.25), 0 0 20px rgba(164,235,249,0.4)",
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full rounded-full" />
      <span className="absolute left-3 top-3 h-3 w-3 rounded-full bg-white/80 blur-[0.5px]" />
    </div>
  );
}