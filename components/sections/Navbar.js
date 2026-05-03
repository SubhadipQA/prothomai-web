"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Products", href: "/#products" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          transition: "all 0.3s ease",
          backgroundColor: scrolled
            ? "rgba(255,255,255,0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid #E2EBF6"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 2px 16px rgba(13,27,42,0.06)"
            : "none",
        }}
      >
        <div className="section-wrap">
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
          }}>

            {/* ── Logo ── */}
            <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}>
              <Image
                src="/pai-logo.png"
                alt="Prothom Analytica"
                width={2656}
                height={1494}
                priority
                style={{
                  width: "88px",
                  height: "auto",
                  display: "block",
                }}
              />
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="show-desktop" style={{ gap: "2.5rem" }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "#506A84",
                    textDecoration: "none",
                    fontFamily: "'Inter', sans-serif",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#0D1B2A"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "#506A84"}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* ── Desktop CTA ── */}
            <div className="show-desktop" style={{ gap: "0.75rem", alignItems: "center" }}>
              <a
                href="https://ypark.in"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#1565C0",
                  textDecoration: "none",
                  fontFamily: "'Inter', sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "#00BCD4"}
                onMouseLeave={(e) => e.currentTarget.style.color = "#1565C0"}
              >
                Visit YPARK →
              </a>
              <Link href="/#contact" className="btn-primary" style={{ padding: "0.625rem 1.25rem" }}>
                Get in Touch
              </Link>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              className="show-mobile"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.5rem",
                flexDirection: "column",
                gap: "5px",
              }}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "22px",
                    height: "2px",
                    background: "#0D1B2A",
                    borderRadius: "2px",
                    transition: "all 0.3s ease",
                    transform: menuOpen
                      ? i === 0 ? "translateY(7px) rotate(45deg)"
                      : i === 2 ? "translateY(-7px) rotate(-45deg)"
                      : "none"
                      : "none",
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 40,
        background: "rgba(255,255,255,0.98)",
        backdropFilter: "blur(16px)",
        display: "flex",
        flexDirection: "column",
        padding: "6rem 2rem 2rem",
        transition: "all 0.3s ease",
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? "all" : "none",
        transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
      }}>
        <nav style={{ display: "flex", flexDirection: "column", gap: "0", flex: 1 }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                color: "#0D1B2A",
                textDecoration: "none",
                padding: "1rem 0",
                borderBottom: "1px solid #E2EBF6",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#1565C0"}
              onMouseLeave={(e) => e.currentTarget.style.color = "#0D1B2A"}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "2rem" }}>
          <Link
            href="/#contact"
            className="btn-primary"
            onClick={() => setMenuOpen(false)}
            style={{ justifyContent: "center", fontSize: "1rem", padding: "1rem" }}
          >
            Get in Touch
          </Link>
          <a
            href="https://ypark.in"
            className="btn-secondary"
            onClick={() => setMenuOpen(false)}
            style={{ justifyContent: "center", fontSize: "1rem", padding: "1rem" }}
          >
            Visit YPark →
          </a>
        </div>
      </div>
    </>
  );
}