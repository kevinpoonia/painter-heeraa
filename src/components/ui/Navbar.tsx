"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, Mail, Phone, MapPin } from "lucide-react";
import { useWindowSize } from "@/hooks/useWindowSize";

export default function Navbar() {
  const { width } = useWindowSize();
  const [mounted, setMounted] = useState(false);
  const isMobile = width < 968;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    if (isMenuOpen) {
      document.body.classList.add("no-scroll");
      document.documentElement.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
      document.documentElement.classList.remove("no-scroll");
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.classList.remove("no-scroll");
      document.documentElement.classList.remove("no-scroll");
    };
  }, [isMenuOpen]);

  const links = [
    { name: "Home", href: "/" },
    { name: "Expertise", href: "/#expertise-brand" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav 
      id="navbar" 
      className={isScrolled ? "scrolled" : ""}
      style={{
        height: "var(--nav-height)",
        position: "fixed", top: 0, left: 0, right: 0,
        zIndex: 9000,
        display: "flex", alignItems: "center",
        transition: "all 0.4s var(--ease-expo)",
        backgroundColor: isScrolled ? "rgba(253,251,247,0.85)" : "transparent",
        padding: isScrolled ? "0" : "1rem 0", // Dynamic padding for optimization
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        borderBottom: isScrolled ? "1px solid var(--border-subtle)" : "1px solid transparent"
      }}
    >
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "1.6rem", display: "flex", alignItems: "baseline", gap: "0.1rem", letterSpacing: "-0.03em" }}>
          <span>FastArt</span>
          <span style={{ color: "var(--accent-brand)", fontStyle: "italic", fontSize: "1.8rem" }}>Pro</span>
        </Link>

        {/* Desktop Nav */}
        <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none" }} className="desktop-nav">
          {links.map((link) => (
            <li key={link.name}>
              <Link 
                href={link.href}
                style={{
                  textTransform: "uppercase", fontSize: "0.75rem", fontWeight: 800,
                  letterSpacing: "0.15em", color: "var(--text-secondary)",
                  position: "relative"
                }}
                className="nav-link"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          {mounted && (
            <>
              <Link 
                href="/contact" 
                className="btn-v2 hide-on-mobile" 
                style={{ 
                  padding: "0.6rem 1.4rem", 
                  fontSize: "0.7rem", 
                  backgroundColor: "var(--bg-dark)", 
                  color: "#fff", 
                  borderRadius: "99px", 
                  fontWeight: 800, 
                  textTransform: "uppercase", 
                  letterSpacing: "0.1em"
                }}
              >
                Inquire
              </Link>
              
              <button 
                className="mobile-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                style={{ 
                  background: "none", border: "none", 
                  zIndex: 10000, position: "relative",
                  color: isMenuOpen ? "#fff" : "inherit"
                }}
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="mobile-drawer"
          >
            <button 
              onClick={() => setIsMenuOpen(false)} 
              style={{ position: "absolute", top: "2rem", right: "2rem", background: "none", border: "none", color: "#fff", cursor: "pointer", zIndex: 100001 }}
              aria-label="Close menu"
            >
              <X size={40} />
            </button>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "2rem" }}>
              {links.map((link, i) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <Link 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    style={{ fontSize: "3rem", fontWeight: 900, textTransform: "uppercase", fontFamily: "var(--font-display)" }}
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.1 * links.length }}
              >
                 <Link href="/contact" onClick={() => setIsMenuOpen(false)} style={{ fontSize: "3rem", fontWeight: 900, textTransform: "uppercase", color: "var(--accent-gold)" }}>Inquire</Link>
              </motion.li>
            </ul>
            
            <div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div style={{ display: "flex", gap: "1.5rem" }}>
                <a href="https://maps.google.com/?q=Gaur+City+Mall,+Noida" target="_blank" rel="noopener noreferrer"><MapPin size={24} style={{ opacity: 0.8 }} /></a>
                <a href="mailto:fastartpro0009@gmail.com"><Mail size={24} style={{ opacity: 0.8 }} /></a>
                <a href="tel:+917840800009"><Phone size={24} style={{ opacity: 0.8 }} /></a>
              </div>
              <div style={{ opacity: 0.6, fontSize: "0.8rem" }}>
                <p>Noida & NCR Commissions Only</p>
                <p><a href="tel:+917840800009" style={{ textDecoration: "none", color: "inherit" }}>+91-7840800009</a></p>
                <p><a href="mailto:fastartpro0009@gmail.com" style={{ textDecoration: "none", color: "inherit" }}>fastartpro0009@gmail.com</a></p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Styles moved to globals.css */}
    </nav>
  );
}
