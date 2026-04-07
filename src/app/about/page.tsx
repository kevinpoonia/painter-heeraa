"use client";
import React from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import { useWindowSize } from "@/hooks/useWindowSize";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";

export default function AboutPage() {
  const { width } = useWindowSize();
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isMobile = mounted ? width < 968 : false;

  return (
    <>
      <Section>
        <div className="container responsive-about" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "6rem", alignItems: "center" }}>
          <div className="about-image" style={{ position: "relative", height: isMobile ? "400px" : "600px", borderRadius: "32px", overflow: "hidden" }}>
             <Image 
               src="/images/cafe_graffiti.jpg" 
               alt="Artist at Work" 
               fill 
               style={{ objectFit: "cover" }} 
               sizes="(max-width: 768px) 100vw, 50vw"
             />
          </div>
          <div>
            <span className="section-tag">Our History</span>
            <Reveal>
              <h2 style={{ fontSize: "var(--fs-h2)", margin: "1.5rem 0" }}>Born in the <span className="brand-accent">Streets</span>, Refined in the <span className="brand-accent">Studio</span></h2>
            </Reveal>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
              FastArt Pro emerged in 2016 from a small collective of graffiti artists in Noida. Today, we are India's leading wall-art brand, balancing the raw energy of urban culture with the meticulous precision of fine art commissions.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
               <div>
                  <h4 style={{ color: "var(--accent-gold)" }}>Precision</h4>
                  <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>Industrial grade pigments and digital spatial mapping.</p>
               </div>
               <div>
                  <h4 style={{ color: "var(--accent-gold)" }}>Velocity</h4>
                  <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>Rapid deployment without compromising artistic soul.</p>
               </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-dark">
        <div className="container tac">
          <Reveal>
            <h2 style={{ fontSize: "3rem", marginBottom: "4rem" }}>Our Artistic <span className="brand-accent">DNA</span></h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "4rem" }}>
            {[
              { title: "No Compromise", desc: "We use only industrial-grade, weather-resistant pigments and UV protective coatings." },
              { title: "Precision First", desc: "Every mural is previewed via digital mockups before a single stroke is applied." },
              { title: "Client Focused", desc: "We don't just paint; we consult on spatial psychology and brand impact." }
            ].map(v => (
              <div key={v.title}>
                <h3 style={{ marginBottom: "1rem", color: "var(--accent-gold)" }}>{v.title}</h3>
                <p style={{ opacity: 0.6, fontSize: "0.9rem" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
