"use client";

import { useEffect, useRef } from "react";

export default function Flowchart() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const revealSection = (section) => {
      section
        .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
        .forEach((element) => {
          element.classList.add("visible");
        });

      section.querySelectorAll(".flow-item").forEach((node, i) => {
        setTimeout(() => {
          node.style.opacity = "1";
          node.style.transform = "translateY(0)";
        }, i * 150);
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

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#F4F9FF",
        borderTop: "1px solid #E2EBF6",
        borderBottom: "1px solid #E2EBF6",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid pattern */}
      <div
        className="grid-pattern"
        style={{
          position: "absolute", inset: 0,
          pointerEvents: "none", opacity: 0.5,
        }}
      />

      <div className="section-wrap section-pad">

        {/* ── Header ── */}
        <div
          className="reveal"
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <span className="section-label">How It Works</span>
          <h2 className="section-heading">
            From chaos to{" "}
            <span style={{
              background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              organized.
            </span>
          </h2>
          <p className="section-sub" style={{ margin: "1rem auto 0", textAlign: "center" }}>
            This is what happens when a parking zone joins <b>YPARK</b>.
            Two sides. One organized system.
          </p>
        </div>

        {/* ── Main Flowchart ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
          alignItems: "start",
        }}
          className="flowchart-grid"
        >

          {/* ── LEFT — Before YPark ── */}
          <div>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.375rem 1rem",
              borderRadius: "9999px",
              background: "rgba(192,57,43,0.08)",
              border: "1px solid rgba(192,57,43,0.2)",
              marginBottom: "2rem",
            }}>
              <div style={{
                width: "6px", height: "6px",
                borderRadius: "9999px",
                background: "#C0392B",
              }} />
              <span style={{
                fontSize: "0.72rem", fontWeight: 700,
                color: "#C0392B", letterSpacing: "0.08em",
                fontFamily: "'Inter', sans-serif",
              }}>
                WITHOUT YPARK
              </span>
            </div>

            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}>
              {[
                {
                  icon: "📋",
                  title: "Manual paper register",
                  sub: "Entry logged by hand. No system.",
                  type: "bad",
                },
                {
                  icon: "💬",
                  title: "WhatsApp group updates",
                  sub: "Staff reports via chat. No structure.",
                  type: "bad",
                },
                {
                  icon: "🤷",
                  title: "Owner guesses revenue",
                  sub: "End of day counting. Always wrong.",
                  type: "bad",
                },
                {
                  icon: "🔍",
                  title: "Driver circles for parking",
                  sub: "No information. 20 min wasted.",
                  type: "bad",
                },
                {
                  icon: "💸",
                  title: "Revenue leaks every day",
                  sub: "No accountability. No audit trail.",
                  type: "bad",
                },
              ].map((item, i) => (
                <div key={i} className="flow-item" style={{
                  opacity: 0,
                  transform: "translateY(16px)",
                  transition: `opacity 0.4s ease, transform 0.4s ease`,
                }}>
                  <div style={{
                    display: "flex",
                    gap: "0.875rem",
                    alignItems: "flex-start",
                    padding: "1rem 1.25rem",
                    background: "#FFFFFF",
                    border: "1px solid rgba(192,57,43,0.15)",
                    borderRadius: "0.875rem",
                    marginBottom: "0.5rem",
                    position: "relative",
                  }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(192,57,43,0.35)";
                      e.currentTarget.style.background = "rgba(192,57,43,0.02)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(192,57,43,0.15)";
                      e.currentTarget.style.background = "#FFFFFF";
                    }}
                  >
                    <div style={{ fontSize: "1.25rem", flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{
                        fontSize: "0.875rem", fontWeight: 700,
                        color: "#0D1B2A", marginBottom: "0.2rem",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                      }}>
                        {item.title}
                      </div>
                      <div style={{
                        fontSize: "0.78rem", color: "#506A84",
                        fontFamily: "'Inter', sans-serif",
                      }}>
                        {item.sub}
                      </div>
                    </div>
                    {/* Red cross */}
                    <div style={{
                      position: "absolute", top: "0.875rem", right: "0.875rem",
                      width: "18px", height: "18px", borderRadius: "9999px",
                      background: "rgba(192,57,43,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none"
                        stroke="#C0392B" strokeWidth="3"
                        strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </div>
                  </div>

                  {/* Connector */}
                  {i < 4 && (
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      paddingLeft: "1.875rem",
                      marginBottom: "0.5rem",
                    }}>
                      <div style={{
                        width: "2px", height: "1rem",
                        background: "linear-gradient(180deg, rgba(192,57,43,0.3), rgba(192,57,43,0.1))",
                      }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── CENTER — YPark transforms ── */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
          }}
            className="flow-item"
          >
            {/* Transform arrow */}
            <div style={{
              background: "linear-gradient(135deg, #00C9A7, #1565C0)",
              borderRadius: "1.25rem",
              padding: "2rem",
              textAlign: "center",
              width: "100%",
              maxWidth: "320px",
              boxShadow: "0 8px 32px rgba(21,101,192,0.2)",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Dot pattern inside */}
              <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }} />

              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{
                  width: "56px", height: "56px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 1rem",
                  fontSize: "1.75rem",
                }}>
                  🅿️
                </div>
                <div style={{
                  fontSize: "1.25rem", fontWeight: 800,
                  color: "white", marginBottom: "0.375rem",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  YPARK
                </div>
                <div style={{
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.8)",
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: "1.25rem",
                }}>
                  India&apos;s Organized Parking Marketplace
                </div>

                {/* Two sides */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.5rem",
                }}>
                  {[
                    { label: "Parking Owners", icon: "🏢", badge: "Operational" },
                    { label: "Vehicle Owners", icon: "🚗", badge: "Arriving" },
                  ].map((side) => (
                    <div key={side.label} style={{
                      background: "rgba(255,255,255,0.12)",
                      borderRadius: "0.75rem",
                      padding: "0.75rem 0.5rem",
                      textAlign: "center",
                    }}>
                      <div style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>
                        {side.icon}
                      </div>
                      <div style={{
                        fontSize: "0.68rem", fontWeight: 700,
                        color: "white", marginBottom: "0.25rem",
                        fontFamily: "'Inter', sans-serif",
                        lineHeight: 1.3,
                      }}>
                        {side.label}
                      </div>
                      <div style={{
                        fontSize: "0.6rem", fontWeight: 700,
                        color: "rgba(255,255,255,0.7)",
                        fontFamily: "'Inter', sans-serif",
                        letterSpacing: "0.06em",
                      }}>
                        {side.badge}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Cities */}
            <div style={{
              background: "#FFFFFF",
              border: "1px solid #E2EBF6",
              borderRadius: "0.875rem",
              padding: "1rem 1.25rem",
              width: "100%",
              maxWidth: "320px",
              textAlign: "center",
              boxShadow: "0 2px 12px rgba(13,27,42,0.05)",
            }}>
              <div style={{
                fontSize: "0.65rem", fontWeight: 700,
                color: "#8BA8C8", letterSpacing: "0.12em",
                textTransform: "uppercase", marginBottom: "0.625rem",
                fontFamily: "'Inter', sans-serif",
              }}>
                Active Cities
              </div>
              <div style={{
                display: "flex", flexWrap: "wrap",
                gap: "0.375rem", justifyContent: "center",
              }}>
                {["Kolkata", "Bengaluru", "Hyderabad", "Pune", "Delhi", "Bhubaneswar"].map((city) => (
                  <span key={city} style={{
                    fontSize: "0.68rem", fontWeight: 600,
                    padding: "0.2rem 0.625rem",
                    borderRadius: "9999px",
                    background: "#EBF4FF",
                    border: "1px solid #BDD2FF",
                    color: "#1565C0",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT — After YPark ── */}
          <div>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.375rem 1rem",
              borderRadius: "9999px",
              background: "rgba(0,201,167,0.08)",
              border: "1px solid rgba(0,201,167,0.2)",
              marginBottom: "2rem",
            }}>
              <div style={{
                width: "6px", height: "6px",
                borderRadius: "9999px",
                background: "#00C9A7",
              }} />
              <span style={{
                fontSize: "0.72rem", fontWeight: 700,
                color: "#00A886", letterSpacing: "0.08em",
                fontFamily: "'Inter', sans-serif",
              }}>
                WITH YPARK
              </span>
            </div>

            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}>
              {[
                {
                  icon: "📱",
                  title: "Digital entry on one tap",
                  sub: "Every vehicle visit recorded instantly.",
                },
                {
                  icon: "👁️",
                  title: "Owner sees everything live",
                  sub: "Revenue, sessions, staff — all real time.",
                },
                {
                  icon: "👥",
                  title: "Staff fully accountable",
                  sub: "Every collection tracked. Full audit trail.",
                },
                {
                  icon: "🎫",
                  title: "Monthly passes automated",
                  sub: "Auto-detected on entry. No manual check.",
                },
                {
                  icon: "📊",
                  title: "Revenue always accurate",
                  sub: "Settlement tracked. Nothing leaks.",
                },
              ].map((item, i) => (
                <div key={i} className="flow-item" style={{
                  opacity: 0,
                  transform: "translateY(16px)",
                  transition: `opacity 0.4s ease, transform 0.4s ease`,
                }}>
                  <div style={{
                    display: "flex",
                    gap: "0.875rem",
                    alignItems: "flex-start",
                    padding: "1rem 1.25rem",
                    background: "#FFFFFF",
                    border: "1px solid rgba(0,201,167,0.15)",
                    borderRadius: "0.875rem",
                    marginBottom: "0.5rem",
                    position: "relative",
                  }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(0,201,167,0.35)";
                      e.currentTarget.style.background = "rgba(0,201,167,0.02)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(0,201,167,0.15)";
                      e.currentTarget.style.background = "#FFFFFF";
                    }}
                  >
                    <div style={{ fontSize: "1.25rem", flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{
                        fontSize: "0.875rem", fontWeight: 700,
                        color: "#0D1B2A", marginBottom: "0.2rem",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                      }}>
                        {item.title}
                      </div>
                      <div style={{
                        fontSize: "0.78rem", color: "#506A84",
                        fontFamily: "'Inter', sans-serif",
                      }}>
                        {item.sub}
                      </div>
                    </div>
                    {/* Green tick */}
                    <div style={{
                      position: "absolute", top: "0.875rem", right: "0.875rem",
                      width: "18px", height: "18px", borderRadius: "9999px",
                      background: "rgba(0,201,167,0.1)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none"
                        stroke="#00C9A7" strokeWidth="3"
                        strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>

                  {/* Connector */}
                  {i < 4 && (
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      paddingLeft: "1.875rem",
                      marginBottom: "0.5rem",
                    }}>
                      <div style={{
                        width: "2px", height: "1rem",
                        background: "linear-gradient(180deg, rgba(0,201,167,0.3), rgba(0,201,167,0.1))",
                      }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div style={{
          marginTop: "4rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}>
          <p style={{
            fontSize: "1rem",
            color: "#506A84",
            fontFamily: "'Inter', sans-serif",
          }}>
            This is what organized parking looks like.
          </p>
          <a
            href="https://ypark.in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            See <b>YPARK</b> in Action
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .flowchart-grid {
            grid-template-columns: 1fr auto 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}