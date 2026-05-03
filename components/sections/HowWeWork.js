"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    icon: "🔍",
    title: "We go to the ground first",
    desc: "Before any design or code, we spend weeks — sometimes months — in the field. Talking to the people who actually face the problem every day. Not investors. Not advisors. The person with the problem.",
    color: "#00C9A7",
    detail: "In YPark's case, we talked to roadside parking operators, building managers, residential society committees and daily commuters across multiple cities before writing a single line of code.",
    tag: "Research",
  },
  {
    number: "02",
    icon: "🧩",
    title: "We understand why it stayed unsolved",
    desc: "Every ignored problem has a reason it stayed ignored. We find that reason before we decide how to solve it. Most startups skip this step. We never do.",
    color: "#1565C0",
    detail: "Parking stayed unorganized not because of technology — but because nobody connected the two sides. Owners needed revenue visibility. Drivers needed information. Nobody built the bridge.",
    tag: "Analysis",
  },
  {
    number: "03",
    icon: "🏗️",
    title: "We design the system before the screen",
    desc: "Architecture first. Always. Every table, every API, every data relationship is designed before any UI is built. This is why our systems scale — because scale is designed in from day one.",
    color: "#1E88E5",
    detail: "YPark's database architecture was designed to handle 10 million records from day one — not retrofitted later. Every field exists for a reason. Nothing is accidental.",
    tag: "Architecture",
  },
  {
    number: "04",
    icon: "⚙️",
    title: "We build for the least resourced first",
    desc: "Our products must work for a roadside parking operator in Bhubaneswar with a basic Android phone and patchy internet — not just for a tech-savvy mall manager in Bengaluru. If it works for the most constrained user, it works for everyone.",
    color: "#00BCD4",
    detail: "YPark works offline for core operations. No scanner. No printer. No special hardware. Just an Android phone. Because that is what most parking operators actually have.",
    tag: "Build",
  },
  {
    number: "05",
    icon: "📈",
    title: "We scale with data — not assumptions",
    desc: "Every decision after launch is driven by what the data tells us — not what we assumed in a meeting room. We instrument everything, measure what matters and iterate based on reality.",
    color: "#9C27B0",
    detail: "City expansion, feature prioritization, pricing decisions — all driven by actual usage data from real zones and real operators. Never by gut feel alone.",
    tag: "Scale",
  },
];

