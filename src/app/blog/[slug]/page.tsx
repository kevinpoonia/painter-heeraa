"use client";
import React, { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { ArrowLeft, Clock, User } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";
import { notFound } from "next/navigation";

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <Section>
      <div className="container" style={{ maxWidth: "900px" }}>
        <Link href="/blog" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "4rem", fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>
          <ArrowLeft size={16} /> Back to Journal
        </Link>

        <header style={{ marginBottom: "6rem" }}>
          <span className="section-tag">{post.category}</span>
          <h1 style={{ fontSize: "var(--fs-h1)", marginBottom: "2rem", lineHeight: 0.9 }}>
            {post.title.split(':').length > 1 ? (
              <>
                {post.title.split(':')[0]} <span className="brand-accent">{post.title.split(':')[1]}</span>
              </>
            ) : (
              post.title
            )}
          </h1>
          <div style={{ display: "flex", gap: "3rem", opacity: 0.6, fontSize: "0.85rem" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Clock size={16} /> {post.readTime}</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><User size={16} /> {post.author}</span>
          </div>
        </header>

        <div style={{ position: "relative", height: "500px", borderRadius: "32px", overflow: "hidden", marginBottom: "6rem" }}>
          <Image 
            src={post.img} 
            alt={post.title} 
            fill 
            style={{ objectFit: "cover" }} 
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>

        <div className="blog-content" style={{ fontSize: "1.2rem", lineHeight: 1.8, color: "var(--text-secondary)" }}>
          {post.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} style={{ marginBottom: "2rem", ...(idx === 0 ? { color: "var(--text-primary)", fontWeight: 500, fontSize: "1.3rem" } : {}) }}>
              {paragraph}
            </p>
          ))}
        </div>

        <div style={{ marginTop: "8rem", padding: "4rem", backgroundColor: "var(--bg-secondary)", borderRadius: "32px", textAlign: "center" }}>
           <h3 style={{ marginBottom: "1.5rem" }}>Ready for your own signature story?</h3>
           <Link href="/contact" className="btn-v2" style={{ backgroundColor: "var(--bg-dark)", color: "#fff", margin: "0 auto" }}>Inquire Now</Link>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 600px) {
          .blog-content { fontSize: 1.1rem !important; }
        }
      `}</style>
    </Section>
  );
}
