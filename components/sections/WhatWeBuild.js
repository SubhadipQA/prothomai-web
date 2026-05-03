"use client";

import { useEffect, useRef } from "react";

export default function WhatWeBuild() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const revealSection = (section) => {
      section
        .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
        .forEach((element) => {
          element.classList.add("visible");
        });
    };

    const isInViewport = (element) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < viewportHeight * 0.9 && rect.bottom > viewportHeight * 0.1;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealSection(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);

      if (isInViewport(sectionRef.current)) {
        revealSection(sectionRef.current);
        observer.unobserve(sectionRef.current);
      }
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealCard = (card) => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    };

    const isInViewport = (element) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < viewportHeight * 0.9 && rect.bottom > viewportHeight * 0.1;
    };

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealCard(entry.target);
            cardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cardsRef.current.forEach((card) => {
      if (card) {
        cardObserver.observe(card);

        if (isInViewport(card)) {
          revealCard(card);
          cardObserver.unobserve(card);
        }
      }
    });
    return () => cardObserver.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #E2EBF6",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow top right */}
      <div style={{
        position: "absolute",
        top: "-100px", right: "-100px",
        width: "500px", height: "500px",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(0,201,167,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap section-pad">

        {/* ── Header ── */}
        <div
          className="reveal"
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <span className="section-label">What We Build</span>
          <h2 className="section-heading">
            One problem.{" "}
            <span style={{
              background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              One product.
            </span>
            <br />
            Built right.
          </h2>
          <p className="section-sub" style={{ margin: "1rem auto 0", textAlign: "center" }}>
            We do not build multiple things at once. We pick one
            problem, research it deeply, and build the most complete
            solution we can. Then we move to the next.
          </p>
        </div>

        {/* ── YPark — Main Product Card ── */}
        <div
          ref={(el) => (cardsRef.current[0] = el)}
          style={{
            background: "#FFFFFF",
            border: "1.5px solid #E2EBF6",
            borderRadius: "1.75rem",
            overflow: "hidden",
            boxShadow: "0 4px 32px rgba(13,27,42,0.07)",
            marginBottom: "1.5rem",
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {/* Gradient top accent */}
          <div style={{
            height: "4px",
            background: "linear-gradient(90deg, #00C9A7, #1565C0, #1E88E5)",
          }} />

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "0",
          }}
            className="product-grid"
          >
            {/* Left — Product info */}
            <div style={{ padding: "2.5rem" }}>

              {/* Status + tag */}
              <div style={{
                display: "flex", alignItems: "center",
                gap: "0.625rem", marginBottom: "1.75rem",
                flexWrap: "wrap",
              }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: "0.375rem",
                  padding: "0.3rem 0.875rem",
                  borderRadius: "9999px",
                  background: "rgba(46,125,50,0.08)",
                  border: "1px solid rgba(46,125,50,0.2)",
                }}>
                  <div style={{
                    width: "6px", height: "6px",
                    borderRadius: "9999px",
                    background: "#2E7D32",
                  }} />
                  <span style={{
                    fontSize: "0.7rem", fontWeight: 700,
                    color: "#2E7D32", letterSpacing: "0.06em",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    OPERATIONAL
                  </span>
                </div>
                <span style={{
                  fontSize: "0.7rem", fontWeight: 700,
                  color: "#8BA8C8", letterSpacing: "0.06em",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  PRODUCT 01
                </span>
              </div>

              {/* Logo + name */}
              <div style={{
                display: "flex", alignItems: "center",
                gap: "1rem", marginBottom: "1.25rem",
              }}>
                <div style={{
                  width: "56px", height: "56px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #1565C0, #1E88E5)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.75rem",
                  boxShadow: "0 4px 16px rgba(21,101,192,0.25)",
                  flexShrink: 0,
                }}>
                  🅿️
                </div>
                <div>
                  <div style={{
                    fontSize: "1.75rem", fontWeight: 800,
                    color: "#0D1B2A", letterSpacing: "-0.5px",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    lineHeight: 1,
                    marginBottom: "0.25rem",
                  }}>
                    YPARK
                  </div>
                  <div style={{
                    fontSize: "0.8rem", color: "#506A84",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    India&apos;s Organized Parking Marketplace
                  </div>
                </div>
              </div>

              {/* Description */}
              <p style={{
                fontSize: "0.95rem",
                color: "#506A84",
                lineHeight: 1.8,
                marginBottom: "2rem",
                fontFamily: "'Inter', sans-serif",
                maxWidth: "480px",
              }}>
                YPark connects parking zone owners with daily drivers
                through one organized platform. Owners manage visits,
                passes, staff and revenue. Drivers find and book parking
                near them. Two sides. One marketplace.
              </p>

              {/* Two sides */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.875rem",
                marginBottom: "2rem",
              }}>
                {[
                  {
                    icon: "🏢",
                    label: "For Parking Owners",
                    sub: "Manage your zone digitally",
                    badge: "Operational",
                    badgeColor: "#2E7D32",
                    badgeBg: "rgba(46,125,50,0.08)",
                    borderColor: "rgba(21,101,192,0.15)",
                    color: "#1565C0",
                  },
                  {
                    icon: "🚗",
                    label: "For Vehicle Owners",
                    sub: "Find and book parking",
                    badge: "Arriving",
                    badgeColor: "#F57F17",
                    badgeBg: "rgba(245,127,23,0.08)",
                    borderColor: "rgba(0,188,212,0.15)",
                    color: "#00BCD4",
                  },
                ].map((side) => (
                  <div
                    key={side.label}
                    style={{
                      background: "#F4F9FF",
                      border: `1px solid ${side.borderColor}`,
                      borderRadius: "1rem",
                      padding: "1.25rem",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = side.color + "40";
                      e.currentTarget.style.background = "#EBF4FF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = side.borderColor;
                      e.currentTarget.style.background = "#F4F9FF";
                    }}
                  >
                    <div style={{ fontSize: "1.5rem", marginBottom: "0.625rem" }}>
                      {side.icon}
                    </div>
                    <div style={{
                      fontSize: "0.85rem", fontWeight: 700,
                      color: "#0D1B2A", marginBottom: "0.25rem",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}>
                      {side.label}
                    </div>
                    <div style={{
                      fontSize: "0.75rem", color: "#506A84",
                      fontFamily: "'Inter', sans-serif",
                      marginBottom: "0.75rem",
                    }}>
                      {side.sub}
                    </div>
                    <div style={{
                      display: "inline-block",
                      fontSize: "0.62rem", fontWeight: 700,
                      padding: "0.2rem 0.625rem",
                      borderRadius: "9999px",
                      background: side.badgeBg,
                      color: side.badgeColor,
                      fontFamily: "'Inter', sans-serif",
                      letterSpacing: "0.04em",
                    }}>
                      {side.badge}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div style={{
                display: "flex", gap: "0.875rem",
                flexWrap: "wrap",
              }}>
                <a
                  href="https://ypark.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Visit YPARK
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
                <a
                  href="https://ypark.in/partners"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  For Parking Owners →
                </a>
              </div>
            </div>

            {/* Right — Stats panel */}
            <div style={{
              background: "#F4F9FF",
              borderLeft: "1px solid #E2EBF6",
              padding: "2.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
            }}
              className="product-stats"
            >
              {/* Parking types */}
              <div>
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "#8BA8C8", letterSpacing: "0.12em",
                  textTransform: "uppercase", marginBottom: "0.875rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Supported Parking Types
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {[
                    {
                      icon: "🛣️",
                      label: "Government Authorized",
                      sub: "Street bays, roadside zones",
                      color: "#F57F17",
                    },
                    {
                      icon: "🏢",
                      label: "Private Parking",
                      sub: "Compounds, buildings, societies",
                      color: "#1565C0",
                    },
                  ].map((type) => (
                    <div
                      key={type.label}
                      style={{
                        display: "flex", alignItems: "center",
                        gap: "0.75rem", padding: "0.875rem 1rem",
                        background: "#FFFFFF",
                        border: "1px solid #E2EBF6",
                        borderRadius: "0.875rem",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = type.color + "40";
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#E2EBF6";
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                    >
                      <div style={{ fontSize: "1.25rem" }}>{type.icon}</div>
                      <div>
                        <div style={{
                          fontSize: "0.82rem", fontWeight: 700,
                          color: "#0D1B2A",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}>
                          {type.label}
                        </div>
                        <div style={{
                          fontSize: "0.72rem", color: "#506A84",
                          fontFamily: "'Inter', sans-serif",
                        }}>
                          {type.sub}
                        </div>
                      </div>
                      <div style={{
                        marginLeft: "auto",
                        width: "8px", height: "8px",
                        borderRadius: "9999px",
                        background: type.color,
                        flexShrink: 0,
                      }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="divider-gradient" />

              {/* Key capabilities */}
              <div>
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "#8BA8C8", letterSpacing: "0.12em",
                  textTransform: "uppercase", marginBottom: "0.875rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Key Capabilities
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {[
                    "Digital entry & exit logging",
                    "Monthly pass management",
                    "Staff permissions & tracking",
                    "Real-time revenue dashboard",
                    "Two-wheeler & four-wheeler capacity",
                    "Cash & UPI collections",
                  ].map((cap, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex", alignItems: "center",
                        gap: "0.625rem",
                      }}
                    >
                      <div style={{
                        width: "16px", height: "16px",
                        borderRadius: "9999px",
                        background: "rgba(0,201,167,0.1)",
                        border: "1px solid rgba(0,201,167,0.25)",
                        display: "flex", alignItems: "center",
                        justifyContent: "center", flexShrink: 0,
                      }}>
                        <svg width="7" height="7" viewBox="0 0 24 24" fill="none"
                          stroke="#00C9A7" strokeWidth="3"
                          strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span style={{
                        fontSize: "0.8rem", color: "#2C3E50",
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500,
                      }}>
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="divider-gradient" />

              {/* Platform */}
              <div>
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "#8BA8C8", letterSpacing: "0.12em",
                  textTransform: "uppercase", marginBottom: "0.875rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Platform
                </div>
                <div style={{
                  display: "flex", alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.875rem 1rem",
                  background: "#FFFFFF",
                  border: "1px solid #E2EBF6",
                  borderRadius: "0.875rem",
                }}>
                  <div style={{
                    width: "32px", height: "32px",
                    borderRadius: "8px",
                    background: "linear-gradient(135deg, #3DDC84, #00C853)",
                    display: "flex", alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                  }}>
                    📱
                  </div>
                  <div>
                    <div style={{
                      fontSize: "0.82rem", fontWeight: 700,
                      color: "#0D1B2A",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}>
                      Android — Play Store
                    </div>
                    <div style={{
                      fontSize: "0.7rem", color: "#506A84",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      iOS arriving soon
                    </div>
                  </div>
                  <div style={{
                    marginLeft: "auto",
                    fontSize: "0.62rem", fontWeight: 700,
                    padding: "0.2rem 0.625rem",
                    borderRadius: "9999px",
                    background: "rgba(46,125,50,0.08)",
                    color: "#2E7D32",
                    border: "1px solid rgba(46,125,50,0.2)",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Live
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Next Product — Research Card ── */}
        <div
          ref={(el) => (cardsRef.current[1] = el)}
          style={{
            background: "#F4F9FF",
            border: "1.5px dashed #C5D8EF",
            borderRadius: "1.75rem",
            padding: "2.5rem",
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            flexWrap: "wrap",
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.6s ease 150ms, transform 0.6s ease 150ms",
          }}
        >
          <div style={{
            width: "56px", height: "56px",
            borderRadius: "16px",
            background: "#FFFFFF",
            border: "1.5px dashed #C5D8EF",
            display: "flex", alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
            flexShrink: 0,
          }}>
            🔬
          </div>
          <div style={{ flex: 1 }}>
            <div style={{
              display: "flex", alignItems: "center",
              gap: "0.625rem", marginBottom: "0.625rem",
              flexWrap: "wrap",
            }}>
              <span style={{
                fontSize: "0.7rem", fontWeight: 700,
                color: "#7B1FA2", letterSpacing: "0.06em",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                background: "rgba(123,31,162,0.08)",
                border: "1px solid rgba(123,31,162,0.2)",
                fontFamily: "'Inter', sans-serif",
              }}>
                IN RESEARCH
              </span>
              <span style={{
                fontSize: "0.7rem", fontWeight: 700,
                color: "#8BA8C8", letterSpacing: "0.06em",
                fontFamily: "'Inter', sans-serif",
              }}>
                PRODUCT 02
              </span>
            </div>
            <div style={{
              fontSize: "1.1rem", fontWeight: 700,
              color: "#0D1B2A", marginBottom: "0.375rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              Next product — in research
            </div>
            <p style={{
              fontSize: "0.85rem", color: "#506A84",
              fontFamily: "'Inter', sans-serif",
              lineHeight: 1.7,
              maxWidth: "480px",
            }}>
              We are currently in the field understanding
              the next problem we intend to solve. No details
              yet — because we never announce before we understand.
            </p>
          </div>
        </div>

        {/* ── How We Build Process ── */}
        <div style={{ marginTop: "5rem" }}>
          <div style={{
            textAlign: "center", marginBottom: "3rem",
          }}>
            <span className="section-label">Our Process</span>
            <h3 style={{
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 800, color: "#0D1B2A",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              How we build every product
            </h3>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "0",
            background: "#F4F9FF",
            border: "1px solid #E2EBF6",
            borderRadius: "1.5rem",
            overflow: "hidden",
          }}>
            {[
              {
                number: "01",
                icon: "🔍",
                title: "Research",
                desc: "Months in the field. Understanding before anything else.",
                color: "#00C9A7",
              },
              {
                number: "02",
                icon: "🏗️",
                title: "Architecture",
                desc: "System design built to scale from day one.",
                color: "#1565C0",
              },
              {
                number: "03",
                icon: "⚙️",
                title: "Build",
                desc: "Engineering with scale and simplicity both in mind.",
                color: "#1E88E5",
              },
              {
                number: "04",
                icon: "📈",
                title: "Scale",
                desc: "From one city to every city. Designed for it always.",
                color: "#00BCD4",
              },
            ].map((step, i) => (
              <div
                key={i}
                style={{
                  padding: "2rem 1.75rem",
                  borderRight: i < 3 ? "1px solid #E2EBF6" : "none",
                  background: "#F4F9FF",
                  transition: "background 0.2s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#EBF4FF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#F4F9FF";
                }}
                className="process-step"
              >
                <div style={{
                  fontFamily: "'Space Grotesk', monospace",
                  fontSize: "0.7rem", fontWeight: 700,
                  color: step.color, letterSpacing: "0.1em",
                  marginBottom: "0.875rem",
                }}>
                  {step.number}
                </div>
                <div style={{ fontSize: "1.5rem", marginBottom: "0.625rem" }}>
                  {step.icon}
                </div>
                <div style={{
                  fontSize: "0.95rem", fontWeight: 700,
                  color: "#0D1B2A", marginBottom: "0.375rem",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {step.title}
                </div>
                <div style={{
                  fontSize: "0.8rem", color: "#506A84",
                  fontFamily: "'Inter', sans-serif",
                  lineHeight: 1.6,
                }}>
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .product-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 768px) {
          .product-stats {
            border-left: none !important;
            border-top: 1px solid #E2EBF6 !important;
          }
          .process-step {
            border-right: none !important;
            border-bottom: 1px solid #E2EBF6 !important;
          }
        }
      `}</style>
    </section>
  );
}