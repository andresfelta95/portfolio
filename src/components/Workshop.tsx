"use client";

import Image from "next/image";
import { type MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import ProjectPanel from "@/components/ProjectPanel";
import { project } from "@/lib/projects";
import { drawScene, loadMask, type Scene, type Spot, tall, wide } from "@/lib/scene";

const FRAME_MS = 90;
const ALT =
  "Pixel-art workshop at night, high above a neon city with northern lights: a glowing server, an old oscilloscope, a robot arm soldering a circuit board, a small game machine, a big tube monitor, a hologram football, a locked vault, a graphics card, a guitar and neon signs.";

interface BenchProps {
  scene: Scene;
  onPoint: (id: string) => void;
  onOpen: (id: string, from: DOMRect) => void;
}

/** One arrangement of the workshop. The style sheet shows the wide or the tall one. */
function Bench({ scene, onPoint, onOpen }: BenchProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const over = useRef<Spot | null>(null);

  useEffect(() => {
    const el = canvas.current, g = el?.getContext("2d");
    if (!el || !g) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = 0, frame = 0, visible = false, gone = false, asked = false, mask: Uint8Array | null = null;
    const tick = (now: number) => {
      raf = 0;
      if (!visible || !mask || gone) return;
      if (now - last > FRAME_MS) {
        last = now;
        if (!calm.matches) frame++;
        drawScene(g, scene, mask, frame, over.current);
      }
      raf = requestAnimationFrame(tick);
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(tick); };
    // The arrangement that is not in use is never visible, so it loads and draws nothing.
    const seen = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible && !asked) {
        asked = true;
        loadMask(scene).then((m) => { mask = m; run(); }, () => { /* the still picture stays */ });
      }
      run();
    });
    seen.observe(el);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      seen.disconnect();
    };
  }, [scene]);

  const point = (s: Spot) => {
    over.current = s;
    onPoint(s.id);
  };
  const open = (e: MouseEvent<HTMLAnchorElement>, s: Spot) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    point(s);
    onOpen(s.id, e.currentTarget.getBoundingClientRect());
  };

  const { w, h } = scene;
  return (
    <div className={`pan ${scene.name}`}>
      <div className="shop">
        <Image src={scene.picture} width={w} height={h} loading="lazy" fetchPriority="high" alt={ALT} />
        <canvas ref={canvas} width={w} height={h} aria-hidden="true" />
        {scene.spots.map((s) => {
          const [x0, y0, x1, y1] = s.box, bw = x1 - x0 + 1, bh = y1 - y0 + 1;
          return (
            // Without scripts this still jumps to the project further down.
            <a
              key={s.id}
              className="spot"
              href={`#p-${s.id}`}
              aria-haspopup="dialog"
              style={{ left: `${(x0 / w) * 100}%`, top: `${(y0 / h) * 100}%`, width: `${(bw / w) * 100}%`, height: `${(bh / h) * 100}%` }}
              onPointerEnter={() => point(s)}
              onFocus={() => point(s)}
              onClick={(e) => open(e, s)}
            >
              <span className="tagname" style={{ left: `${((s.tagAt[0] - x0) / bw) * 100}%`, top: `${((s.tagAt[1] - y0) / bh) * 100}%` }}>
                <span>{s.tag}</span>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

/** The workbench. Every object carries its name and opens its project in a panel. */
export default function Workshop() {
  const [pointed, setPointed] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const from = useRef<DOMRect | null>(null);

  const show = useCallback((id: string, rect: DOMRect | null) => {
    from.current = rect;
    setOpen(id);
  }, []);
  const close = useCallback(() => setOpen(null), []);

  const shown = pointed && project(pointed);
  return (
    <>
      <Bench scene={wide} onPoint={setPointed} onOpen={show} />
      <Bench scene={tall} onPoint={setPointed} onOpen={show} />
      <div className="dock">
        <div className="in">
          {shown ? (
            <>
              <h2>{shown.title}</h2>
              <p>{shown.about}</p>
              <button type="button" className="key" onClick={(e) => show(shown.id, e.currentTarget.getBoundingClientRect())}>Open project</button>
            </>
          ) : (
            <>
              <h2>Pick something up</h2>
              <p>Every object with a name tag opens a project.</p>
            </>
          )}
        </div>
      </div>
      <ProjectPanel id={open} from={from} order={wide.spots.map((s) => s.id)} onShow={setOpen} onClose={close} />
    </>
  );
}
