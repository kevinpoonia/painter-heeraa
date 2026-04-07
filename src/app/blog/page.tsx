"use client";
import React from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import { BLOG_POSTS } from "@/lib/data";

const blogs = BLOG_POSTS;

export default function BlogPage() {
  return (
    <Section>
      <div className="container">
        <div style={{ marginBottom: "6rem" }}>
          <span className="section-tag">The Journal</span>
          <h1 className="staggered-title"><span>Brand</span><span className="brand-accent">Stories</span></h1>
          <p style={{ marginTop: "2rem", color: "var(--text-secondary)", maxWidth: "500px" }}>A collection of thoughts on urban art, studio techniques, and architectural storytelling.</p>
        </div>

        <div style={{ display: "grid", gap: "6rem" }} className="responsive-blog">
          {blogs.map((blog, idx) => (
            <article key={blog.slug} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "4rem", alignItems: "center" }} className="blog-article">
              <div className="blog-image" style={{ position: "relative", height: "500px", borderRadius: "24px", overflow: "hidden" }}>
                <Image 
                  src={blog.img} 
                  alt={blog.title} 
                  fill 
                  style={{ objectFit: "cover" }} 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div>
                <span className="section-tag" style={{ color: "var(--accent-gold)" }}>{blog.category}</span>
                <h2 style={{ fontSize: "2.5rem", margin: "1.5rem 0", lineHeight: 1.2 }}>{blog.title}</h2>
                <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>{blog.excerpt}</p>
                <time style={{ fontSize: "0.75rem", display: "block", marginBottom: "2rem", opacity: 0.5 }}>{blog.date}</time>
                <a href={`/blog/${blog.slug}`} style={{ fontWeight: 800, borderBottom: "2px solid var(--text-primary)", paddingBottom: "5px" }}>READ CHAPTER</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
