"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, animate } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SliderProps {
  children: React.ReactNode[];
  gap?: number;
}

export default function Slider({ children, gap = 32 }: SliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.scrollWidth - containerRef.current.offsetWidth);
      }
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [children]);

  const handleDragEnd = () => {
    const currentX = x.get();
    if (currentX > 0) {
      animate(x, 0, { type: "spring", stiffness: 300, damping: 30 });
    } else if (currentX < -width) {
      animate(x, -width, { type: "spring", stiffness: 300, damping: 30 });
    }
  };

  const shift = (dir: "left" | "right") => {
    const currentX = x.get();
    const step = 400; // Roughly one card width
    let nextX = dir === "left" ? currentX + step : currentX - step;
    
    // Bounds check
    if (nextX > 0) nextX = 0;
    if (nextX < -width) nextX = -width;
    
    animate(x, nextX, { type: "spring", stiffness: 150, damping: 20 });
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div style={{ display: "flex", gap: "1rem", position: "absolute", top: "-5rem", right: "5%" }}>
        <button 
          onClick={() => shift("left")}
          style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "1rem", borderRadius: "50%", cursor: "pointer" }}
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={() => shift("right")}
          style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "1rem", borderRadius: "50%", cursor: "pointer" }}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div style={{ overflow: "hidden", cursor: "grab", padding: "0 5%" }} ref={containerRef}>
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          onDragEnd={handleDragEnd}
          style={{ x: springX, display: "flex", gap: `${gap}px` }}
        >
          {children.map((child, i) => (
            <div key={i} style={{ flexShrink: 0 }}>
              {child}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
