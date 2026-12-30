"use client";

import { useEffect, useRef } from "react";

// The Amstelveen-mall watch face, running on the visitor's time: the red second hand stands still, and the numbers
// turn back under it, one mark every second. The pictures, their places and the small spring at the end of each step
// are those of the watch face itself, on a dial of 450 x 450.
const LAYERS = [
  { file: "dial", box: [0, 0, 450, 450] },
  { file: "numbers", box: [0, 0, 450, 450], turn: "numbers" },
  { file: "hour-shadow", box: [207, 82, 40, 292], turn: "hour" },
  { file: "minute-shadow", box: [208, 19, 40, 420], turn: "minute" },
  { file: "hour", box: [205, 79, 40, 292], turn: "hour" },
  { file: "minute", box: [205, 15, 40, 420], turn: "minute" },
  { file: "second-shadow", box: [213, 4, 30, 315] },
  { file: "second", box: [210, 0, 30, 315] },
];

const percent = (value: number) => `${(value / 450) * 100}%`;

export default function LiveDial({ className = "" }: { className?: string }) {
  const dial = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const start = Math.floor(Date.now() / 60000) * 60; // so that the numbers never have to spin back to zero
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const now = new Date();
      const seconds = still.matches ? 0 : now.getSeconds();
      const minutes = now.getMinutes() + seconds / 60;
      const turned = still.matches ? 0 : Math.floor(now.getTime() / 1000) - start;
      const style = dial.current?.style;
      style?.setProperty("--numbers", `${turned * -6}deg`);
      style?.setProperty("--minute", `${minutes * 6}deg`);
      style?.setProperty("--hour", `${((now.getHours() % 12) + minutes / 60) * 30}deg`);
      timer = setTimeout(tick, 1000 - now.getMilliseconds());
    }
    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={dial} role="img" aria-label="The watch face, running on your time" className={`live-dial ${className}`}>
      {LAYERS.map(({ file, box: [left, top, width, height], turn }) => (
        <img
          key={file}
          src={`/images/projects/amstelveen-mall/live-${file}.webp`}
          alt=""
          style={{
            left: percent(left),
            top: percent(top),
            width: percent(width),
            height: percent(height),
            rotate: turn && `var(--${turn})`,
          }}
          data-turn={turn}
        />
      ))}
    </div>
  );
}
