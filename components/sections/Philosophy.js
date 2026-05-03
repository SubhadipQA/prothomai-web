"use client";

import { useEffect, useRef } from "react";

export default function Philosophy() {
  const sectionRef = useRef(null);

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
      { threshold: 0.4 }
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
        background: "#0D1B2A",
        position: "relative",
        overflow: "hidden",
        padding: "7rem 0",
      }}
    >
      {/* ── Background dot pattern ── */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />

      {/* ── Glow center ── */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "600px", height: "300px",
        borderRadius: "9999px",
        background: "radial-gradient(ellipse, rgba(0,201,167,0.06) 0%, rgba(21,101,192,0.06) 50%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            maxWidth: "860px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >

          {/* ── Small label ── */}
          <div
            className="reveal"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "2.5rem",
            }}
          >
            <div style={{
              width: "24px", height: "1.5px",
              background: "linear-gradient(90deg, transparent, #00C9A7)",
            }} />
            <span style={{
              fontSize: "0.65rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#00C9A7",
              fontFamily: "'Inter', sans-serif",
            }}>
              Our Philosophy
            </span>
            <div style={{
              width: "24px", height: "1.5px",
              background: "linear-gradient(90deg, #00C9A7, transparent)",
            }} />
          </div>

          {/* ── Main statement ── */}
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.5px",
              color: "#E8F4FD",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              marginBottom: "2.5rem",
            }}
          >
            We spend months{" "}
            <span style={{
              background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              understanding a problem
            </span>
            <br />
            before we write a single line of code.
          </h2>

          {/* ── Divider line ── */}
          <div style={{
            width: "48px", height: "2px",
            background: "linear-gradient(90deg, #00C9A7, #1565C0)",
            margin: "0 auto 2.5rem",
            borderRadius: "9999px",
          }} />

          {/* ── Supporting line ── */}
          <p
            className="reveal"
            style={{
              fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)",
              color: "#8BA8C8",
              lineHeight: 1.8,
              maxWidth: "560px",
              margin: "0 auto 4rem",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            India&apos;s most ignored problems have stayed ignored not because
            nobody cared — but because nobody went deep enough to understand
            them first. We go deep. Then we build.
          </p>

          {/* ── Three principles ── */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1px",
            background: "rgba(255,255,255,0.06)",
            borderRadius: "1.25rem",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            {[
              {
                number: "01",
                title: "Talk to the people with the problem",
                sub: "Before we talk to anyone else.",
                color: "#00C9A7",
              },
              {
                number: "02",
                title: "Understand why it stayed unsolved",
                sub: "Before we decide how to solve it.",
                color: "#1E88E5",
              },
              {
                number: "03",
                title: "Build for the least resourced first",
                sub: "If it works for them, it works for everyone.",
                color: "#00BCD4",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="reveal"
                style={{
                  padding: "2rem 1.75rem",
                  background: "#0D1B2A",
                  textAlign: "left",
                  position: "relative",
                  transition: "background 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#132236";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#0D1B2A";
                }}
              >
                {/* Number */}
                <div style={{
                  fontFamily: "'Space Grotesk', monospace",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: p.color,
                  letterSpacing: "0.12em",
                  marginBottom: "1rem",
                }}>
                  {p.number}
                </div>

                {/* Title */}
                <div style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#E8F4FD",
                  lineHeight: 1.4,
                  marginBottom: "0.5rem",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {p.title}
                </div>

                {/* Sub */}
                <div style={{
                  fontSize: "0.8rem",
                  color: "#506A84",
                  fontFamily: "'Inter', sans-serif",
                  lineHeight: 1.6,
                  fontStyle: "italic",
                }}>
                  {p.sub}
                </div>

                {/* Bottom accent line */}
                <div style={{
                  position: "absolute",
                  bottom: 0, left: 0, right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, ${p.color}, transparent)`,
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                }}
                  ref={(el) => {
                    if (el) {
                      el.parentElement.addEventListener("mouseenter", () => el.style.opacity = "1");
                      el.parentElement.addEventListener("mouseleave", () => el.style.opacity = "0");
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}