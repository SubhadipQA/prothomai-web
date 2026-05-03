"use client";

import { useState } from "react";
import Link from "next/link";

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Products", href: "/#products" },
    { label: "How We Work", href: "/#how-we-work" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/#contact" },
  ],
  Product: [
    { label: "YPark", href: "https://ypark.in", external: true },
    { label: "For Parking Owners", href: "https://ypark.in/partners", external: true },
    { label: "For Vehicle Owners", href: "https://ypark.in/drivers", external: true },
    { label: "Download App", href: "https://ypark.in", external: true },
  ],
  Insights: [
    { label: "Urban Mobility", href: "/insights/category/urban-mobility" },
    { label: "Parking Industry", href: "/insights/category/parking-industry" },
    { label: "Product", href: "/insights/category/product" },
    { label: "Company", href: "/insights/category/company" },
    { label: "Smart Cities", href: "/insights/category/smart-cities" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

const socials = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/prothom-analytica-india",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/prothomanalytica",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@prothomanalytica",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState("idle");
  const [subError, setSubError] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      setSubError("Please enter your email.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setSubError("Please enter a valid email address.");
      return;
    }

    setSubStatus("loading");
    setSubError("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubError(data.error || "Something went wrong.");
        setSubStatus("idle");
        return;
      }
      setSubStatus("success");
      setEmail("");
    } catch {
      setSubError("Something went wrong. Please try again.");
      setSubStatus("idle");
    }
  };

  return (
    <footer
      style={{
        background: "#0D1B2A",
        borderTop: "1px solid #1A3048",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot pattern */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />

      {/* Glow */}
      <div style={{
        position: "absolute",
        bottom: "-100px", left: "50%",
        transform: "translateX(-50%)",
        width: "600px", height: "300px",
        borderRadius: "9999px",
        background: "radial-gradient(ellipse, rgba(21,101,192,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap" style={{ position: "relative", zIndex: 1 }}>

        {/* ── Top — Newsletter + Brand ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
          padding: "4rem 0 3rem",
          borderBottom: "1px solid #1A3048",
        }}
          className="footer-top"
        >
          {/* Brand */}
          <div>
            {/* Logo */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
              marginBottom: "1.25rem",
            }}>
              <div style={{
                width: "40px", height: "40px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                display: "flex", alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800, fontSize: "20px", color: "white",
                flexShrink: 0,
              }}>
                P
              </div>
              <div>
                <div style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800, fontSize: "15px",
                  color: "#E8F4FD", letterSpacing: "-0.3px",
                  lineHeight: 1.1,
                }}>
                  Prothom Analytica
                </div>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500, fontSize: "10px",
                  color: "#506A84", letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}>
                  India
                </div>
              </div>
            </div>

            <p style={{
              fontSize: "0.875rem",
              color: "#506A84",
              lineHeight: 1.8,
              maxWidth: "300px",
              fontFamily: "'Inter', sans-serif",
              marginBottom: "1.5rem",
            }}>
              Research-first technology company building
              organized systems for India&apos;s most ignored problems.
            </p>

            {/* Socials */}
            <div style={{ display: "flex", gap: "0.625rem" }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: "36px", height: "36px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #1A3048",
                    display: "flex", alignItems: "center",
                    justifyContent: "center",
                    color: "#506A84",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(21,101,192,0.15)";
                    e.currentTarget.style.borderColor = "rgba(21,101,192,0.3)";
                    e.currentTarget.style.color = "#77A7DF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.borderColor = "#1A3048";
                    e.currentTarget.style.color = "#506A84";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <div style={{
              fontSize: "0.65rem", fontWeight: 700,
              color: "#00C9A7", letterSpacing: "0.15em",
              textTransform: "uppercase", marginBottom: "0.75rem",
              fontFamily: "'Inter', sans-serif",
            }}>
              Insights Newsletter
            </div>
            <div style={{
              fontSize: "1.1rem", fontWeight: 700,
              color: "#E8F4FD", marginBottom: "0.5rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              lineHeight: 1.3,
            }}>
              Get our research in your inbox.
            </div>
            <div style={{
              fontSize: "0.82rem", color: "#506A84",
              fontFamily: "'Inter', sans-serif",
              marginBottom: "1.25rem",
              lineHeight: 1.6,
            }}>
              No marketing. No promotions.
              Just thinking and research.
            </div>

            {subStatus === "success" ? (
              <div style={{
                padding: "0.875rem 1rem",
                borderRadius: "0.75rem",
                background: "rgba(0,201,167,0.08)",
                border: "1px solid rgba(0,201,167,0.2)",
                fontSize: "0.82rem",
                color: "#00C9A7",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
              }}>
                ✓ Subscribed. Check your inbox.
              </div>
            ) : (
              <>
                <div style={{
                  display: "flex", gap: "0.625rem",
                  flexWrap: "wrap",
                }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubError("");
                    }}
                    placeholder="your@email.com"
                    style={{
                      flex: 1,
                      minWidth: "180px",
                      padding: "0.75rem 1rem",
                      borderRadius: "0.75rem",
                      border: "1.5px solid #1A3048",
                      background: "rgba(255,255,255,0.04)",
                      fontSize: "0.875rem",
                      color: "#E8F4FD",
                      fontFamily: "'Inter', sans-serif",
                      outline: "none",
                      transition: "border-color 0.2s ease",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#1565C0"}
                    onBlur={(e) => e.target.style.borderColor = "#1A3048"}
                  />
                  <button
                    onClick={handleSubscribe}
                    disabled={subStatus === "loading"}
                    className="btn-primary"
                    style={{
                      opacity: subStatus === "loading" ? 0.7 : 1,
                      cursor: subStatus === "loading" ? "not-allowed" : "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {subStatus === "loading" ? "..." : "Subscribe"}
                  </button>
                </div>
                {subError && (
                  <div style={{
                    fontSize: "0.75rem",
                    color: "#C0392B",
                    marginTop: "0.5rem",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {subError}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* ── Middle — Links ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "2.5rem",
          padding: "3rem 0",
          borderBottom: "1px solid #1A3048",
        }}>
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <div style={{
                fontSize: "0.68rem", fontWeight: 700,
                color: "#506A84", letterSpacing: "0.12em",
                textTransform: "uppercase", marginBottom: "1.25rem",
                fontFamily: "'Inter', sans-serif",
              }}>
                {group}
              </div>
              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.625rem",
              }}>
                {links.map((link) => (
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: "0.82rem",
                        color: "#8BA8C8",
                        textDecoration: "none",
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500,
                        transition: "color 0.2s ease",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.25rem",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = "#E8F4FD"}
                      onMouseLeave={(e) => e.currentTarget.style.color = "#8BA8C8"}
                    >
                      {link.label}
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      style={{
                        fontSize: "0.82rem",
                        color: "#8BA8C8",
                        textDecoration: "none",
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500,
                        transition: "color 0.2s ease",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = "#E8F4FD"}
                      onMouseLeave={(e) => e.currentTarget.style.color = "#8BA8C8"}
                    >
                      {link.label}
                    </Link>
                  )
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom — Copyright ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          padding: "1.75rem 0",
        }}>
          <div style={{
            fontSize: "0.75rem",
            color: "#506A84",
            fontFamily: "'Inter', sans-serif",
            lineHeight: 1.6,
          }}>
            © {new Date().getFullYear()} Prothom Analytica India Pvt. Ltd.
            All rights reserved.
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
          }}>
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/ /g, "-")}`}
                style={{
                  fontSize: "0.72rem",
                  color: "#506A84",
                  textDecoration: "none",
                  fontFamily: "'Inter', sans-serif",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "#8BA8C8"}
                onMouseLeave={(e) => e.currentTarget.style.color = "#506A84"}
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Made in India */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "0.375rem",
            fontSize: "0.72rem",
            color: "#506A84",
            fontFamily: "'Inter', sans-serif",
          }}>
            Made with
            <span style={{ color: "#C0392B" }}>♥</span>
            in India
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-top {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}