"use client";
import Link from "next/link";
import { Globe, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--bg-dark)", color: "var(--text-light)", padding: "8rem 0 4rem", borderTop: "1px solid var(--border-light)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "4rem" }}>
        {/* Brand Column */}
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "2rem", marginBottom: "1.5rem" }}>
            FastArt <span style={{ color: "var(--accent-brand)" }}>Pro</span>
          </h2>
          <p style={{ opacity: 0.6, fontSize: "0.9rem", lineHeight: 1.8, marginBottom: "2rem" }}>
            Noida's premier mural, wall art, and graffiti studio. Transforming architectural spaces into living stories since 2016.
          </p>
          <div style={{ display: "flex", gap: "1.2rem" }}>
            <Globe size={20} /> <Mail size={20} />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ textTransform: "uppercase", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.15em", marginBottom: "2rem" }}>Navigation</h4>
          <ul style={{ listStyle: "none", display: "grid", gap: "1rem", fontSize: "0.9rem", opacity: 0.7 }}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/blog">Brand Stories</Link></li>
            <li><Link href="/about">Our Studio</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 style={{ textTransform: "uppercase", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.15em", marginBottom: "2rem" }}>Expertise</h4>
          <ul style={{ listStyle: "none", display: "grid", gap: "1rem", fontSize: "0.9rem", opacity: 0.7 }}>
            <li><Link href="/services#mural-art">Mural Art</Link></li>
            <li><Link href="/services#graffiti">Graffiti Culture</Link></li>
            <li><Link href="/services#interior">Interior Bespoke</Link></li>
            <li><Link href="/services#canvas">Canvas Mastery</Link></li>
            <li><Link href="/services#corporate">Corporate Identity</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ textTransform: "uppercase", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.15em", marginBottom: "2rem" }}>Connect</h4>
          <ul style={{ listStyle: "none", display: "grid", gap: "1.5rem", fontSize: "0.9rem" }}>
            <li style={{ display: "flex", gap: "1rem", opacity: 0.8 }}>
              <MapPin size={18} /> <a href="https://maps.google.com/?q=Gaur+City+Mall,+Noida" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>Gaur City Mall, Noida</a>
            </li>
            <li style={{ display: "flex", gap: "1rem", opacity: 0.8 }}>
              <Phone size={18} /> <a href="tel:+917840800009" style={{ textDecoration: "none" }}>+91-7840800009</a>
            </li>
            <li style={{ display: "flex", gap: "1rem", opacity: 0.8 }}>
              <Mail size={18} /> <a href="mailto:fastartpro0009@gmail.com" style={{ textDecoration: "none" }}>fastartpro0009@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom" style={{ marginTop: "6rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem", opacity: 0.5 }}>
        <p>© 2026 FastArt Pro Studio. ALL RIGHTS RESERVED.</p>
        <p>Developed by <a href="http://www.pcubesolution.com" target="_blank" rel="noopener noreferrer" style={{textDecoration: "underline"}}>Pcube Solution</a></p>
      </div>
    </footer>
  );
}
