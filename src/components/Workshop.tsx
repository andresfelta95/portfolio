"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { project } from "@/lib/projects";
import { drawScene, H, loadMask, type Spot, spots, W } from "@/lib/scene";

const FRAME_MS = 90;

/** The workbench. Pointing at, tapping or tabbing to an object shows its project in the bar below. */
export default function Workshop() {
  const pan = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const over = useRef<Spot | null>(null);
  const [picked, setPicked] = useState<Spot | null>(null);

  const pick = (s: Spot) => {
    over.current = s;
    setPicked(s);
  };

  // The scene is wider than most screens: start in the middle.
  useEffect(() => {
    const center = () => {
      const el = pan.current;
      if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    };
    center();
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== width) {
        width = window.innerWidth;
        center();
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const el = canvas.current, g = el?.getContext("2d");
    if (!el || !g) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = 0, frame = 0, visible = true, gone = false;
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    seen.observe(el);
    loadMask().then((mask) => {
      const tick = (now: number) => {
        if (visible && now - last > FRAME_MS) {
          last = now;
          if (!calm.matches) frame++;
          drawScene(g, mask, frame, over.current);
        }
        raf = requestAnimationFrame(tick);
      };
      if (!gone) raf = requestAnimationFrame(tick);
    }, () => { /* without the mask the still picture stays */ });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      seen.disconnect();
    };
  }, []);

  const shown = picked && project(picked.id);
  return (
    <>
      <div className="pan" ref={pan}>
        <div className="shop">
          <Image
            src="/img/city.png"
            width={W}
            height={H}
            preload
            alt="Pixel-art workshop at night, high above a neon city with northern lights: a glowing server, an old oscilloscope, a robot arm soldering a circuit board, a small game machine, a big tube monitor, a hologram football, a locked vault, a graphics card, a guitar and neon signs."
          />
          <canvas ref={canvas} width={W} height={H} aria-hidden="true" />
          {spots.map((s) => {
            const [x0, y0, x1, y1] = s.box;
            return (
              <button
                key={s.id}
                type="button"
                id={`s-${s.id}`}
                aria-label={project(s.id).title}
                style={{ left: `${(x0 / W) * 100}%`, top: `${(y0 / H) * 100}%`, width: `${((x1 - x0 + 1) / W) * 100}%`, height: `${((y1 - y0 + 1) / H) * 100}%` }}
                onPointerEnter={() => pick(s)}
                onFocus={() => pick(s)}
                onClick={() => pick(s)}
              />
            );
          })}
        </div>
      </div>
      <div className="dock">
        <div className="in" aria-live="polite">
          {picked && shown ? (
            <>
              <h2>{shown.title}</h2>
              <p>{shown.about}</p>
              <a className="key" href={`#p-${picked.id}`}>See the project</a>
            </>
          ) : (
            <>
              <h2>Pick something up</h2>
              <p>Point at or tap anything on the bench. On a small screen, swipe sideways to look around.</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
