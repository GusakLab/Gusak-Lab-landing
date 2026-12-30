"use client";

import { useRef, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";

// The screenshots of a project. A click opens them in full size over the page: swipe, use the arrow keys or the
// buttons to go through them. Without JavaScript the links open the pictures themselves.

export type Picture = {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

type Shape = "phone" | "wide" | "dial";

const FRAME: Record<Shape, string> = { phone: "phone", wide: "gallery-wide", dial: "watch" };

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
      <path d={d} />
    </svg>
  );
}

export default function Gallery({ pictures, shape }: { pictures: Picture[]; shape: Shape }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLUListElement>(null);

  function open(event: MouseEvent, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; // a new tab or window
    event.preventDefault();
    dialog.current?.showModal();
    const { current } = strip;
    current?.scrollTo({ left: index * current.clientWidth, behavior: "instant" });
  }

  function go(step: number) {
    const { current } = strip;
    if (!current) return;
    const last = pictures.length - 1;
    const index = Math.round(current.scrollLeft / current.clientWidth) + step;
    // From the last picture back to the first, and the other way round
    current.scrollTo({ left: (index < 0 ? last : index > last ? 0 : index) * current.clientWidth });
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    go(step);
  }

  // Everything around the picture closes the viewer.
  function onClick(event: MouseEvent) {
    if (!(event.target as Element).closest("img, button, figcaption")) dialog.current?.close();
  }

  return (
    <>
      <ul className={`gallery gallery-${shape}`}>
        {pictures.map(({ caption, alt, ...image }, i) => (
          <li key={image.src} className="reveal" style={{ "--i": i } as CSSProperties}>
            <a href={image.src} onClick={(event) => open(event, i)} className="gallery-link">
              <figure>
                <div className={FRAME[shape]}>
                  <img {...image} alt={alt} loading="lazy" />
                </div>
                <figcaption className="mt-5 text-sm leading-snug text-ink-soft">{caption}</figcaption>
              </figure>
            </a>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} aria-label="Screenshots" className={`viewer viewer-${shape}`} onKeyDown={onKeyDown} onClick={onClick}>
        <button type="button" onClick={() => dialog.current?.close()} className="viewer-button right-4 top-4">
          <Icon d="M6 6l12 12M18 6L6 18" />
          <span className="sr-only">Close</span>
        </button>
        <ul ref={strip} className="viewer-strip" tabIndex={0}>
          {pictures.map(({ src, width, height, alt, caption }) => (
            <li key={src}>
              <figure>
                <img src={src} width={width} height={height} alt={alt} loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => go(-1)} className="viewer-button viewer-side left-4">
          <Icon d="M15 5l-7 7 7 7" />
          <span className="sr-only">Previous picture</span>
        </button>
        <button type="button" onClick={() => go(1)} className="viewer-button viewer-side right-4">
          <Icon d="M9 5l7 7-7 7" />
          <span className="sr-only">Next picture</span>
        </button>
      </dialog>
    </>
  );
}
