"use client";

import { useEffect, useState } from "react";

type Position = { x: number; y: number };

/**
 * Tracks normalized mouse position (-1 to 1 on each axis, centered at 0)
 * relative to the viewport. Useful for parallax and magnetic effects.
 */
export function useMousePosition() {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(event: MouseEvent) {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      setPosition({ x, y });
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return position;
}
