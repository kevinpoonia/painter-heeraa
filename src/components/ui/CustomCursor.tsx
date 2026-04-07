"use client";
import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { Paintbrush } from "lucide-react";

export default function CustomCursor() {
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const outerX = useSpring(0, { stiffness: 400, damping: 25 });
  const outerY = useSpring(0, { stiffness: 400, damping: 25 });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setPosX(e.clientX);
      setPosY(e.clientY);
      outerX.set(e.clientX);
      outerY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement;
      const isClickable = target.closest("a, button") || 
                         window.getComputedStyle(target).cursor === "pointer";
      setIsPointer(!!isClickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [outerX, outerY]);

  if (!mounted) return null; // Wait for hydration if needed, but handled by parent usually

  return (
    <motion.div
      id="custom-cursor-brush"
      style={{ 
        x: outerX, y: outerY,
        display: isVisible ? "flex" : "none",
        position: "fixed", top: 0, left: 0, 
        pointerEvents: "none", zIndex: 99999,
        marginLeft: "-16px", marginTop: "-16px", // Center the 32px icon
        justifyContent: "center", alignItems: "center"
      }}
      animate={{
        scale: isPointer ? 1.2 : 1,
        rotate: isPointer ? -15 : 0,
        color: isPointer ? "var(--accent-gold)" : "var(--accent-brand)"
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Paintbrush size={32} strokeWidth={2.5} style={{ filter: "drop-shadow(0px 4px 12px rgba(0,0,0,0.5))" }} />
    </motion.div>
  );
}
