"use client";
import React from "react";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { EXPERTISE } from "@/lib/data";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ExpertiseDetailPage() {
  const params = useParams();
  const expertise = EXPERTISE.find((e) => e.slug === params.slug);

  if (!expertise) return notFound();

  return (
    <Section>
      <div className="container">
        <Magnetic>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "4rem", fontWeight: 800, fontSize: "0.8rem", color: "var(--accent-brand)" }}>
            <ArrowLeft size={16} /> BACK TO STUDIO
          </Link>
        </Magnetic>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }} className="stack-on-mobile">
          <div style={{ position: "sticky", top: "120px" }}>
            <span className="section-tag">{expertise.cat}</span>
            <Reveal>
              <h1 style={{ fontSize: "clamp(3rem, 6vw, 5rem)", margin: "1.5rem 0", lineHeight: 1 }}>{expertise.title}</h1>
            </Reveal>
            <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "3rem" }}>
              {expertise.desc}
            </p>

            <div style={{ display: "grid", gap: "2rem" }}>
              {expertise.details.map((detail, idx) => (
                <Reveal key={idx} delay={0.2 + idx * 0.1}>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <CheckCircle2 size={24} style={{ color: "var(--accent-gold)", flexShrink: 0 }} />
                    <span style={{ fontWeight: 600 }}>{detail}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <div style={{ marginTop: "5rem" }}>
              <Magnetic>
                <Link href="/contact" className="btn-v2" style={{ backgroundColor: "var(--bg-dark)", color: "#fff", padding: "1.2rem 3rem", borderRadius: "99px", fontWeight: 800 }}>
                  Start a Consultation
                </Link>
              </Magnetic>
            </div>
          </div>

          <div style={{ position: "relative", height: "80vh", borderRadius: "32px", overflow: "hidden" }}>
            <Image 
              src={expertise.img} 
              alt={expertise.title} 
              fill 
              style={{ objectFit: "cover" }} 
              sizes="(max-width: 968px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
