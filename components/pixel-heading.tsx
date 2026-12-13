"use client";

import { useEffect, useRef, useState } from "react";

type Box = { x: number; y: number; w: number; h: number };
type Particle = { tx: number; ty: number; sx: number; sy: number; d: number; du: number; c: string; bi: number; k: number };

/**
 * "I build intelligent systems that ship."
 * Plays once on page load: every letter is sampled into pixels that start INSIDE their own letter
 * and snap into place left to right. The real <h1> text stays in the DOM (SEO, selection, a11y)
 * and fades in when the pixels finish. `onDone` fires when it has finished.
 */
export function PixelHeading({ onDone }: { onDone: () => void }) {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const htRef = useRef<HTMLSpanElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(onDone);
  const [fx, setFx] = useState(true); // while true the real text is hidden (CSS: h1.fx .ht)

  useEffect(() => { doneRef.current = onDone; }, [onDone]);

  useEffect(() => {
    const h1 = h1Ref.current, ht = htRef.current, fxc = fxRef.current;
    const fc = fxc?.getContext("2d");
    if (!h1 || !ht || !fxc || !fc) return;

    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true, playing = false, tok = 0, raf = 0, startTimer = 0, lastW = window.innerWidth;

    const reveal = () => {
      if (!alive) return;
      setFx(false);
      fxc.classList.add("off");
      doneRef.current();
    };

    const build = () => {
      const r = h1.getBoundingClientRect(), cs = getComputedStyle(h1), PAD = 12, fs = parseFloat(cs.fontSize);
      const cw = Math.ceil(r.width + PAD * 2), ch = Math.ceil(r.height + PAD * 2);
      const off = document.createElement("canvas");
      off.width = cw; off.height = ch;
      const oc = off.getContext("2d", { willReadFrequently: true });
      if (!oc) throw new Error("no 2d context");
      oc.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const asc = oc.measureText("Mg").fontBoundingBoxAscent || fs * 0.95;

      // draw each letter exactly where the browser laid it out; remember each letter's box
      const gEl = ht.querySelector(".g");
      const gl = gEl ? (gEl.textContent ?? "").replace(/\s/g, "").length : 1;
      let gi = 0;
      // gradient end colours come from CSS (--fx-a / --fx-b) so light and dark mode can differ
      const readRGB = (name: string, fb: number[]) => {
        const v = cs.getPropertyValue(name).trim().split(",").map(Number);
        return v.length === 3 && v.every((x) => !isNaN(x)) ? v : fb;
      };
      const A = readRGB("--fx-a", [4, 91, 150]), B = readRGB("--fx-b", [59, 130, 246]);
      const boxes: Box[] = [];
      const walker = document.createTreeWalker(ht, NodeFilter.SHOW_TEXT), rg = document.createRange();
      let n: Node | null;
      while ((n = walker.nextNode())) {
        const isG = !!n.parentElement?.classList.contains("g"), t = n.nodeValue ?? "";
        for (let i = 0; i < t.length; i++) {
          if (/\s/.test(t[i])) continue;
          let col = cs.color;
          if (isG) {
            const f = gl > 1 ? gi / (gl - 1) : 0; // blue gradient across "intelligent systems"
            col = `rgb(${Math.round(A[0] + (B[0] - A[0]) * f)},${Math.round(A[1] + (B[1] - A[1]) * f)},${Math.round(A[2] + (B[2] - A[2]) * f)})`;
            gi++;
          }
          rg.setStart(n, i); rg.setEnd(n, i + 1);
          const b = rg.getBoundingClientRect();
          if (!b.width) continue;
          boxes.push({ x: b.left - r.left + PAD, y: b.top - r.top + PAD, w: b.width, h: b.height });
          oc.fillStyle = col;
          oc.fillText(t[i], b.left - r.left + PAD, b.top - r.top + PAD + asc);
        }
      }

      // sample the drawn text into pixels (step grows if there would be too many)
      const data = oc.getImageData(0, 0, cw, ch).data;
      let step = Math.max(2, Math.round(fs / 32));
      let P: Particle[];
      do {
        P = [];
        const half = step >> 1;
        for (let y = 0; y < ch; y += step)
          for (let x = 0; x < cw; x += step) {
            const xx = Math.min(cw - 1, x + half), yy = Math.min(ch - 1, y + half), i = (yy * cw + xx) * 4;
            if (data[i + 3] > 110)
              P.push({
                tx: x, ty: y, sx: 0, sy: 0, bi: 0, k: 0, d: 0, du: 0,
                c: `rgb(${(data[i] >> 3) << 3},${(data[i + 1] >> 3) << 3},${(data[i + 2] >> 3) << 3})`,
              });
          }
        if (P.length > 9000) step++;
      } while (P.length > 9000);

      // each pixel belongs to ONE letter, starts inside that letter, letters form left -> right
      const G: Particle[][] = [];
      P.forEach((p) => {
        let bi = boxes.findIndex((b) => p.tx >= b.x - 1 && p.tx <= b.x + b.w + 1 && p.ty >= b.y - 2 && p.ty <= b.y + b.h + 2);
        if (bi < 0) {
          let m = 1e9;
          boxes.forEach((b, j) => {
            const d = Math.hypot(p.tx - (b.x + b.w / 2), p.ty - (b.y + b.h / 2));
            if (d < m) { m = d; bi = j; }
          });
        }
        p.bi = bi;
        (G[bi] ||= []).push(p);
        p.d = bi * 55 + Math.random() * 260;
        p.du = 700 + Math.random() * 350;
      });
      P.forEach((p) => {
        const g = G[p.bi], q = g[(Math.random() * g.length) | 0];
        p.sx = q.tx; p.sy = q.ty;
      });

      const buckets = new Map<string, Particle[]>(); // drawn by colour = few fillStyle changes
      P.forEach((p) => {
        const list = buckets.get(p.c);
        if (list) list.push(p); else buckets.set(p.c, [p]);
      });
      return { P, buckets, step, cw, ch, PAD, tmax: Math.max(...P.map((p) => p.d + p.du)) + 60 };
    };

    const play = () => {
      if (!alive || playing) return;
      if (RM) { reveal(); return; }
      let B: ReturnType<typeof build>;
      try { B = build(); } catch { reveal(); return; }
      if (!B.P.length) { reveal(); return; }
      playing = true;
      const my = ++tok;
      const { P, buckets, step, cw, ch, PAD, tmax } = B;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxc.style.left = fxc.style.top = `${-PAD}px`;
      fxc.style.width = `${cw}px`; fxc.style.height = `${ch}px`;
      fxc.width = cw * dpr; fxc.height = ch * dpr;
      fc.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxc.style.transition = "none"; fxc.classList.remove("off"); void fxc.offsetWidth; fxc.style.transition = "";

      const fly = getComputedStyle(h1).getPropertyValue("--fx-fly").trim() || "#045B96"; // colour of pixels in flight
      const t0 = performance.now();
      const frame = (now: number) => {
        if (my !== tok) return;
        const t = now - t0;
        fc.globalCompositeOperation = "destination-out"; // soft trails
        fc.fillStyle = "rgba(0,0,0,.35)"; fc.fillRect(0, 0, cw, ch);
        fc.globalCompositeOperation = "source-over";
        P.forEach((p) => { p.k = (t - p.d) / p.du; });
        fc.globalAlpha = 1; fc.fillStyle = fly;
        for (const p of P)
          if (p.k > 0 && p.k < 1 && Math.random() > 0.18) { // in flight, ease in-out, snapped to the pixel grid
            const e = p.k < 0.5 ? 4 * p.k ** 3 : 1 - Math.pow(-2 * p.k + 2, 3) / 2;
            fc.fillRect(Math.round((p.sx + (p.tx - p.sx) * e) / step) * step, Math.round((p.sy + (p.ty - p.sy) * e) / step) * step, step, step);
          }
        buckets.forEach((arr, c) => { // arrived
          fc.fillStyle = c;
          for (const p of arr) if (p.k >= 1) fc.fillRect(p.tx, p.ty, step, step);
        });
        if (t > tmax) { playing = false; reveal(); return; }
        raf = requestAnimationFrame(frame);
      };
      frame(t0);
    };

    // wait for the fonts so the pixels match the real text; the name slides in first
    const fonts = document.fonts
      ? Promise.all([document.fonts.load('400 64px "Instrument Serif"'), document.fonts.load("700 20px Archivo")])
      : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 2500))])
      .catch(() => undefined)
      .then(() => {
        if (alive) startTimer = window.setTimeout(() => requestAnimationFrame(play), 350);
      });

    // if the layout changes while playing, just show the real text
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      if (playing) { tok++; cancelAnimationFrame(raf); playing = false; reveal(); }
    };
    window.addEventListener("resize", onResize);

    return () => {
      alive = false; tok++;
      cancelAnimationFrame(raf); clearTimeout(startTimer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <h1
      ref={h1Ref}
      className={`${fx ? "fx " : ""}relative mx-auto w-full max-w-5xl text-balance font-[Instrument_Serif,serif] text-[clamp(2.75rem,7vw,6.5rem)] font-normal leading-[0.98] tracking-[-0.035em] text-slate-950 dark:text-white`}
    >
      <span className="ht" ref={htRef}>
        I build <span className="g">intelligent systems</span> that ship.
      </span>
      <canvas ref={fxRef} className="fxc off" aria-hidden="true" />
    </h1>
  );
}