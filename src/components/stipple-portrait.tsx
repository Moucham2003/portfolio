"use client";

import { useEffect, useRef } from "react";

type Dot = { tx: number; ty: number; x: number; y: number; ox: number; oy: number; s: number; delay: number; blue: boolean };

/**
 * Draws a photo (or, without one, a monogram) as thousands of stipple dots.
 * The dots gather into the picture once on load, and part around the pointer.
 * Reduced motion: the finished picture is drawn straight away.
 */
export function StipplePortrait({
  src,
  fallbackText,
  className,
  label,
}: {
  src: string | null;
  fallbackText: string;
  className?: string;
  label: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let raf = 0;
    let start = 0;
    let cancelled = false;
    const pointer = { x: -999, y: -999, active: false };

    // Sample source darkness on a small offscreen canvas.
    const sample = (source: CanvasImageSource | null, sw: number, sh: number) => {
      const off = document.createElement("canvas");
      off.width = sw;
      off.height = sh;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.fillStyle = "#fff";
      o.fillRect(0, 0, sw, sh);
      if (source && source instanceof HTMLImageElement) {
        // cover-fit, biased toward the top where the face usually is
        const r = Math.max(sw / source.naturalWidth, sh / source.naturalHeight);
        const iw = source.naturalWidth * r;
        const ih = source.naturalHeight * r;
        o.filter = "grayscale(1) contrast(1.6) brightness(1.05)";
        o.drawImage(source, (sw - iw) / 2, (sh - ih) * 0.25, iw, ih);
      } else {
        o.fillStyle = "#111";
        o.font = `800 ${Math.round(sh * 0.5)}px ${getComputedStyle(document.body).fontFamily}`;
        o.textAlign = "center";
        o.textBaseline = "middle";
        o.fillText(fallbackText, sw / 2, sh * 0.54);
        // soft halo so the monogram sits in a cloud of dots
        const g = o.createRadialGradient(sw / 2, sh / 2, sw * 0.1, sw / 2, sh / 2, sw * 0.55);
        g.addColorStop(0, "rgba(17,17,17,0.18)");
        g.addColorStop(1, "rgba(17,17,17,0)");
        o.fillStyle = g;
        o.fillRect(0, 0, sw, sh);
      }
      return o.getImageData(0, 0, sw, sh).data;
    };

    const build = (source: HTMLImageElement | null) => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sw = 160;
      const sh = Math.round((160 * h) / w);
      const data = sample(source, sw, sh);
      const target = Math.round((w * h) / (source ? 7 : 16));
      const next: Dot[] = [];
      for (let tries = 0; tries < target * 8 && next.length < target; tries++) {
        const u = Math.random();
        const v = Math.random();
        const i = (Math.floor(v * sh) * sw + Math.floor(u * sw)) * 4;
        const lum = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255;
        // fade out toward the edges so the picture dissolves into the page
        const ex = (u - 0.5) / 0.5;
        const ey = (v - 0.45) / 0.58;
        const mask = Math.max(0, 1 - Math.pow(ex * ex + ey * ey, 2));
        const dark = Math.pow(1 - lum, source ? 1.05 : 1.35) * mask;
        if (Math.random() < dark) {
          const tx = u * w;
          const ty = v * h;
          const ang = Math.random() * Math.PI * 2;
          const dist = 60 + Math.random() * 160;
          next.push({
            tx,
            ty,
            x: tx,
            y: ty,
            ox: Math.cos(ang) * dist,
            oy: Math.sin(ang) * dist,
            s: 0.8 + dark * 1.2,
            delay: Math.random() * 0.5,
            blue: Math.random() < 0.04,
          });
        }
      }
      dots = next;
      start = performance.now();
      cancelAnimationFrame(raf);
      if (reduce) draw(1);
      else raf = requestAnimationFrame(frame);
    };

    const draw = (progress: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const local = Math.min(1, Math.max(0, (progress - d.delay) / (1 - 0.5)));
        const e = 1 - Math.pow(1 - local, 3);
        let x = d.tx + d.ox * (1 - e);
        let y = d.ty + d.oy * (1 - e);
        if (pointer.active && progress >= 1) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 46) {
            const push = (1 - dist / 46) * 14;
            x += (dx / (dist || 1)) * push;
            y += (dy / (dist || 1)) * push;
          }
        }
        // ease toward the computed spot so the parting feels soft
        d.x += (x - d.x) * 0.35;
        d.y += (y - d.y) * 0.35;
        ctx.globalAlpha = e;
        ctx.fillStyle = d.blue ? "#1f3dff" : "#111";
        ctx.fillRect(d.x, d.y, d.s, d.s);
      }
      ctx.globalAlpha = 1;
    };

    let settleFrames = 0;
    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / 1600);
      draw(progress);
      if (progress < 1 || pointer.active || settleFrames > 0) {
        if (!pointer.active && progress >= 1) settleFrames--;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.active = true;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = pointer.y = -999;
      settleFrames = 30; // let the dots drift back
    };

    let source: HTMLImageElement | null = null;
    const begin = () => {
      if (cancelled) return;
      if (!src) return build(null);
      const img = new Image();
      img.onload = () => {
        source = img;
        build(img);
      };
      img.onerror = () => build(null);
      img.src = src;
    };

    // Start once the canvas is on screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        io.disconnect();
        if (document.fonts?.ready) document.fonts.ready.then(begin);
        else begin();
      }
    });
    io.observe(canvas);

    let lastW = 0;
    const ro = new ResizeObserver(([entry]) => {
      const nw = Math.round(entry.contentRect.width);
      if (lastW && nw !== lastW && dots.length) build(source);
      lastW = nw;
    });
    ro.observe(canvas);

    if (fine && !reduce) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [src, fallbackText]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className={className} />;
}
