"use client";
import { useEffect, useState } from "react";

export default function Counter({ value, duration = 2000 }) {
  const target = parseInt(value, 10);
  const suffix = value.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame, start;
    const tick = (time) => {
      start ??= time;
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}
