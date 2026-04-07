"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Section from "@/components/ui/Section";
import { useWindowSize } from "@/hooks/useWindowSize";
import { PORTFOLIO_ITEMS } from "@/lib/data";
import Magnetic from "@/components/ui/Magnetic";
import { X } from "lucide-react";

const items = PORTFOLIO_ITEMS;

export default function PortfolioPage() {
  const { width } = useWindowSize();
  const [mounted, setMounted] = React.useState(false);
  const [selectedItem, setSelectedItem] = useState<null | typeof items[0]>(null);
  
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const columns = mounted ? (width < 600 ? 1 : width < 968 ? 2 : 3) : 3;
  
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? items : items.filter(i => i.cat === filter);

  return (
    <Section>
      <div className="container">
        <div style={{ marginBottom: "6rem", textAlign: "center" }}>
          <span className="section-tag">Brand Proof</span>
          <h1 className="staggered-title" style={{ wordBreak: "break-word" }}><span>Curated</span><span className="brand-accent">Exhibits</span></h1>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "4rem", flexWrap: "wrap", padding: "0 1rem" }}>
          {["all", "mural", "graffiti", "interior", "canvas", "portrait"].map(cat => (
            <Magnetic key={cat}>
              <button 
                onClick={() => setFilter(cat)}
                style={{
                  padding: "0.8rem 2rem", borderRadius: "99px", border: "1px solid var(--border-strong)",
                  backgroundColor: filter === cat ? "var(--bg-dark)" : "transparent",
                  color: filter === cat ? "#fff" : "var(--text-secondary)",
                  fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em",
                  cursor: "pointer", transition: "all 0.3s"
                }}
              >
                {cat}
              </button>
            </Magnetic>
          ))}
        </div>

        <motion.div 
          layout
          style={{ columns: columns, columnGap: "1.5rem" }}
          className="masonry-wrap"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div 
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9, clipPath: "inset(100% 0 0 0)" }}
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setSelectedItem(item)}
                whileHover={{ 
                  rotateX: 5, 
                  rotateY: -5,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                style={{ 
                  breakInside: "avoid", 
                  marginBottom: "2rem", 
                  position: "relative", 
                  overflow: "hidden", 
                  borderRadius: "var(--radius-md)", 
                  cursor: "pointer",
                  perspective: "1000px"
                }}
              >
                <div style={{ position: "relative", width: "100%", overflow: "hidden", minHeight: "200px" }}>
                  <img src={item.img} alt={item.title} style={{ width: "100%", display: "block" }} />
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)", display: "flex", alignItems: "flex-end", padding: "2.5rem" }}
                  >
                    <div style={{ color: "#fff" }}>
                      <span style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.25em", color: "var(--accent-brand)", fontWeight: 800 }}>{item.cat}</span>
                      <h4 style={{ fontSize: "1.4rem", marginTop: "0.5rem" }}>{item.title}</h4>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.95)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem" }}
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{ position: "relative", maxWidth: "1200px", width: "100%", borderRadius: "24px", overflow: "hidden" }}
            >
              <button 
                onClick={() => setSelectedItem(null)}
                style={{ position: "absolute", top: "2rem", right: "2rem", backgroundColor: "#fff", border: "none", borderRadius: "50%", padding: "1rem", cursor: "pointer", zIndex: 10 }}
              >
                <X size={24} />
              </button>
              <img src={selectedItem.img} alt={selectedItem.title} style={{ width: "100%", height: "auto", maxHeight: "80vh", objectFit: "contain", display: "block", backgroundColor: "#000" }} />
              <div style={{ padding: "3rem", backgroundColor: "var(--bg-dark)", color: "#fff" }}>
                <span className="section-tag" style={{ color: "var(--accent-gold)" }}>{selectedItem.cat}</span>
                <h2 style={{ fontSize: "2.5rem", marginTop: "1rem" }}>{selectedItem.title}</h2>
                <p style={{ marginTop: "1rem", opacity: 0.6 }}>{selectedItem.description || "A masterstroke of technical and creative excellence."}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (max-width: 600px) {
          .container { padding: 0 1.5rem !important; }
        }
      `}</style>
    </Section>
  );
}
