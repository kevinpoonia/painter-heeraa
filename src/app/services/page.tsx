"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useWindowSize } from "@/hooks/useWindowSize";
import { SERVICES } from "@/lib/data";
import Magnetic from "@/components/ui/Magnetic";

export default function ServicesPage() {
  const { width } = useWindowSize();
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isMobile = mounted ? width < 600 : false;

  const services = SERVICES;

  return (
    <>
      <Section style={{ padding: "12rem 0 6rem" }}>
        <div className="container" style={{ textAlign: "center", marginBottom: "8rem" }}>
          <span className="section-tag">Our Expertise</span>
          <h1 className="staggered-title" style={{ wordBreak: "break-word" }}><span>Signature</span><span className="brand-accent">Services</span></h1>
          <p style={{ maxWidth: "700px", margin: "2rem auto", color: "var(--text-secondary)", fontSize: "1.1rem" }}>
            FastArt Pro isn't just a studio; it's a technical partner for spatial identity. We combine fine-art craftsmanship with industrial-grade durability.
          </p>
        </div>

        <div className="container responsive-services" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))", gap: "2rem" }}>
          {services.map((s) => (
            <div key={s.slug} style={{ position: "relative", borderRadius: "32px", overflow: "hidden", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-subtle)" }}>
              <div style={{ position: "relative", height: "300px" }}>
                <Image 
                  src={s.image} 
                  alt={s.title} 
                  fill 
                  style={{ objectFit: "cover" }} 
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div style={{ padding: "3rem" }}>
                <h3 style={{ fontSize: "2rem", marginBottom: "1rem" }}>{s.title}</h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: "2rem", fontSize: "0.95rem", lineHeight: 1.7 }}>{s.description}</p>
                <div style={{ display: "grid", gap: "1rem", marginBottom: "3rem" }}>
                   <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", fontSize: "0.8rem", fontWeight: 700, opacity: 0.8 }}><CheckCircle size={16} /> 10-Year Fade Guarantee</div>
                   <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", fontSize: "0.8rem", fontWeight: 700, opacity: 0.8 }}><CheckCircle size={16} /> Digital Spatial Analysis</div>
                </div>
                 <Magnetic>
                  <Link href={`/services/${s.slug}`} className="btn-v2" style={{ backgroundColor: "var(--bg-dark)", color: "#fff", width: "100%", justifyContent: "center" }}>
                    Learn More <ArrowRight size={18} />
                  </Link>
                </Magnetic>
              </div>
            </div>
          ))}
        </div>
        <style jsx>{`
          .responsive-services { transition: all 0.3s ease; }
        `}</style>
      </Section>
    </>
  );
}
