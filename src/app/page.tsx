"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { useWindowSize } from "@/hooks/useWindowSize";
import { ArrowRight, Star, Clock, Heart } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import Slider from "@/components/ui/Slider";
import { BLOG_POSTS, EXPERTISE } from "@/lib/data";

export default function Home() {
  const { width } = useWindowSize();
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isMobile = mounted ? width < 968 : false;
  
  // To avoid hydration mismatch, we ensure the grid always has 2 columns by default on server
  const heroGrid = mounted && isMobile ? "1fr" : "1fr 1fr";
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <>
      {/* HERO v3 (Split-Reveal) */}
      <header id="hero-brand" style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: heroGrid, overflow: "hidden" }}>
        <motion.div 
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
          style={{ position: "relative", overflow: "hidden", minHeight: isMobile ? "50vh" : "100vh" }}
        >
          <Image 
            src="/images/pichwai_mural_1.jpg" 
            alt="Hero Mural" 
            fill 
            style={{ objectFit: "cover" }}
            sizes="(max-width: 968px) 100vw, 50vw"
            priority
            loading="eager"
          />
        </motion.div>
        
        <div style={{ padding: "10rem 12% 5rem", display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "var(--bg-primary)" }}>
          <motion.div variants={containerVars} initial="hidden" animate="visible">
            <motion.span variants={itemVars} className="section-tag">A legacy since 2016</motion.span>
            <Reveal>
              <h1 className="staggered-title" style={{ margin: "2rem 0", lineHeight: 1.1 }}>
                <span style={{ display: "block" }}>Signature</span>
                <span className="brand-accent" style={{ display: "block" }}>Stories</span>
              </h1>
            </Reveal>
            <Reveal delay={0.4}>
              <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", maxWidth: "500px", lineHeight: 1.8 }}>
                Noida's most distinctive mural studio. We don't just paint walls—we define architectural personality through industrial-grade murals and street culture.
              </p>
            </Reveal>
            
            <motion.div variants={itemVars} style={{ display: "flex", gap: "clamp(1rem, 5vw, 3rem)", marginTop: "4rem", flexWrap: "wrap" }}>
              <div className="hero-stat">
                <b style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)", display: "block" }}>500+</b>
                <span style={{ fontSize: "0.65rem", textTransform: "uppercase", opacity: 0.6 }}>Projects</span>
              </div>
              <div className="hero-stat">
                <b style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)", display: "block" }}>8+</b>
                <span style={{ fontSize: "0.65rem", textTransform: "uppercase", opacity: 0.6 }}>Years</span>
              </div>
              <div className="hero-stat">
                <b style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)", display: "block" }}>4.9★</b>
                <span style={{ fontSize: "0.65rem", textTransform: "uppercase", opacity: 0.6 }}>Rating</span>
              </div>
            </motion.div>

            <motion.div variants={itemVars} style={{ marginTop: "5rem", display: "flex", gap: "2rem", alignItems: "center" }}>
              <Magnetic>
                <Link href="/portfolio" className="btn-v2" style={{ backgroundColor: "var(--bg-dark)", color: "#fff", padding: "1.2rem 3rem", borderRadius: "99px", fontWeight: 800, display: "flex", gap: "1rem" }}>
                  The Gallery <ArrowRight size={20} />
                </Link>
              </Magnetic>
              <Link href="/about" style={{ fontWeight: 800, borderBottom: "2px solid var(--accent-brand)", paddingBottom: "4px" }}>
                Our Mission
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* BRAND ETHOS (High Density) */}
      <Section className="bg-secondary" style={{ textAlign: "center" }}>
        <div className="container">
          <Reveal>
            <h2 style={{ fontSize: "3.5rem", marginBottom: "4rem" }}>Modern Vision. <span className="brand-accent">Traditional Roots.</span></h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
            {[
              { icon: <Star />, title: "Precision", desc: "Every line is calculated. Every pigment is tested for 10-year durability." },
              { icon: <Clock />, title: "Velocity", desc: "24-hour express art delivery for canvas and small-scale branding." },
              { icon: <Heart />, title: "Soul", desc: "Hand-painted narratives that resonate with your space's heartbeat." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                style={{ padding: "3rem", background: "#fff", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}
              >
                <div style={{ color: "var(--accent-brand)", marginBottom: "1.5rem" }}>{item.icon}</div>
                <h3 style={{ marginBottom: "1rem" }}>{item.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* FEATURED STORIES (Full Width Experience) */}
      <section id="experiences">
        {[
          { title: "Grand Scale Murals", img: "/images/pichwai_mural_2.jpg", tag: "01. Architectural", desc: "Transforming skyline identity with landmarks that breathe life into concrete jungle." },
          { title: "Urban & Street Art", img: "/images/cafe_graffiti.jpg", tag: "02. Cultural", desc: "Aggressive color, sharp tags, and rebellious energy for forward-thinking brands." },
          { title: "Bespoke Interiors", img: "/images/home_interior.jpg", tag: "03. Sovereign", desc: "Crafting sanctuary environments with botanical whispers and fine-tuned textures." }
        ].map((block, idx) => (
          <div key={idx} style={{ display: "flex", flexDirection: idx % 2 === 1 ? "row-reverse" : "row", minHeight: "80vh", flexWrap: "wrap" }}>
            <div style={{ flex: 1.2, minWidth: "400px", position: "relative", minHeight: "50vh" }}>
              <Image 
                src={block.img} 
                alt={block.title} 
                fill 
                style={{ objectFit: "contain", backgroundColor: "var(--bg-secondary)", borderRadius: "16px" }} 
                sizes="(max-width: 968px) 100vw, 60vw"
              />
            </div>
            <div style={{ flex: 1, padding: "10% 8%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <span className="section-tag">{block.tag}</span>
              <Reveal>
                <h2 style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)", marginBottom: "2rem", lineHeight: 1.1 }}>{block.title}</h2>
              </Reveal>
              <Reveal delay={0.4}>
                <p style={{ fontSize: "1.1rem", opacity: 0.7, marginBottom: "3rem" }}>{block.desc}</p>
              </Reveal>
              <Magnetic>
                <Link href="/services" style={{ fontWeight: 800, textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "0.1em", display: "flex", gap: "1rem", width: "fit-content" }}>
                  Explore Service <ArrowRight size={18} />
                </Link>
              </Magnetic>
            </div>
          </div>
        ))}
      </section>

      {/* OUR EXPERTISE (High-Density) */}
      <section id="expertise-brand" style={{ padding: "clamp(5rem, 10vw, 12rem) 0" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          {EXPERTISE.map((item, idx) => (
            <Link href={`/expertise/${item.slug}`} key={idx}>
              <motion.div 
                variants={itemVars}
                whileHover={{ y: -10 }}
                style={{ padding: "4rem", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", position: "relative", overflow: "hidden", height: "100%" }}
              >
                 <span style={{ position: "absolute", top: "2rem", right: "2rem", fontSize: "4rem", fontWeight: 900, opacity: 0.05, fontFamily: "var(--font-display)" }}>{item.icon}</span>
                 <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", opacity: 0.5 }}>{item.cat}</span>
                 <h3 style={{ fontSize: "2rem", marginTop: "1rem" }}>{item.title}</h3>
                 <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "var(--text-secondary)", opacity: 0.8 }}>{item.desc}</p>
                 <div style={{ marginTop: "2rem", color: "var(--accent-brand)", fontWeight: 800, fontSize: "0.75rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
                   VIEW SPECIALIZATION <ArrowRight size={14} />
                 </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTIONS (Horizontal Art Gallery Slider) */}
      <Section id="art-gallery" style={{ padding: "12rem 0", backgroundColor: "var(--bg-dark)", color: "#fff", overflow: "hidden" }}>
        <div className="container" style={{ marginBottom: "6rem" }}>
          <span className="section-tag" style={{ color: "var(--accent-gold)" }}>Curated Experience</span>
          <Reveal>
            <h2 style={{ fontSize: "var(--fs-h2)", lineHeight: 1 }}>Featured <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>Collections</span></h2>
          </Reveal>
        </div>
        
        <Slider gap={48}>
          {[
            { title: "The Heritage Series", img: "/images/pichwai_mural_1.jpg", year: "2024", cat: "Traditional" },
            { title: "Industrial Vandalism", img: "/images/cafe_graffiti.jpg", year: "2025", cat: "Urban" },
            { title: "Sovereign Interiors", img: "/images/home_interior.jpg", year: "2023", cat: "Bespoke" },
            { title: "Neon Future", img: "/images/neon_wall.jpg", year: "2025", cat: "Conceptual" },
            { title: "Canvas Realism", img: "/images/acrylic_canvas.jpg", year: "2024", cat: "Studio" }
          ].map((item, idx) => (
            <div 
              key={idx}
              style={{ width: "min(600px, 85vw)", position: "relative" }}
            >
              <div style={{ position: "relative", height: "clamp(400px, 50vh, 550px)", borderRadius: "24px", overflow: "hidden", marginBottom: "2rem", backgroundColor: "rgba(255,255,255,0.03)" }}>
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  style={{ objectFit: "cover", objectPosition: idx === 2 ? "center 20%" : "center" }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                />
                <div style={{ position: "absolute", top: "2rem", right: "2rem", background: "rgba(184,134,11,0.9)", backdropFilter: "blur(4px)", color: "var(--bg-dark)", padding: "0.5rem 1.2rem", borderRadius: "99px", fontWeight: 900, fontSize: "0.75rem" }}>{item.year}</div>
              </div>
              <span className="section-tag" style={{ fontSize: "0.6rem", color: "var(--accent-gold)", marginBottom: "0.5rem", display: "block" }}>{item.cat}</span>
              <h3 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{item.title}</h3>
              <p style={{ opacity: 0.5, textTransform: "uppercase", letterSpacing: "0.15em", fontSize: "0.7rem", fontWeight: 800 }}>Limited Edition Exhibit</p>
            </div>
          ))}
        </Slider>
      </Section>

      {/* RECENT STORIES (Blog Preview) */}
      <Section id="blog-preview">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "5rem" }}>
            <Reveal>
              <h2 className="staggered-title"><span>Brand</span><span className="brand-accent">Stories</span></h2>
            </Reveal>
            <Magnetic>
              <Link href="/blog" style={{ fontWeight: 800, fontSize: "0.9rem", color: "var(--accent-gold)", display: "block" }}>READ ALL CHAPTERS →</Link>
            </Magnetic>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "4rem" }}>
            {BLOG_POSTS.slice(0, 2).map((blog, idx) => (
              <Link href={`/blog/${blog.slug}`} key={idx} style={{ display: "block" }}>
                <div style={{ position: "relative", height: "300px", borderRadius: "16px", overflow: "hidden", marginBottom: "1.5rem" }}>
                  <Image 
                    src={blog.img} 
                    alt={blog.title} 
                    fill 
                    style={{ objectFit: "cover" }} 
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <span style={{ fontSize: "0.7rem", textTransform: "uppercase", opacity: 0.5 }}>{blog.date}</span>
                <h3 style={{ marginTop: "0.5rem", fontSize: "1.5rem" }}>{blog.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
