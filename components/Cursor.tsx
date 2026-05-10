"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  let rx = 0, ry = 0;

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const x = e.clientX, y = e.clientY;
      if (dot.current) { dot.current.style.left = x + "px"; dot.current.style.top = y + "px"; }
      rx += (x - rx) * 0.13; ry += (y - ry) * 0.13;
    };
    let raf: number;
    const loop = () => {
      if (ring.current) { ring.current.style.left = rx + "px"; ring.current.style.top = ry + "px"; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move);
    const addBig = (e: Event) => { const el = e.target as HTMLElement; if (el.closest('.search-trigger')) { ring.current?.classList.add('search'); } else { ring.current?.classList.add('big'); } };
    const removeBig = () => { ring.current?.classList.remove('big','search'); };
    document.querySelectorAll("a,button,.card,.info-box").forEach(el => { el.addEventListener("mouseenter", addBig); el.addEventListener("mouseleave", removeBig); });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", move); };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" style={{position:"fixed",top:0,left:0}} />
      <div ref={ring} className="cursor-ring" style={{position:"fixed",top:0,left:0}} />
    </>
  );
}
