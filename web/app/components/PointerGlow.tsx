"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

// Tells CSS where the mouse is, for the soft light that follows it (.card in app/globals.css). Every [data-glow]
// element inside gets --x and --y, in pixels from its own corner. All of them, not only the one under the mouse:
// the edge of a neighbor lights up, too, when the mouse comes close to it.
function follow(event: PointerEvent<HTMLElement>) {
  const cards = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[data-glow]"));
  const boxes = cards.map((card) => card.getBoundingClientRect());
  cards.forEach((card, i) => {
    card.style.setProperty("--x", `${event.clientX - boxes[i].left}px`);
    card.style.setProperty("--y", `${event.clientY - boxes[i].top}px`);
  });
}

export default function PointerGlow({
  as: Tag = "ul",
  className,
  style,
  children,
}: {
  as?: "ul" | "div";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Tag className={`glow-group ${className ?? ""}`} style={style} onPointerMove={follow} onPointerDown={follow}>
      {children}
    </Tag>
  );
}
