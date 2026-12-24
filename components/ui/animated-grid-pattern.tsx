"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface AnimatedGridPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: number;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
}

/** Grid with squares that slowly light up and fade out, see `grid-square` in globals.css */
export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 0,
  numSquares = 50,
  maxOpacity = 0.5,
  duration = 4,
  className,
  ...props
}: AnimatedGridPatternProps) {
  const id = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [squares, setSquares] = useState<[number, number][]>([]);

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setSquares(
        Array.from({ length: numSquares }, () => [
          Math.floor((Math.random() * contentRect.width) / width),
          Math.floor((Math.random() * contentRect.height) / height),
        ])
      );
    });
    observer.observe(containerRef.current!);
    return () => observer.disconnect();
  }, [numSquares, width, height]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full overflow-hidden",
        className
      )}
      {...props}
    >
      <svg className="absolute h-full w-full">
        <defs>
          <pattern
            id={id}
            width={width}
            height={height}
            patternUnits="userSpaceOnUse"
            x={x}
            y={y}
          >
            <path
              d={`M.5 ${height}V.5H${width}`}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.1"
              strokeDasharray={strokeDasharray}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
        {squares.map(([column, row], index) => (
          <rect
            key={index}
            className="animate-grid-square"
            style={
              {
                "--opacity": maxOpacity,
                animationDuration: `${duration}s`,
                animationDelay: `${index * 0.1}s`,
              } as CSSProperties
            }
            width={width - 1}
            height={height - 1}
            x={column * width + 1}
            y={row * height + 1}
            fill="currentColor"
            strokeWidth="0"
          />
        ))}
      </svg>
    </div>
  );
}
