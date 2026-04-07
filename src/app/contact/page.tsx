"use client";
import React from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import { Send, Phone, MapPin, Globe, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";

export default function ContactPage() {
  return (
    <Section>
      <div className="container responsive-contact" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "8rem" }}>
        <div>
          <span className="section-tag">Start the Dialogue</span>
          <Reveal>
            <h1 className="staggered-title"><span>Let's</span><span className="brand-accent">Create</span></h1>
          </Reveal>
          <p style={{ margin: "2rem 0 4rem", color: "var(--text-secondary)" }}>
            Ready to define your space? Our team is available for luxury residential, corporate, and event commissions across Noida & NCR.
          </p>
          
          <div style={{ display: "grid", gap: "3rem" }}>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              <div style={{ background: "var(--bg-secondary)", padding: "1rem", borderRadius: "12px" }}><MapPin size={24} /></div>
              <div><b>Studio</b><p style={{ opacity: 0.6 }}><a href="https://maps.google.com/?q=Gaur+City+Mall,+Noida,+UP" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>Gaur City Mall, Noida, UP</a></p></div>
            </div>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              <div style={{ background: "var(--bg-secondary)", padding: "1rem", borderRadius: "12px" }}><Phone size={24} /></div>
              <div><b>Direct</b><p style={{ opacity: 0.6 }}><a href="tel:+917840800009" style={{ textDecoration: "none", color: "inherit" }}>+91-7840800009</a></p></div>
            </div>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              <div style={{ background: "var(--bg-secondary)", padding: "1rem", borderRadius: "12px" }}><Mail size={24} /></div>
              <div><b>Email</b><p style={{ opacity: 0.6 }}><a href="mailto:fastartpro0009@gmail.com" style={{ textDecoration: "none", color: "inherit" }}>fastartpro0009@gmail.com</a></p></div>
            </div>
            <div style={{ position: "relative", minHeight: "600px", borderRadius: "32px", overflow: "hidden" }}>
              <Image 
                src="/images/pub_graffiti.jpg" 
                alt="Contact" 
                fill 
                style={{ objectFit: "cover" }} 
                sizes="100vw"
              />
            </div>
          </div>
        </div>

        <div style={{ background: "#fff", padding: "4rem", borderRadius: "32px", border: "1px solid var(--border-strong)", boxShadow: "0 20px 60px rgba(0,0,0,0.05)" }}>
           <h3 style={{ marginBottom: "3rem", fontSize: "1.5rem" }}>Brand Inquiry Form</h3>
           <form style={{ display: "grid", gap: "2rem" }}>
              <div style={{ display: "grid", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase" }}>Full Name</label>
                <input type="text" placeholder="Rahul Sharma" style={{ padding: "1rem", borderRadius: "8px", border: "1px solid var(--border-strong)", outline: "none" }} />
              </div>
              <div style={{ display: "grid", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase" }}>Phone/WhatsApp</label>
                <input type="tel" placeholder="+91" style={{ padding: "1rem", borderRadius: "8px", border: "1px solid var(--border-strong)", outline: "none" }} />
              </div>
              <div style={{ display: "grid", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase" }}>Project Details</label>
                <textarea rows={4} placeholder="Describe the wall size, theme, and location..." style={{ padding: "1rem", borderRadius: "8px", border: "1px solid var(--border-strong)", outline: "none", resize: "none" }} />
              </div>
              <Magnetic>
                <button type="submit" className="btn-v2" style={{ backgroundColor: "var(--bg-dark)", color: "#fff", width: "100%", justifyContent: "center" }}>
                  Send Brief <Send size={18} style={{ marginLeft: "1rem" }} />
                </button>
              </Magnetic>
           </form>
        </div>
      </div>
    </Section>
  );
}
