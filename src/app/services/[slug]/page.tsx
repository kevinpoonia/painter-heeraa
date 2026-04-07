"use client";
import React, { use } from "react";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import { CheckCircle, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { notFound } from "next/navigation";

export default function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Section>
        <div className="container responsive-service" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8rem", alignItems: "center" }}>
          <div>
            <span className="section-tag">Brand Expertise</span>
            <h1 className="staggered-title">
              <span>{service.title.split(' ')[0]}</span>
              <span className="brand-accent">{service.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "var(--text-secondary)", margin: "2rem 0" }}>
               {service.description}
            </p>
            <div style={{ display: "grid", gap: "1.5rem", marginBottom: "4rem" }}>
               {service.features.map(f => (
                 <div key={f} style={{ display: "flex", alignItems: "center", gap: "1rem", fontWeight: 700, fontSize: "0.9rem" }}>
                    <CheckCircle size={20} color="var(--accent-gold)" /> {f}
                 </div>
               ))}
            </div>
            <Link href="/contact" className="btn-v2" style={{ backgroundColor: "var(--bg-dark)", color: "#fff" }}>
               Start Your Project <ArrowRight size={18} />
            </Link>
          </div>
          <div className="service-image" style={{ position: "relative", height: "700px", borderRadius: "32px", overflow: "hidden" }}>
             <Image 
               src={service.image} 
               alt={service.title} 
               fill 
               style={{ objectFit: "cover" }} 
               sizes="(max-width: 768px) 100vw, 50vw"
             />
          </div>
        </div>
      </Section>

      <Section className="bg-dark">
         <div className="container tac">
            <h2 style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", marginBottom: "5rem" }}>The FastArt <span className="brand-accent">Protocol</span></h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "4rem" }}>
                {service.process.map(s => (
                  <div key={s.step}>
                    <span style={{ fontSize: "4rem", fontWeight: 900, opacity: 0.1, fontFamily: "var(--font-display)" }}>{s.step}</span>
                    <h3 style={{ margin: "1.5rem 0", color: "var(--accent-gold)" }}>{s.title}</h3>
                    <p style={{ opacity: 0.6, fontSize: "0.9rem" }}>{s.desc}</p>
                  </div>
                ))}
            </div>
         </div>
      </Section>

      <style jsx>{`
        @media (max-width: 968px) {
          .responsive-service { grid-template-columns: 1fr !important; gap: 4rem !important; }
          .service-image { height: 400px !important; order: -1; }
        }
      `}</style>
    </>
  );
}
