"use client";

import Image from "next/image";
import { type RefObject, useEffect, useRef } from "react";
import { project } from "@/lib/projects";

interface Props {
  /** The project to show; null when closed. */
  id: string | null;
  /** Where on the screen the panel grows from. */
  from: RefObject<DOMRect | null>;
  /** Ids for the previous and next buttons. */
  order: string[];
  onShow: (id: string) => void;
  onClose: () => void;
}

/** A project, opened from the bench. Closes with its button, Esc, a click outside or the phone's back button. */
export default function ProjectPanel({ id, from, order, onShow, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const isOpen = id !== null;

  useEffect(() => {
    const el = dialog.current;
    if (!el || !isOpen) return;
    el.showModal();
    const rect = from.current;
    if (rect && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const to = el.getBoundingClientRect();
      const x = rect.x + rect.width / 2 - (to.x + to.width / 2), y = rect.y + rect.height / 2 - (to.y + to.height / 2);
      el.animate(
        [{ transform: `translate(${x}px, ${y}px) scale(${rect.width / to.width}, ${rect.height / to.height})`, opacity: 0.3 }, { transform: "none", opacity: 1 }],
        { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    }
    // One step in the history, so that "back" closes the panel and not the site.
    window.history.pushState({ ...window.history.state, panel: true }, "");
    const onBack = () => onClose();
    window.addEventListener("popstate", onBack);
    return () => {
      window.removeEventListener("popstate", onBack);
      if (window.history.state?.panel) window.history.back();
      el.close();
    };
  }, [isOpen, from, onClose]);

  useEffect(() => {
    if (body.current) body.current.scrollTop = 0;
  }, [id]);

  const p = id === null ? null : project(id);
  const step = (by: number) => {
    const at = p ? order.indexOf(p.id) : -1;
    onShow(order[at < 0 ? 0 : (at + by + order.length) % order.length]);
  };
  return (
    <dialog
      ref={dialog}
      className="panel"
      aria-labelledby="panel-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {p && (
        <div className="sheet">
          <div className="bar">
            <button type="button" className="key dim" onClick={() => step(-1)}>Previous</button>
            <button type="button" className="key dim" onClick={() => step(1)}>Next</button>
            <button type="button" className="key" onClick={onClose}>Close</button>
          </div>
          <div className="body" ref={body} tabIndex={0} role="group" aria-labelledby="panel-title">
            <div className={"flow" in p || p.pixels ? "pic px" : "pic"}>
              <Image key={p.id} src={p.picture.src} width={p.picture.w} height={p.picture.h} alt={"alt" in p ? p.alt : ""} />
              {"note" in p && p.note && <span>{p.note}</span>}
            </div>
            <h2 id="panel-title">{p.title}</h2>
            <div className="tags">
              {"kind" in p ? (
                <>
                  <span className="tag">{p.kind}</span>
                  <span className={p.live ? "tag live" : "tag"}>{p.status}</span>
                  <span className="tag lock">Private code</span>
                </>
              ) : (
                <>
                  {p.live && <span className="tag live">Live</span>}
                  <span className="tag">Open code</span>
                </>
              )}
            </div>
            <p>{p.about}</p>
            {"flow" in p && (
              <>
                <ol className="flow" aria-label="How the parts connect">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
                <p>{p.how}</p>
              </>
            )}
            <dl>
              <dt>Tools</dt>
              <dd>{typeof p.tools === "string" ? p.tools : p.tools.join(", ")}</dd>
              {"worksWith" in p && p.worksWith.length > 0 && (
                <>
                  <dt>Works with</dt>
                  <dd className="with">
                    {p.worksWith.map((w) => <button type="button" key={w} onClick={() => onShow(w)}>{project(w).title}</button>)}
                  </dd>
                </>
              )}
            </dl>
            {(p.live || "code" in p) && (
              <div className="keys">
                {p.live && <a className="key" href={p.live}>Open the site</a>}
                {"code" in p && p.code.map((c) => <a className="key dim" href={c.href} key={c.href}>{c.label}</a>)}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