export default function HowWeWork() {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);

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
    const revealStep = (step) => {
      step.style.opacity = "1";
      step.style.transform = "translateX(0)";
    };

    const isInViewport = (element) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < viewportHeight * 0.9 && rect.bottom > viewportHeight * 0.1;
    };

    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealStep(entry.target);
            stepObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    stepsRef.current.forEach((step) => {
      if (step) {
        stepObserver.observe(step);

        if (isInViewport(step)) {
          revealStep(step);
          stepObserver.unobserve(step);
        }
      }
    });
    return () => stepObserver.disconnect();
  }, []);

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      style={{
        background: "#F4F9FF",
        borderTop: "1px solid #E2EBF6",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid pattern */}
      <div
        className="grid-pattern"
        style={{
          position: "absolute", inset: 0,
          pointerEvents: "none", opacity: 0.4,
        }}
      />

      {/* Glow bottom left */}
      <div style={{
        position: "absolute",
        bottom: "-80px", left: "-80px",
        width: "400px", height: "400px",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(0,201,167,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap section-pad">

        {/* ── Header ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            alignItems: "center",
            marginBottom: "5rem",
          }}
          className="howtop"
        >
          <div>
            <span className="section-label">How We Work</span>
            <h2 className="section-heading">
              The process behind{" "}
              <span style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                everything we build.
              </span>
            </h2>
            <p className="section-sub">
              We are not a typical software company. We do not take
              feature requests and ship fast. We research deeply,
              design carefully and build systems that last.
            </p>
          </div>

          {/* Summary card */}
          <div style={{
            background: "#0D1B2A",
            borderRadius: "1.25rem",
            padding: "2rem",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Gradient top */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "3px",
              background: "linear-gradient(90deg, #00C9A7, #1565C0)",
            }} />

            <div style={{
              fontSize: "0.65rem", fontWeight: 700,
              color: "#8BA8C8", letterSpacing: "0.12em",
              textTransform: "uppercase", marginBottom: "1.25rem",
              fontFamily: "'Inter', sans-serif",
            }}>
              Our 5-step process
            </div>

            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}>
              {steps.map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.875rem",
                  }}
                >
                  <div style={{
                    width: "28px", height: "28px",
                    borderRadius: "9999px",
                    background: `${step.color}20`,
                    border: `1px solid ${step.color}40`,
                    display: "flex", alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "0.75rem",
                  }}>
                    {step.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "0.8rem", fontWeight: 600,
                      color: "#E8F4FD",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {step.title}
                    </div>
                  </div>
                  <div style={{
                    fontSize: "0.6rem", fontWeight: 700,
                    color: step.color,
                    fontFamily: "'Space Grotesk', monospace",
                    letterSpacing: "0.08em",
                  }}>
                    {step.number}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Steps ── */}
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: "0",
        }}>
          {/* Vertical connector line */}
          <div style={{
            position: "absolute",
            top: "20px",
            left: "19px",
            width: "2px",
            height: "calc(100% - 40px)",
            background: "linear-gradient(180deg, #00C9A7, #1565C0, #9C27B0)",
            opacity: 0.3,
          }} />

          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el) => (stepsRef.current[i] = el)}
              style={{
                display: "flex",
                gap: "1.5rem",
                paddingBottom: i < steps.length - 1 ? "2.5rem" : "0",
                opacity: 0,
                transform: "translateX(-24px)",
                transition: `opacity 0.55s ease ${i * 100}ms, transform 0.55s ease ${i * 100}ms`,
              }}
            >
              {/* Circle */}
              <div style={{
                width: "40px", height: "40px",
                borderRadius: "9999px",
                background: `${step.color}15`,
                border: `2px solid ${step.color}`,
                display: "flex", alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                zIndex: 1,
                position: "relative",
                fontSize: "1rem",
              }}>
                {step.icon}
              </div>

              {/* Content */}
              <div style={{
                background: "#FFFFFF",
                border: "1px solid #E2EBF6",
                borderRadius: "1.25rem",
                padding: "1.75rem",
                flex: 1,
                boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
                transition: "all 0.3s ease",
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = step.color + "40";
                  e.currentTarget.style.boxShadow = `0 8px 32px ${step.color}10`;
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E2EBF6";
                  e.currentTarget.style.boxShadow = "0 2px 12px rgba(13,27,42,0.04)";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                {/* Tag + number */}
                <div style={{
                  display: "flex", alignItems: "center",
                  gap: "0.625rem", marginBottom: "0.875rem",
                }}>
                  <span style={{
                    fontSize: "0.65rem", fontWeight: 700,
                    padding: "0.2rem 0.625rem",
                    borderRadius: "9999px",
                    background: `${step.color}12`,
                    border: `1px solid ${step.color}30`,
                    color: step.color,
                    fontFamily: "'Inter', sans-serif",
                    letterSpacing: "0.06em",
                  }}>
                    {step.tag}
                  </span>
                  <span style={{
                    fontSize: "0.65rem", fontWeight: 700,
                    color: "#8BA8C8",
                    fontFamily: "'Space Grotesk', monospace",
                    letterSpacing: "0.1em",
                  }}>
                    STEP {step.number}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{
                  fontSize: "1.05rem", fontWeight: 800,
                  color: "#0D1B2A", marginBottom: "0.625rem",
                  lineHeight: 1.3,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {step.title}
                </h3>

                {/* Desc */}
                <p style={{
                  fontSize: "0.875rem", color: "#506A84",
                  lineHeight: 1.8, marginBottom: "1rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {step.desc}
                </p>

                {/* Real example */}
                <div style={{
                  display: "flex", gap: "0.625rem",
                  alignItems: "flex-start",
                  padding: "0.875rem 1rem",
                  background: "#F4F9FF",
                  border: `1px solid ${step.color}20`,
                  borderLeft: `3px solid ${step.color}`,
                  borderRadius: "0 0.625rem 0.625rem 0",
                }}>
                  <span style={{
                    fontSize: "0.7rem", fontWeight: 700,
                    color: step.color, letterSpacing: "0.06em",
                    fontFamily: "'Inter', sans-serif",
                    flexShrink: 0,
                    marginTop: "0.1rem",
                  }}>
                    IN PRACTICE
                  </span>
                  <p style={{
                    fontSize: "0.78rem", color: "#506A84",
                    lineHeight: 1.7, margin: 0,
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {step.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom quote ── */}
        <div style={{
          marginTop: "5rem",
          background: "#0D1B2A",
          borderRadius: "1.5rem",
          padding: "3rem 2.5rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Dot pattern */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }} />

          {/* Gradient top */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "3px",
            background: "linear-gradient(90deg, #00C9A7, #1565C0, #9C27B0)",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            {/* Quote mark */}
            <div style={{
              fontSize: "4rem", lineHeight: 1,
              color: "rgba(255,255,255,0.06)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              marginBottom: "-1rem",
            }}>
              &quot;
            </div>

            <p style={{
              fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
              fontWeight: 700,
              color: "#E8F4FD",
              lineHeight: 1.5,
              maxWidth: "600px",
              margin: "0 auto 1.5rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              We do not move fast and break things.
              <br />
              We move deliberately and build things that last.
            </p>

            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: "0.5rem",
            }}>
              <div style={{
                width: "32px", height: "32px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                display: "flex", alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800, fontSize: "14px", color: "white",
              }}>
                P
              </div>
              <span style={{
                fontSize: "0.8rem", color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif", fontWeight: 500,
              }}>
                Prothom Analytica India
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .howtop {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}