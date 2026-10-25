"use client";

import { Fragment, useEffect, useRef, type PointerEvent } from "react";

const TEXT = "AI/ML Engineer · Data Scientist · Observer";
const TOKENS = TEXT.split(" ");

/** On page load the box scans "letters" one by one, or "words" one by one. */
const SCAN_MODE: "letters" | "words" = "letters";

/**
 * Subtitle with a camera-style detection box.
 * - once `ready` flips true the box locks onto each letter (or word, see SCAN_MODE) in turn
 * - afterwards it follows whichever LETTER you hover / click / touch (label shows the letter and its size)
 */
export function DetectSubtitle({ ready }: { ready: boolean }) {
  const subRef = useRef<HTMLParagraphElement>(null);
  const detRef = useRef<HTMLSpanElement>(null);
  const labRef = useRef<HTMLElement>(null);
  const tagRef = useRef<HTMLElement>(null);
  const cur = useRef<HTMLElement | null>(null);
  const hotEls = useRef<HTMLElement[]>([]);
  const hideT = useRef(0);
  const timers = useRef<number[]>([]);
  const scanning = useRef(false);
  const scanned = useRef(false);

  // letters that get the smooth font morph (one letter, or every letter of a detected word)
  const setHot = (els: HTMLElement[]) => {
    hotEls.current.forEach((e) => e.classList.remove("hot"));
    els.forEach((e) => e.classList.add("hot"));
    hotEls.current = els;
  };

  const lock = (el: HTMLElement, kind: "w" | "c") => {
    const sub = subRef.current, det = detRef.current, lab = labRef.current, tag = tagRef.current;
    if (!sub || !det || !lab || !tag || el === cur.current) return;
    clearTimeout(hideT.current);
    const first = !det.classList.contains("on");
    if (first) det.style.transition = "none"; // appear in place, don't glide in from the corner
    cur.current = el;
    setHot(kind === "w" ? Array.from(el.querySelectorAll<HTMLElement>(".c")) : [el]);
    const sr = sub.getBoundingClientRect(), b = el.getBoundingClientRect();
    const px = kind === "w" ? 6 : 3, py = kind === "w" ? 4 : 2;
    det.style.left = `${b.left - sr.left - px}px`;
    det.style.top = `${b.top - sr.top - py}px`;
    det.style.width = `${b.width + px * 2}px`;
    det.style.height = `${b.height + py * 2}px`;
    lab.textContent = `${el.textContent}${kind === "w" ? "  " : " ▪ "}${Math.round(b.width)} × ${Math.round(b.height)}`;
    tag.textContent = kind === "w" ? "W" : "A";
    if (first) { void det.offsetWidth; det.style.transition = ""; }
    det.classList.add("on");
    det.classList.remove("pulse"); void det.offsetWidth; det.classList.add("pulse");
  };

  const hide = () => {
    setHot([]);
    cur.current = null;
    detRef.current?.classList.remove("on");
  };

  const cancelScan = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    scanning.current = false;
  };

  const at = (e: PointerEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    if (el?.classList.contains("c")) {
      if (scanning.current) cancelScan(); // the visitor took over
      lock(el, "c");
    }
  };

  const up = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") { // touch: keep the box for a moment
      clearTimeout(hideT.current);
      hideT.current = window.setTimeout(hide, 1200);
    }
  };

  // page load: after the heading has formed, lock onto each letter (or word) in turn
  useEffect(() => {
    if (!ready || scanned.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // hover still works
    const t = window.setTimeout(() => {
      const sub = subRef.current;
      if (!sub) return;
      scanned.current = true; scanning.current = true;
      const words = SCAN_MODE === "words";
      const STEP = words ? 800 : 200; // ms per step
      const targets = Array.from(sub.querySelectorAll<HTMLElement>(words ? ".w" : ".c")); // DOM order = left to right
      targets.forEach((t, i) => timers.current.push(window.setTimeout(() => lock(t, words ? "w" : "c"), i * STEP)));
      timers.current.push(window.setTimeout(() => { if (scanning.current) { scanning.current = false; hide(); } }, targets.length * STEP + 500));
    }, 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // lock every letter to its normal width so the hover font never pushes the other letters around
  useEffect(() => {
    document.fonts.ready.then(() => {
      const sub = subRef.current;
      if (!sub) return;
      const fs = parseFloat(getComputedStyle(sub).fontSize) || 16;
      const cs = Array.from(sub.querySelectorAll<HTMLElement>(".c"));
      const ws = cs.map((c) => c.getBoundingClientRect().width);
      cs.forEach((c, i) => { c.style.width = `${ws[i] / fs}em`; });
    });
  }, []);

  useEffect(() => () => { cancelScan(); clearTimeout(hideT.current); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <p
      ref={subRef}
      className={`sub${ready ? " in" : ""}`}
      onPointerMove={at}
      onPointerDown={at}
      onPointerUp={up}
      onPointerLeave={hide}
      onPointerCancel={hide}
    >
      <span className="sr">{TEXT}</span>
      <span className="chars" aria-hidden="true">
        {TOKENS.map((t, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            {t === "·" ? (
              <span className="dt">·</span>
            ) : (
              <span className="w">
                {[...t].map((ch, j) => (
                  <span className="c" key={j}>{ch}</span>
                ))}
              </span>
            )}
          </Fragment>
        ))}
      </span>
      <span className="det" ref={detRef}>
        <i ref={labRef} />
        <b ref={tagRef} />
      </span>
    </p>
  );
}