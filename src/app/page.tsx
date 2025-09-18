"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { Header } from "@/devlink/Header";

const featuredProducts = [
  {
    name: "Aurora Ceramic Set",
    description: "Hand-glazed stoneware with a subtle iridescent finish for everyday rituals.",
    price: "$68",
    image:
      "https://images.unsplash.com/photo-1526402465365-4ee94a5b5284?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Horizon Pour-Over Kit",
    description: "Double-walled glass carafe paired with a matte charcoal dripper for clean brewing.",
    price: "$92",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Echo Linen Throw",
    description: "Lightweight flax weave with contrast stitching, perfect for layering seasons.",
    price: "$120",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Lumen Desk Lamp",
    description: "Adjustable aluminum arm with warm LED diffusion for focused night work.",
    price: "$160",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=640&q=80",
  },
];

const containerStyle: CSSProperties = {
  width: "min(1100px, 90%)",
  margin: "0 auto",
};

const primaryButtonStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "14px 28px",
  borderRadius: "999px",
  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
  color: "#ffffff",
  fontWeight: 600,
  textDecoration: "none",
  boxShadow: "0 18px 32px rgba(99, 102, 241, 0.2)",
};

const secondaryButtonStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "14px 28px",
  borderRadius: "999px",
  border: "1px solid rgba(255, 255, 255, 0.35)",
  color: "#ffffff",
  textDecoration: "none",
  fontWeight: 500,
};

export default function Home() {
  return (
    <div style={{ backgroundColor: "#050d21", color: "#e5e7eb", minHeight: "100vh" }}>
      <Header />
      <main>
        <section
          style={{
            padding: "140px 0 120px",
            background:
              "radial-gradient(circle at top left, rgba(99, 102, 241, 0.45), transparent 45%), radial-gradient(circle at top right, rgba(139, 92, 246, 0.4), transparent 55%)",
          }}
        >
          <div style={{ ...containerStyle, display: "grid", gap: "40px", alignItems: "center" }}>
            <div style={{ maxWidth: "560px" }}>
              <p style={{ textTransform: "uppercase", letterSpacing: "0.18em", color: "#a5b4fc", fontSize: "0.8rem" }}>
                New Capsule Collection
              </p>
              <h1
                style={{
                  fontSize: "clamp(2.75rem, 4vw, 4.2rem)",
                  lineHeight: 1.1,
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#f9fafb",
                }}
              >
                Curated essentials for calm, intentional spaces.
              </h1>
              <p style={{ fontSize: "1.125rem", lineHeight: 1.7, color: "rgba(209, 213, 219, 0.85)", marginBottom: "36px" }}>
                Discover design-driven objects that blend utility with quiet luxury. Each piece is sourced in small batches and ships in recycled packaging.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link href="#featured" style={primaryButtonStyle}>
                  Shop the Edit
                </Link>
                <Link href="#story" style={secondaryButtonStyle}>
                  Read Our Story
                </Link>
              </div>
            </div>
            <div
              aria-hidden
              style={{
                borderRadius: "32px",
                background:
                  "linear-gradient(160deg, rgba(15,23,42,0.2) 0%, rgba(99,102,241,0.15) 55%, rgba(15,23,42,0.6) 100%)",
                border: "1px solid rgba(99, 102, 241, 0.25)",
                minHeight: "320px",
              }}
            />
          </div>
        </section>

        <section
          id="story"
          style={{
            padding: "72px 0",
            borderTop: "1px solid rgba(148, 163, 184, 0.15)",
            borderBottom: "1px solid rgba(148, 163, 184, 0.15)",
            background: "rgba(15, 23, 42, 0.45)",
          }}
        >
          <div style={{ ...containerStyle, display: "grid", gap: "24px", alignItems: "center" }}>
            <div style={{ maxWidth: "640px" }}>
              <h2 style={{ fontSize: "1.9rem", fontWeight: 600, color: "#f8fafc", marginBottom: "16px" }}>
                Crafted with purpose, delivered with care
              </h2>
              <p style={{ color: "rgba(226, 232, 240, 0.78)", lineHeight: 1.7, fontSize: "1rem" }}>
                Choice partners with independent makers to source limited-run objects that balance form and function. Every item is inspected by hand, packaged with recycled materials, and shipped carbon-neutral.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ color: "#c7d2fe", fontWeight: 600 }}>Why it matters</div>
              <ul style={{ margin: 0, paddingLeft: "20px", color: "rgba(226, 232, 240, 0.78)", lineHeight: 1.6 }}>
                <li>Small-batch runs reduce waste and keep shelves fresh.</li>
                <li>Reclaimed materials deliver distinct textures and tones.</li>
                <li>Transparent sourcing keeps our community connected to makers.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="featured" style={{ padding: "96px 0" }}>
          <div style={containerStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "48px", gap: "24px" }}>
              <div>
                <p style={{ textTransform: "uppercase", letterSpacing: "0.18em", color: "#818cf8", fontSize: "0.75rem", marginBottom: "10px" }}>
                  Featured Products
                </p>
                <h2 style={{ fontSize: "2.2rem", fontWeight: 600, margin: 0, color: "#f9fafb" }}>
                  Pieces that anchor every room
                </h2>
              </div>
              <Link href="#all-products" style={{ color: "#a5b4fc", fontWeight: 500 }}>
                View all →
              </Link>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "28px",
              }}
            >
              {featuredProducts.map((product) => (
                <article
                  key={product.name}
                  style={{
                    background: "rgba(15, 23, 42, 0.65)",
                    borderRadius: "24px",
                    border: "1px solid rgba(148, 163, 184, 0.15)",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                    boxShadow: "0 18px 24px rgba(15, 23, 42, 0.35)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      borderRadius: "18px",
                      paddingBottom: "64%",
                      background: "rgba(30, 41, 59, 0.7)",
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 600, margin: 0, color: "#f4f4f5" }}>
                      {product.name}
                    </h3>
                    <p style={{ color: "rgba(226, 232, 240, 0.8)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                      {product.description}
                    </p>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                    <span style={{ fontWeight: 600, color: "#c7d2fe" }}>{product.price}</span>
                    <Link href="#" style={{ color: "#a5b4fc", fontWeight: 500 }}>
                      Add to bag
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
