"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "₹800Cr+", label: "Untracked parking revenue annually in India" },
  { value: "90%", label: "Parking zones still running on paper registers" },
  { value: "0", label: "Organized parking marketplace in India today" },
];

const problems = [
  "No visibility on daily collections",
  "Staff accountability is zero",
  "Monthly passes tracked in notebooks",
  "Revenue leaks every single day",
];

export default function Hero() {
  const [activeProblem, setActiveProblem] = useState(0);
  const glowRef = useRef(null);

  // Cycle through problems
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProblem((prev) => (prev + 1) % problems.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  // Subtle mouse glow
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!glowRef.current) return;
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      glowRef.current.style.background = `radial-gradient(ellipse 60% 50% at ${x}% ${y}%, rgba(21,101,192,0.06) 0%, transparent 70%)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#FFFFFF",
      }}
    >
      {/* ── Background layers ── */}

      {/* Grid pattern */}
      <div
        className="grid-pattern"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.6,
        }}
      />

      {/* Mouse glow */}
      <div
        ref={glowRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          transition: "background 0.4s ease",
        }}
      />

      {/* Top gradient fade */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: "400px",
        background: "linear-gradient(180deg, #EBF4FF 0%, transparent 100%)",
        pointerEvents: "none",
      }} />

      {/* ── Main Content ── */}
      <div
        className="section-wrap"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          paddingTop: "8rem",
          paddingBottom: "5rem",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "5rem",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* ── LEFT — Text ── */}
          <div style={{ maxWidth: "680px" }}>

            {/* Company tag */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.375rem 1rem",
                borderRadius: "9999px",
                background: "#EBF4FF",
                border: "1px solid #BDD2FF",
                marginBottom: "2rem",
                animation: "fadeUp 0.6s ease both",
              }}
            >
              <div style={{
                width: "20px", height: "20px",
                borderRadius: "6px",
                background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "10px", fontWeight: 800, color: "white",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}>
                
              </div>
              <span style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                color: "#1565C0",
                letterSpacing: "0.06em",
                fontFamily: "'Inter', sans-serif",
              }}>
                Prothom Analytica India
              </span>
            </div>

            {/* Main headline */}
            <h1
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-2px",
                color: "#0D1B2A",
                marginBottom: "1.75rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                animation: "fadeUp 0.6s ease 100ms both",
              }}
            >
              We build systems
              <br />
              that organize{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                what India
                <br />
                has ignored.
              </span>
            </h1>

            {/* Subtext */}
            <p
              style={{
                fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
                color: "#506A84",
                lineHeight: 1.8,
                marginBottom: "2.75rem",
                maxWidth: "520px",
                fontFamily: "'Inter', sans-serif",
                animation: "fadeUp 0.6s ease 200ms both",
              }}
            >
              India&apos;s most pressing problems are not technology problems.
              They are organization problems. We research them at ground
              level — then we build.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.875rem",
                marginBottom: "4rem",
                animation: "fadeUp 0.6s ease 300ms both",
              }}
            >
              <a
                href="#products"
                className="btn-primary"
                style={{ fontSize: "0.9rem", padding: "0.875rem 1.75rem" }}
              >
                See What We Build
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="/about"
                className="btn-secondary"
                style={{ fontSize: "0.9rem", padding: "0.875rem 1.75rem" }}
              >
                Our Story
              </a>
            </div>

            {/* Stats row */}
            <div
              style={{
                display: "flex",
                gap: "2.5rem",
                flexWrap: "wrap",
                animation: "fadeUp 0.6s ease 400ms both",
              }}
            >
              {stats.map((stat, i) => (
                <div key={i}>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', monospace",
                      fontSize: "1.75rem",
                      fontWeight: 700,
                      color: "#0D1B2A",
                      letterSpacing: "-0.5px",
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#506A84",
                      marginTop: "0.3rem",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT — Visual ── */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              animation: "fadeIn 0.8s ease 500ms both",
            }}
          >
            <div style={{ position: "relative", width: "100%", maxWidth: "520px" }}>

              {/* Central PAI card */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid #E2EBF6",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  boxShadow: "0 8px 40px rgba(13,27,42,0.08)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Gradient top accent */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "4px",
                  background: "linear-gradient(90deg, #00C9A7, #1565C0)",
                }} />

                {/* Company identity */}
                <div style={{
                  display: "flex", alignItems: "center",
                  gap: "0.875rem", marginBottom: "1.75rem",
                }}>
                  <div style={{
                    width: "44px", height: "44px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800, fontSize: "22px", color: "white",
                  }}>
                    P
                  </div>
                  <div>
                    <div style={{
                      fontSize: "0.95rem", fontWeight: 800,
                      color: "#0D1B2A",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}>
                      Prothom Analytica India
                    </div>
                    <div style={{
                      fontSize: "0.72rem", color: "#506A84",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      Research · Build · Scale
                    </div>
                  </div>
                </div>

                {/* Problem being solved */}
                <div style={{
                  background: "#F4F9FF",
                  border: "1px solid #E2EBF6",
                  borderRadius: "0.875rem",
                  padding: "1rem 1.25rem",
                  marginBottom: "1.25rem",
                }}>
                  <div style={{
                    fontSize: "0.65rem", fontWeight: 700,
                    color: "#8BA8C8", letterSpacing: "0.12em",
                    textTransform: "uppercase", marginBottom: "0.5rem",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Problem We Saw
                  </div>
                  <div
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "#0D1B2A",
                      fontFamily: "'Inter', sans-serif",
                      minHeight: "1.4rem",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {problems[activeProblem]}
                  </div>
                </div>

                {/* Solution arrow */}
                <div style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                }}>
                  <div style={{
                    display: "flex", flexDirection: "column",
                    alignItems: "center", gap: "0.25rem",
                  }}>
                    <div style={{
                      width: "2px", height: "1.5rem",
                      background: "linear-gradient(180deg, #BDD2FF, #1565C0)",
                    }} />
                    <div style={{
                      width: "28px", height: "28px",
                      borderRadius: "9999px",
                      background: "linear-gradient(135deg, #1565C0, #1E88E5)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Product — YPark */}
                <div
                  style={{
                    background: "linear-gradient(135deg, #1565C0, #1E88E5)",
                    borderRadius: "0.875rem",
                    padding: "1rem 1.25rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1.25rem",
                    boxShadow: "0 4px 16px rgba(21,101,192,0.25)",
                  }}
                >
                  <div>
                    <div style={{
                      fontSize: "0.65rem", fontWeight: 700,
                      color: "rgba(255,255,255,0.7)",
                      letterSpacing: "0.1em", textTransform: "uppercase",
                      marginBottom: "0.25rem",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      Our Solution
                    </div>
                    <div style={{
                      fontSize: "1rem", fontWeight: 800,
                      color: "white",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}>
                      YPARK
                    </div>
                    <div style={{
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.8)",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      India&apos;s Parking Marketplace
                    </div>
                  </div>
                  <div style={{
                    width: "40px", height: "40px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.25rem",
                  }}>
                    🅿️
                  </div>
                </div>

                {/* Two sides of marketplace */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.75rem",
                }}>
                  {[
                    {
                      label: "Parking Owners",
                      sub: "Organize & earn",
                      icon: "🏢",
                      color: "#1565C0",
                      bg: "#EBF4FF",
                      border: "#BDD2FF",
                      badge: "Operational",
                      badgeBg: "rgba(46,125,50,0.1)",
                      badgeColor: "#2E7D32",
                    },
                    {
                      label: "Vehicle Owners",
                      sub: "Find & book",
                      icon: "🚗",
                      color: "#00BCD4",
                      bg: "rgba(0,188,212,0.06)",
                      border: "rgba(0,188,212,0.2)",
                      badge: "Arriving",
                      badgeBg: "rgba(245,127,23,0.1)",
                      badgeColor: "#F57F17",
                    },
                  ].map((side) => (
                    <div
                      key={side.label}
                      style={{
                        background: side.bg,
                        border: `1px solid ${side.border}`,
                        borderRadius: "0.75rem",
                        padding: "0.875rem",
                      }}
                    >
                      <div style={{ fontSize: "1.25rem", marginBottom: "0.375rem" }}>
                        {side.icon}
                      </div>
                      <div style={{
                        fontSize: "0.78rem", fontWeight: 700,
                        color: "#0D1B2A",
                        fontFamily: "'Inter', sans-serif",
                        marginBottom: "0.2rem",
                      }}>
                        {side.label}
                      </div>
                      <div style={{
                        fontSize: "0.68rem", color: "#506A84",
                        fontFamily: "'Inter', sans-serif",
                        marginBottom: "0.5rem",
                      }}>
                        {side.sub}
                      </div>
                      <div style={{
                        display: "inline-block",
                        fontSize: "0.6rem", fontWeight: 700,
                        padding: "0.15rem 0.5rem",
                        borderRadius: "9999px",
                        background: side.badgeBg,
                        color: side.badgeColor,
                        fontFamily: "'Inter', sans-serif",
                      }}>
                        {side.badge}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge — top right */}
              <div
                style={{
                  position: "absolute",
                  top: "-16px", right: "-16px",
                  background: "#FFFFFF",
                  border: "1px solid #E2EBF6",
                  borderRadius: "0.875rem",
                  padding: "0.625rem 0.875rem",
                  boxShadow: "0 4px 16px rgba(13,27,42,0.08)",
                  animation: "float 4s ease-in-out infinite",
                  zIndex: 2,
                }}
              >
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "#506A84", letterSpacing: "0.08em",
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: "0.2rem",
                }}>
                  Research First. Everything Else Follows.
                </div>
                <div style={{
                  fontSize: "0.8rem", fontWeight: 800,
                  color: "#0D1B2A",
                  fontFamily: "'Space Grotesk', monospace",
                }}>
                </div>
              </div>

              {/* Floating badge — bottom left */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-16px", left: "-16px",
                  background: "#FFFFFF",
                  border: "1px solid #E2EBF6",
                  borderRadius: "0.875rem",
                  padding: "0.625rem 0.875rem",
                  boxShadow: "0 4px 16px rgba(13,27,42,0.08)",
                  animation: "float 4s ease-in-out infinite 2s",
                  zIndex: 2,
                }}
              >
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "#506A84", letterSpacing: "0.08em",
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: "0.2rem",
                }}>
                  🟢 INCORPORATED
                </div>
                <div style={{
                  fontSize: "0.8rem", fontWeight: 700,
                  color: "#1565C0",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  From Kolkata. For Every City.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        <div style={{
          display: "flex", flexDirection: "column",
          alignItems: "center", gap: "0.5rem",
          marginTop: "5rem",
          animation: "fadeIn 1s ease 1s both",
        }}>
          <span style={{
            fontSize: "0.65rem", color: "#8BA8C8",
            letterSpacing: "0.12em", textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif",
          }}>
            Scroll
          </span>
          <div style={{
            width: "24px", height: "38px",
            borderRadius: "12px",
            border: "1.5px solid #C5D8EF",
            display: "flex", justifyContent: "center",
            paddingTop: "6px",
          }}>
            <div style={{
              width: "4px", height: "8px",
              borderRadius: "2px",
              background: "#1565C0",
              animation: "fadeUp 1.5s ease infinite",
            }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}