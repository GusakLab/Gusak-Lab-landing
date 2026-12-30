"use client";

import type { AnimationEvent, PointerEvent, ReactNode } from "react";

// The moving parts of the hero that CSS cannot do alone.

// Where the mouse is: --x and --y in pixels for the light in the sky, --mx and --my from -0.5 to 0.5 for the scene,
// which leans a little toward the mouse.
function follow({ currentTarget, clientX, clientY }: PointerEvent<HTMLElement>) {
  const box = currentTarget.getBoundingClientRect();
  const x = clientX - box.left;
  const y = clientY - box.top;
  currentTarget.style.setProperty("--x", `${x}px`);
  currentTarget.style.setProperty("--y", `${y}px`);
  currentTarget.style.setProperty("--mx", (x / box.width - 0.5).toFixed(3));
  currentTarget.style.setProperty("--my", (y / box.height - 0.5).toFixed(3));
}

function straighten({ currentTarget }: PointerEvent<HTMLElement>) {
  currentTarget.style.setProperty("--mx", "0");
  currentTarget.style.setProperty("--my", "0");
}

// The icons circle the goose. At the end of every half turn an icon passes from its front to its back, or the other
// way round. elapsedTime tells which half it is, so nothing is lost when the browser skips a turn in the background.
function pass({ animationName, elapsedTime, target }: AnimationEvent<HTMLElement>) {
  if (animationName !== "orbit") return;
  const icon = target as HTMLElement;
  const halfTurns = Math.round(elapsedTime / parseFloat(getComputedStyle(icon).animationDuration));
  icon.dataset.side = halfTurns % 2 ? "back" : "front";
}

export default function HeroStage({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <header className={className} onPointerMove={follow} onPointerLeave={straighten} onAnimationIteration={pass}>
      {children}
    </header>
  );
}
